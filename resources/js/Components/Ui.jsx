import { Archive, ArrowRight, CheckCircle, Clock, Edit2, MessageCircle, Plus, User } from 'lucide-react';

// Badge de statut coloré
export function StatusBadge({ statut, color, label }) {
    const colorMap = {
        blue:   'badge-blue',
        green:  'badge-green',
        red:    'badge-red',
        orange: 'badge-orange',
        yellow: 'badge-yellow',
        purple: 'badge-purple',
        gray:   'badge-gray',
        slate:  'badge-slate',
    };

    const dotColor = {
        blue:   'bg-blue-400',
        green:  'bg-emerald-400',
        red:    'bg-red-400',
        orange: 'bg-orange-400',
        yellow: 'bg-amber-400',
        purple: 'bg-purple-400',
        gray:   'bg-slate-400',
        slate:  'bg-slate-500',
    };

    return (
        <span className={`badge ${colorMap[color] ?? 'badge-gray'}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${dotColor[color] ?? 'bg-slate-400'}`} />
            {label ?? statut}
        </span>
    );
}

// Card de KPI
export function KpiCard({ title, value, subtitle, icon: Icon, color = 'blue', trend }) {
    const colorStyles = {
        blue:   { bg: 'from-srec-600/20 to-srec-900/20', border: 'border-srec-500/30', icon: 'text-srec-400', iconBg: 'bg-srec-600/20' },
        green:  { bg: 'from-emerald-600/20 to-emerald-900/20', border: 'border-emerald-500/30', icon: 'text-emerald-400', iconBg: 'bg-emerald-600/20' },
        amber:  { bg: 'from-amber-600/20 to-amber-900/20', border: 'border-amber-500/30', icon: 'text-amber-400', iconBg: 'bg-amber-600/20' },
        purple: { bg: 'from-purple-600/20 to-purple-900/20', border: 'border-purple-500/30', icon: 'text-purple-400', iconBg: 'bg-purple-600/20' },
        red:    { bg: 'from-red-600/20 to-red-900/20', border: 'border-red-500/30', icon: 'text-red-400', iconBg: 'bg-red-600/20' },
    };
    const s = colorStyles[color] ?? colorStyles.blue;

    return (
        <div className={`kpi-card bg-gradient-to-br ${s.bg} ${s.border} p-6`}>
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{title}</p>
                    <p className="text-3xl font-bold text-slate-100 mt-2">{value}</p>
                    {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
                </div>
                <div className={`w-11 h-11 rounded-xl ${s.iconBg} flex items-center justify-center`}>
                    <Icon size={22} className={s.icon} />
                </div>
            </div>
            {trend !== undefined && (
                <div className="flex items-center gap-1 text-xs">
                    <span className={trend >= 0 ? 'text-emerald-400' : 'text-red-400'}>
                        {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
                    </span>
                    <span className="text-slate-600">vs mois dernier</span>
                </div>
            )}
        </div>
    );
}

// Timeline d'historique
export function Timeline({ items }) {
    const actionDetails = (action) => ({
        created:       { label: 'Création du dossier', color: 'from-emerald-400 to-emerald-600', text: 'text-emerald-400', icon: Plus, bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
        updated:       { label: 'Mise à jour', color: 'from-blue-400 to-blue-600', text: 'text-blue-400', icon: Edit2, bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
        statut_change: { label: 'Changement de statut', color: 'from-amber-400 to-amber-600', text: 'text-amber-400', icon: CheckCircle, bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
        archived:      { label: 'Archivage', color: 'from-slate-400 to-slate-600', text: 'text-slate-400', icon: Archive, bg: 'bg-slate-500/10', border: 'border-slate-500/20' },
    }[action] ?? { label: action, color: 'from-purple-400 to-purple-600', text: 'text-purple-400', icon: MessageCircle, bg: 'bg-purple-500/10', border: 'border-purple-500/20' });

    const formatStatut = (s) => ({
        soumis: 'Soumis',
        recu: 'Reçu',
        pris_en_charge: 'Pris en charge',
        rdv_planifie: 'RDV planifié',
        entretien_realise: 'Entretien réalisé',
        soumis_directrice: 'Chez la Directrice',
        examine_directrice: 'En cours de traitement',
        soumis_recteur: 'Chez le Recteur',
        analyse_recteur: "En cours d'analyse",
        valide: 'Validé',
        rejete: 'Rejeté',
        archive: 'Archivé'
    }[s] ?? s);

    if (!items?.length) {
        return (
            <div className="flex flex-col items-center justify-center py-10 text-center bg-white/5 border border-white/10/5 rounded-2xl border border-white/10 border-dashed backdrop-blur-sm">
                <Clock size={28} className="text-slate-500 mb-3" />
                <p className="text-slate-400 text-sm font-medium">Aucun historique disponible.</p>
            </div>
        );
    }

    return (
        <div className="relative pl-2 space-y-6 before:absolute before:inset-0 before:ml-[1.65rem] before:-translate-x-px before:h-full before:w-[2px] before:bg-gradient-to-b before:from-white/20 before:via-white/10 before:to-transparent">
            {items.map((item, i) => {
                const details = actionDetails(item.action);
                const ActionIcon = details.icon;
                
                return (
                    <div key={item.id ?? i} className="relative flex items-start gap-4 group">
                        {/* Icon */}
                        <div className={`mt-1 flex items-center justify-center w-10 h-10 shrink-0 rounded-full border-[3px] border-slate-900 bg-gradient-to-br ${details.color} text-white shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all duration-300 z-10`}>
                            <ActionIcon size={16} strokeWidth={2.5} />
                        </div>
                        {/* Card */}
                        <div className={`flex-1 card-glass p-5 rounded-2xl border ${details.border} hover:border-white/20 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 relative overflow-hidden`}>
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${details.color} opacity-[0.03] rounded-bl-full pointer-events-none`} />
                            
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 relative z-10">
                                <span className={`text-sm font-bold tracking-wide ${details.text}`}>{details.label}</span>
                                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/80 text-[10px] font-medium text-slate-400 border border-white/5 shadow-inner">
                                    <Clock size={10} />
                                    {new Date(item.date).toLocaleString('fr-FR', {
                                        day: '2-digit', month: 'short', year: 'numeric',
                                        hour: '2-digit', minute: '2-digit'
                                    })}
                                </div>
                            </div>
                            
                            {item.ancien_statut && item.nouveau_statut && (
                                <div className="flex items-center flex-wrap gap-2 mb-3 relative z-10">
                                    <span className="px-3 py-1 bg-slate-800/80 rounded-lg text-xs text-slate-400 font-medium border border-white/5">
                                        {formatStatut(item.ancien_statut)}
                                    </span>
                                    <ArrowRight size={14} className="text-slate-500" />
                                    <span className={`px-3 py-1 ${details.bg} ${details.text} rounded-lg text-xs font-semibold border ${details.border} shadow-[0_0_10px_rgba(255,255,255,0.02)]`}>
                                        {formatStatut(item.nouveau_statut)}
                                    </span>
                                </div>
                            )}
                            
                            {item.commentaire && (
                                <div className={`mb-3 p-3.5 bg-slate-900/50 rounded-xl border-l-2 ${details.border.replace('border-', 'border-l-')} relative overflow-hidden group-hover:bg-slate-900/70 transition-colors z-10`}>
                                    <div className="absolute top-0 right-0 p-2 opacity-10">
                                        <MessageCircle size={32} className={details.text} />
                                    </div>
                                    <p className="text-sm text-slate-300 relative z-10 leading-relaxed italic">
                                        "{item.commentaire}"
                                    </p>
                                </div>
                            )}
                            
                            <div className="flex items-center gap-2 pt-3 border-t border-white/5 mt-2 relative z-10">
                                <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0 border border-white/10">
                                    <User size={12} className="text-slate-400" />
                                </div>
                                <span className="text-xs font-medium text-slate-500">{item.user}</span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

// ─── Composant SectionCard ───────────────────────────────────────────────────
export function SectionCard({ title, icon: Icon, accent, children }) {
    return (
        <div className={`card-glass overflow-hidden ${accent ? 'border-t-2 border-t-' + accent : ''}`}>
            {title && (
                <div className="px-5 py-4 border-b border-white/5 flex items-center gap-2">
                    {Icon && <Icon size={14} className="text-slate-500" />}
                    <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
                </div>
            )}
            <div className="p-5">{children}</div>
        </div>
    );
}


// Table vide
export function EmptyState({ icon: Icon, title, description, action }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10/5 border border-white/10 flex items-center justify-center mb-4">
                <Icon size={32} className="text-slate-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-300">{title}</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-xs">{description}</p>
            {action && <div className="mt-4">{action}</div>}
        </div>
    );
}

// Modal simple
export function Modal({ open, onClose, title, children, size = 'md' }) {
    if (!open) return null;

    const sizeClass = {
        sm: 'max-w-md',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl',
    }[size] ?? 'max-w-lg';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 " onClick={onClose} />
            <div className={`relative w-full ${sizeClass} card-glass-lg p-6`}>
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-bold text-slate-100">{title}</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-100 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}

// Modal de confirmation
export function ConfirmModal({ open, onClose, onConfirm, title, message, confirmText = 'Confirmer', cancelText = 'Annuler', danger = false }) {
    if (!open) return null;
    return (
        <Modal open={open} onClose={onClose} title={title} size="sm">
            <p className="text-sm text-slate-300 mb-6">{message}</p>
            <div className="flex justify-end gap-3">
                <button onClick={onClose} className="btn-secondary">{cancelText}</button>
                <button onClick={() => { onConfirm(); onClose(); }} className={`btn-primary ${danger ? 'bg-red-600 hover:bg-red-500 border-red-500' : ''}`}>
                    {confirmText}
                </button>
            </div>
        </Modal>
    );
}

// Pagination wrapper Inertia
export function Pagination({ links }) {
    if (!links || links.length <= 3) return null;

    return (
        <div className="flex items-center gap-1 mt-4 justify-center">
            {links.map((link, i) => (
                link.url ? (
                    <a
                        key={i}
                        href={link.url}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                            link.active
                                ? 'bg-srec-600 text-slate-100'
                                : 'bg-white/5 border border-white/10/5 border border-white/10 text-slate-500 hover:bg-surface-900 hover:text-slate-100'
                        }`}
                    />
                ) : (
                    <span
                        key={i}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                        className="px-3 py-1.5 rounded-lg text-xs text-slate-300"
                    />
                )
            ))}
        </div>
    );
}

// Composant Workflow Stepper
export function WorkflowStepper({ steps, currentStepIndex }) {
    if (!steps || steps.length === 0) return null;
    return (
        <div className="card-glass p-6 mb-8 overflow-hidden relative border border-white/5 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-srec-500/5 via-purple-500/5 to-emerald-500/5 pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between max-w-4xl mx-auto">
                {steps.map((step, index) => {
                    const isCompleted = index < currentStepIndex;
                    const isCurrent = index === currentStepIndex;
                    const Icon = step.icon || CheckCircle;
                    return (
                        <div key={index} className="flex flex-col items-center relative flex-1">
                            {/* Ligne connectrice */}
                            {index < steps.length - 1 && (
                                <div className={`absolute top-6 left-[50%] w-full h-[2px] transition-colors duration-500 ${isCompleted ? 'bg-srec-500/50' : 'bg-white/5 border border-white/10/5'}`}>
                                    {isCompleted && <div className="absolute inset-0 bg-srec-400 blur-[2px] opacity-30" />}
                                </div>
                            )}
                            
                            {/* Cercle */}
                            <div className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-[3px] transition-all duration-500 ${
                                isCompleted ? 'bg-srec-600 border-srec-400 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]' :
                                isCurrent ? 'bg-slate-800 border-srec-400 text-srec-400 shadow-[0_0_20px_rgba(37,99,235,0.2)] scale-110' :
                                'bg-slate-900 border-white/10 text-slate-600'
                            }`}>
                                <Icon size={18} className={isCurrent ? 'animate-pulse' : ''} />
                            </div>
                            
                            {/* Texte */}
                            <div className={`mt-4 text-center transition-colors duration-500 ${
                                isCompleted ? 'text-slate-300 font-medium' :
                                isCurrent ? 'text-srec-400 font-bold' :
                                'text-slate-600'
                            }`}>
                                <p className="text-[10px] sm:text-xs uppercase tracking-wider">{step.label}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
