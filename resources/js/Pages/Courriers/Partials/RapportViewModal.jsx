import { Modal } from '@/Components/Ui';
import { FileText, X } from 'lucide-react';

const DECISION_LABELS = {
    favorable:   { label: '✅ Favorable',   color: 'text-green-400 bg-green-500/10 border-green-500/20' },
    defavorable: { label: '❌ Défavorable', color: 'text-red-400 bg-red-500/10 border-red-500/20' },
    en_attente:  { label: '⏳ En attente',  color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
};

export default function RapportViewModal({ open, onClose, rapport, onFileClick }) {
    if (!open || !rapport) return null;
    const dec = DECISION_LABELS[rapport.decision_recommandee] ?? DECISION_LABELS['en_attente'];
    const isPdf = rapport.fichier?.toLowerCase().endsWith('.pdf');

    if (!isPdf) {
        return (
            <Modal open={open} onClose={onClose} title="Rapport de Rendez-vous" size="md">
                <div className="space-y-5">
                    <div className={`flex items-center gap-3 p-3 rounded-xl border ${dec.color}`}>
                        <span className={`text-sm font-semibold ${dec.color.split(' ')[0]}`}>
                            Décision : {dec.label}
                        </span>
                    </div>
                    <div>
                        <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">Compte rendu</p>
                        <div className="p-4 bg-white/5 border border-white/10/5 border border-white/10 rounded-xl text-sm text-slate-200 whitespace-pre-wrap">{rapport.compte_rendu}</div>
                    </div>
                    {rapport.fichier && (
                        <a href={`/storage/${rapport.fichier}`} target="_blank" rel="noopener noreferrer"
                            onClick={() => onFileClick?.()}
                            className="flex items-center gap-3 p-3 bg-white/5 border border-white/10/5 border border-white/10 rounded-xl hover:bg-surface-900 transition-colors">
                            <FileText size={16} className="text-red-400" />
                            <div><p className="text-sm">Document joint</p></div>
                        </a>
                    )}
                </div>
                <div className="flex justify-end mt-6">
                    <button onClick={onClose} className="btn-secondary">Fermer</button>
                </div>
            </Modal>
        );
    }

    return (
        <div className="fixed inset-0 z-[999999] bg-black/80  flex flex-col items-center justify-center  fade-in duration-300 p-4">
            <div className="relative w-full max-w-3xl h-[85vh] rounded-xl overflow-hidden shadow-2xl border border-white/20 bg-white/5 border border-white/10">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-10 h-10 bg-red-600 hover:bg-red-500 rounded-full flex items-center justify-center text-slate-100 shadow-[0_0_15px_rgba(220,38,38,0.5)] transition-all z-10"
                >
                    <X size={20} strokeWidth={3} />
                </button>
                <iframe
                    src={`/storage/${rapport.fichier}#toolbar=0&navpanes=0`}
                    className="w-full h-full border-0"
                    title="Rapport PDF"
                    onLoad={() => onFileClick?.()}
                />
            </div>
        </div>
    );
}
