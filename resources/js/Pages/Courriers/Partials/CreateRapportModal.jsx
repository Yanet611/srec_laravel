import { useForm } from '@inertiajs/react';
import { Modal } from '@/Components/Ui';

export default function CreateRapportModal({ open, onClose, courrier }) {
    const dernierRdv = courrier.rendez_vous?.[courrier.rendez_vous.length - 1];
    const { data, setData, post, processing, errors, reset } = useForm({
        compte_rendu:         '',
        decision_recommandee: 'favorable',
        observations:         '',
        fichier:              null,
    });

    const submit = e => {
        e.preventDefault();
        if (!dernierRdv) { alert('Aucun rendez-vous trouvé.'); return; }
        post(route('rendez-vous.rapport', dernierRdv.id), {
            onSuccess: () => { reset(); onClose(); }
        });
    };

    return (
        <Modal open={open} onClose={onClose} title="Soumettre le Rapport de Rendez-vous">
            <form onSubmit={submit} className="space-y-4">
                <div className="form-group">
                    <label className="label">Compte rendu <span className="text-red-400">*</span></label>
                    <textarea className="input resize-none" rows={4} value={data.compte_rendu}
                        onChange={e => setData('compte_rendu', e.target.value)} required />
                    {errors.compte_rendu && <p className="text-xs text-red-400 mt-1">{errors.compte_rendu}</p>}
                </div>
                <div className="form-group">
                    <label className="label">Décision recommandée <span className="text-red-400">*</span></label>
                    <select className="input" value={data.decision_recommandee}
                        onChange={e => setData('decision_recommandee', e.target.value)} required>
                        <option value="favorable">Favorable</option>
                        <option value="defavorable">Défavorable</option>
                        <option value="en_attente">En attente / À revoir</option>
                    </select>
                </div>
                <div className="form-group">
                    <label className="label">Observations (Optionnel)</label>
                    <textarea className="input resize-none" rows={2} value={data.observations}
                        onChange={e => setData('observations', e.target.value)} />
                </div>
                <div className="form-group">
                    <label className="label">Fichier (PDF, DOC) <span className="text-red-400">*</span></label>
                    <input type="file" className="input file-input" accept=".pdf,.doc,.docx"
                        onChange={e => setData('fichier', e.target.files[0])} required />
                    {errors.fichier && <p className="text-xs text-red-400 mt-1">{errors.fichier}</p>}
                </div>
                <div className="flex justify-end gap-3 mt-6">
                    <button type="button" onClick={onClose} className="btn-secondary">Annuler</button>
                    <button type="submit" disabled={processing} className="btn-primary">
                        {processing ? 'Soumission...' : 'Soumettre le rapport'}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
