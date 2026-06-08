import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Modal } from '@/Components/Ui';
import { AlertCircle, SendHorizonal } from 'lucide-react';

export default function TransitionModal({ open, onClose, transition, courrierId }) {
    const { data, setData, post, processing, reset } = useForm({
        statut: transition?.to ?? '',
        commentaire: '',
    });

    useEffect(() => {
        if (transition) setData({ statut: transition.to, commentaire: '' });
    }, [transition]);

    const handleSubmit = () => {
        post(route('courriers.statut', courrierId), {
            onSuccess: () => { reset(); onClose(); }
        });
    };

    const isRejet = transition?.to === 'rejete';

    return (
        <Modal open={open} onClose={onClose} title={`Action : ${transition?.label}`}>
            <div className="space-y-4">
                {isRejet && (
                    <div className="flex items-start gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-red-300">Ce courrier sera <strong>archivé automatiquement</strong> avec la mention "Rejeté".</p>
                    </div>
                )}
                <div className="form-group">
                    <label className="label">Commentaire {isRejet ? <span className="text-red-400">*</span> : '(optionnel)'}</label>
                    <textarea
                        className="input resize-none" rows={3}
                        placeholder={isRejet ? 'Motif du rejet...' : 'Ajouter une note...'}
                        value={data.commentaire}
                        onChange={e => setData('commentaire', e.target.value)}
                    />
                </div>
                <div className="flex justify-end gap-3">
                    <button onClick={onClose} className="btn-secondary">Annuler</button>
                    <button
                        onClick={handleSubmit}
                        disabled={processing || (isRejet && !data.commentaire.trim())}
                        className={isRejet ? 'btn-danger' : 'btn-primary'}
                    >
                        <SendHorizonal size={14} /> Confirmer
                    </button>
                </div>
            </div>
        </Modal>
    );
}
