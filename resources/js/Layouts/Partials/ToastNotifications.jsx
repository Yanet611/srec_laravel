import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from 'lucide-react';

export default function ToastNotifications({ toast, onClose }) {
    if (!toast) return null;

    const config = {
        success: { icon: CheckCircle, bgClass: 'border-l-emerald-500 bg-emerald-950/20', iconColor: 'text-emerald-400' },
        error:   { icon: AlertCircle, bgClass: 'border-l-red-500 bg-red-950/20', iconColor: 'text-red-400' },
        warning: { icon: AlertTriangle, bgClass: 'border-l-amber-500 bg-amber-950/20', iconColor: 'text-amber-400' },
        info:    { icon: Info, bgClass: 'border-l-blue-500 bg-blue-950/20', iconColor: 'text-blue-400' }
    }[toast.type] || { icon: Info, bgClass: 'border-l-blue-500 bg-blue-950/20', iconColor: 'text-blue-400' };

    const Icon = config.icon;

    return (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[99999] max-w-sm w-full shadow-2xl ">
            <div className={`card-saas-lg p-4 flex items-center gap-3 border-l-4 ${config.bgClass}`}>
                <Icon className={config.iconColor} size={20} />
                
                <p className="flex-1 text-sm font-medium text-slate-900">{toast.message}</p>
                
                <button onClick={onClose} className="text-slate-500 hover:text-slate-900 p-1 rounded-lg hover:bg-slate-50 transition-colors">
                    <X size={16} />
                </button>
            </div>
        </div>
    );
}
