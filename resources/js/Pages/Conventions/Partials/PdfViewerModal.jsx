import React from 'react';
import { FileText, X } from 'lucide-react';

export default function PdfViewerModal({ open, onClose, fileUrl }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-[999999] bg-black/80  flex items-center justify-center  fade-in duration-300 p-8">
            <div className="relative bg-white/5 border border-white/10/5 border border-white/10 border border-white/20 rounded-xl shadow-2xl overflow-hidden"
                 style={{ width: 'min(780px, calc(100vw - 64px))', height: '85vh' }}>
                <button onClick={onClose}
                    className="absolute top-4 right-4 w-10 h-10 bg-red-600 hover:bg-red-500 rounded-full flex items-center justify-center text-slate-100 shadow-[0_0_15px_rgba(220,38,38,0.5)] transition-all z-10">
                    <X size={20} strokeWidth={3} />
                </button>
                {fileUrl ? (
                    <iframe src={`${fileUrl}#toolbar=0&navpanes=0`} className="w-full h-full border-0" title="Document PDF" />
                ) : (
                    <div className="flex flex-col items-center justify-center h-full gap-4">
                        <FileText size={48} className="text-slate-600" />
                        <p className="text-slate-300">Aucun document disponible.</p>
                        <button onClick={onClose} className="btn-secondary">Fermer</button>
                    </div>
                )}
            </div>
        </div>
    );
}
