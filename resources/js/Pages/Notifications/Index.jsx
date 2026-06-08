import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Pagination } from '@/Components/Ui';
import { AlertCircle, ArrowRight, Bell, CheckCheck, CheckCircle, Info, Mail } from 'lucide-react';

export default function NotificationsIndex({ notifications }) {
    const listNotifs = notifications.data ?? [];
    const links = notifications.links ?? [];

    const typeConfig = (type) => ({
        action_requise: {
            icon: AlertCircle,
            bg: 'rgba(245,158,11,0.12)',
            border: '#f59e0b',
            iconColor: '#fbbf24',
            dot: 'rgba(245,158,11,0.9)',
            label: 'Action requise',
            badgeClass: 'badge-yellow',
        },
        alerte: {
            icon: AlertCircle,
            bg: 'rgba(239,68,68,0.12)',
            border: '#ef4444',
            iconColor: '#f87171',
            dot: 'rgba(239,68,68,0.9)',
            label: 'Alerte',
            badgeClass: 'badge-red',
        },
        succes: {
            icon: CheckCircle,
            bg: 'rgba(52,211,153,0.10)',
            border: '#34d399',
            iconColor: '#6ee7b7',
            dot: 'rgba(52,211,153,0.9)',
            label: 'Succès',
            badgeClass: 'badge-green',
        },
        info: {
            icon: Info,
            bg: 'rgba(59,130,246,0.10)',
            border: '#3b82f6',
            iconColor: '#60a5fa',
            dot: 'rgba(59,130,246,0.9)',
            label: 'Info',
            badgeClass: 'badge-blue',
        },
    }[type] ?? {
        icon: Info,
        bg: 'rgba(148,163,184,0.08)',
        border: '#64748b',
        iconColor: '#94a3b8',
        dot: 'rgba(100,116,139,0.7)',
        label: 'Info',
        badgeClass: 'badge-gray',
    });

    const tempsRelatif = (dateStr) => {
        const diff = Math.floor((Date.now() - new Date(dateStr)) / 1000);
        if (diff < 60)   return 'À l\'instant';
        if (diff < 3600) return `Il y a ${Math.floor(diff / 60)} min`;
        if (diff < 86400) return `Il y a ${Math.floor(diff / 3600)}h`;
        return `Il y a ${Math.floor(diff / 86400)}j`;
    };

    const handleNotifClick = async (n) => {
        if (!n.lue) {
            try {
                await fetch(route('notifications.lue', n.id), {
                    method: 'POST',
                    headers: {
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]')?.content,
                    }
                });
            } catch (e) {
                console.error(e);
            }
        }
        if (n.lien) {
            router.visit(n.lien);
        } else {
            router.reload({ only: ['notifications'] });
        }
    };

    const handleToutMarquerLue = async () => {
        try {
            await fetch(route('notifications.tout-lire'), {
                method: 'POST',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]')?.content,
                }
            });
            router.reload({ only: ['notifications'] });
        } catch (e) {
            console.error(e);
        }
    };

    const unreadCount = listNotifs.filter(n => !n.lue).length;

    return (
        <AppLayout title="Notifications">
            <Head title="Notifications" />

            <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h2 className="page-title">
                        Toutes les <span className="gradient-text">Notifications</span>
                    </h2>
                    <p className="page-subtitle">Consultez et gérez l'ensemble de vos alertes et activités</p>
                </div>
                {unreadCount > 0 && (
                    <button
                        onClick={handleToutMarquerLue}
                        className="btn btn-secondary self-start sm:self-center"
                    >
                        <CheckCheck size={16} />
                        Tout marquer comme lu
                    </button>
                )}
            </div>

            <div className="card-glass-lg overflow-hidden">
                {listNotifs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10/5 border border-white/10 flex items-center justify-center text-slate-500 mb-4">
                            <Bell size={28} />
                        </div>
                        <h3 className="text-base font-semibold text-slate-200 mb-1">Aucune notification</h3>
                        <p className="text-sm text-slate-500 max-w-sm">Vous n'avez pas encore reçu de notification ou toutes vos alertes ont été effacées.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-white/5">
                        {listNotifs.map(n => {
                            const cfg = typeConfig(n.type);
                            const Icon = cfg.icon;
                            return (
                                <div
                                    key={n.id}
                                    onClick={() => handleNotifClick(n)}
                                    className={`flex items-start gap-4 p-5 transition-all duration-200 cursor-pointer ${
                                        !n.lue 
                                            ? 'bg-white/5 border border-white/10/[0.02] border-l-4 border-l-blue-500/80' 
                                            : 'hover:bg-white/5 border border-white/10/[0.01] border-l-4 border-l-transparent'
                                    }`}
                                    style={!n.lue && cfg.border ? { borderLeftColor: cfg.border } : {}}
                                >
                                    {/* Icon Box */}
                                    <div 
                                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/5 shadow-inner"
                                        style={{ background: cfg.bg }}
                                    >
                                        <Icon size={18} style={{ color: cfg.iconColor }} />
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 mb-1">
                                            <h4 className={`text-sm font-semibold text-slate-100 ${n.lue ? 'text-slate-400 font-medium' : ''}`}>
                                                {n.titre}
                                            </h4>
                                            <div className="flex items-center gap-2">
                                                <span className={`badge ${cfg.badgeClass}`}>
                                                    {cfg.label}
                                                </span>
                                                <span className="text-[11px] text-slate-500 font-medium font-mono">
                                                    {tempsRelatif(n.date_raw ?? n.date)}
                                                </span>
                                            </div>
                                        </div>
                                        <p className="text-xs text-slate-400 leading-relaxed mb-2 max-w-3xl">
                                            {n.message}
                                        </p>
                                        {n.lien && (
                                            <div className="inline-flex items-center gap-1 text-[11px] text-blue-400 hover:text-blue-300 font-semibold transition-colors mt-1">
                                                <span>Accéder au dossier</span>
                                                <ArrowRight size={10} />
                                            </div>
                                        )}
                                    </div>

                                    {/* Unread indicator dot */}
                                    {!n.lue && (
                                        <span 
                                            className="w-2.5 h-2.5 rounded-full flex-shrink-0 self-center"
                                            style={{ 
                                                background: cfg.border || '#3b82f6',
                                                boxShadow: `0 0 8px ${cfg.border || '#3b82f6'}`
                                            }}
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {links.length > 3 && (
                <div className="mt-6">
                    <Pagination links={links} />
                </div>
            )}
        </AppLayout>
    );
}
