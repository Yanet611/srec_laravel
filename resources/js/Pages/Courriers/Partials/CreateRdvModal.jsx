import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { router } from '@inertiajs/react';
import { Modal } from '@/Components/Ui';

const TYPE_RDV_OPTIONS = [
    { value: 'en_presentiel', label: '🏢 En présentiel' },
    { value: 'en_video',      label: '📹 En vidéo' },
    { value: 'en_ligne',      label: '💻 En ligne' },
    { value: 'par_telephone', label: '📞 Par téléphone' },
    { value: 'autre',         label: '🔹 Autre' },
];

export default function CreateRdvModal({ open, onClose, courrier }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        courrier_id:   courrier.id,
        date_heure:    '',
        type_rdv:      'en_presentiel',
        lieu:          '',
        ordre_du_jour: '',
        notes:         '',
    });

    useEffect(() => {
        if (open) setData('courrier_id', courrier.id);
    }, [open]);

    const submit = e => {
        e.preventDefault();
        post(route('rendez-vous.store'), {
            onSuccess: () => {
                reset();
                onClose();
                router.post(
                    route('courriers.statut', courrier.id),
                    { statut: 'rdv_planifie', commentaire: 'Rendez-vous planifié par la Directrice' },
                    { preserveScroll: true }
                );
            }
        });
    };

    return (
        <Modal open={open} onClose={onClose} title="Planifier un Rendez-vous">
            <form onSubmit={submit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="form-group">
                        <label className="label">Date &amp; Heure <span className="text-red-400">*</span></label>
                        <input type="datetime-local" className="input" value={data.date_heure}
                            onChange={e => setData('date_heure', e.target.value)} required />
                        {errors.date_heure && <p className="text-xs text-red-400 mt-1">{errors.date_heure}</p>}
                    </div>
                    <div className="form-group">
                        <label className="label">Type de RDV <span className="text-red-400">*</span></label>
                        <select className="input" value={data.type_rdv}
                            onChange={e => setData('type_rdv', e.target.value)} required>
                            {TYPE_RDV_OPTIONS.map(o => (
                                <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="form-group">
                    <label className="label">Lieu</label>
                    <input type="text" className="input" placeholder="Ex: Salle SREC, Zoom..." value={data.lieu}
                        onChange={e => setData('lieu', e.target.value)} />
                </div>
                <div className="form-group">
                    <label className="label">Ordre du jour</label>
                    <textarea className="input resize-none" rows={2} value={data.ordre_du_jour}
                        onChange={e => setData('ordre_du_jour', e.target.value)} />
                </div>
                <div className="flex justify-end gap-3 mt-6">
                    <button type="button" onClick={onClose} className="btn-secondary">Annuler</button>
                    <button type="submit" disabled={processing} className="btn-primary">
                        {processing ? 'Planification...' : 'Planifier & Notifier le Secrétariat'}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
