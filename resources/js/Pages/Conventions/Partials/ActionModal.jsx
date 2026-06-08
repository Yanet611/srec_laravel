import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Modal } from '@/Components/Ui';
import { SendHorizonal } from 'lucide-react';

export default function ActionModal({ open, onClose, transition, conventionId }) {
    const { data, setData, post, processing, reset } = useForm({
        statut: transition?.to ?? '', commentaire: '', motif_rejet: '',
    });

    useEffect(() => {
        if (transition) setData({ statut: transition.to, commentaire: '', motif_rejet: '' });
    }, [transition]);

    const handleSubmit = () => post(route('conventions.statut', conventionId), { onSuccess: () => { reset(); onClose(); } });

    if (!open) return null;
    const needsMotif = transition?.to === 'rejetee';
    const btnClass = transition?.color === 'green' ? 'btn-success' : transition?.color === 'red' ? 'btn-danger' : transition?.color === 'orange' ? 'btn-warning' : 'btn-primary';

    return (
        <Modal open={open} onClose={onClose} title={transition?.label}>
            <div className="space-y-4">
                {needsMotif && (
                    <div className="form-group">
                        <label className="label">Motif du rejet <span className="text-red-400">*</span></label>
                        <textarea className="input resize-none" rows={3} value={data.motif_rejet}
                            onChange={e => setData('motif_rejet', e.target.value)} placeholder="Expliquez le motif du rejet..." />
                    </div>
                )}
                <div className="form-group">
                    <label className="label">Commentaire (optionnel)</label>
                    <textarea className="input resize-none" rows={3} value={data.commentaire}
                        onChange={e => setData('commentaire', e.target.value)} placeholder="Observations complémentaires..." />
                </div>
                <div className="flex justify-end gap-3">
                    <button onClick={onClose} className="btn-secondary">Annuler</button>
                    <button onClick={handleSubmit} disabled={processing} className={btnClass}>
                        <SendHorizonal size={14} /> Confirmer
                    </button>
                </div>
            </div>
        </Modal>
    );
}
