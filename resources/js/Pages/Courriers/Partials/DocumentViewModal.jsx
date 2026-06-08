import { FileText, X } from 'lucide-react';

export default function DocumentViewModal({ open, onClose, fileUrl, onFileClick, title = "Visionneuse Document" }) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[999999] bg-black/80  flex flex-col items-center justify-center  fade-in duration-300 p-4">
            <div className="relative w-full max-w-3xl h-[85vh] rounded-xl overflow-hidden shadow-2xl border border-white/20 bg-white/5 border border-white/10/5 border border-white/10 flex flex-col items-center justify-center">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-10 h-10 bg-red-600 hover:bg-red-500 rounded-full flex items-center justify-center text-slate-100 shadow-[0_0_15px_rgba(220,38,38,0.5)] transition-all z-10"
                    title="Fermer le lecteur PDF"
                >
                    <X size={20} strokeWidth={3} />
                </button>
                {fileUrl ? (
                    <iframe
                        src={`${fileUrl}#toolbar=0&navpanes=0`}
                        className="w-full h-full border-0"
                        title={title}
                        onLoad={() => onFileClick?.()}
                    />
                ) : (
                    <div className="text-center p-8">
                        <FileText size={48} className="text-slate-600 mx-auto mb-4" />
                        <p className="text-slate-300 font-medium">Aucun document attaché.</p>
                        <button onClick={() => { onFileClick?.(); onClose(); }} className="btn-primary mt-4">
                            Continuer quand même
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
