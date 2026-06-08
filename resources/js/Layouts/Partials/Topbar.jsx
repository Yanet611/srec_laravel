import { Link } from '@inertiajs/react';
import { AlertCircle, ArrowRight, Bell, CheckCheck, CheckCircle, Info, List, X } from 'lucide-react';

export default function Topbar({
    title,
    user,
    setMobileOpen,
    notifCount,
    notifs,
    notifOpen,
    setNotifOpen,
    marquerLue,
    marquerToutesLues,
    tempsRelatif
}) {
    const typeConfig = (type) => ({
        action_requise: {
            icon: AlertCircle,
            bg: 'rgba(245,158,11,0.14)',
            border: '#f59e0b',
            iconColor: '#fbbf24',
            dot: 'rgba(245,158,11,0.9)',
            label: 'Action requise',
        },
        alerte: {
            icon: AlertCircle,
            bg: 'rgba(239,68,68,0.14)',
            border: '#ef4444',
            iconColor: '#f87171',
            dot: 'rgba(239,68,68,0.9)',
            label: 'Alerte',
        },
        succes: {
            icon: CheckCircle,
            bg: 'rgba(52,211,153,0.12)',
            border: '#34d399',
            iconColor: '#6ee7b7',
            dot: 'rgba(52,211,153,0.9)',
            label: 'Succès',
        },
        info: {
            icon: Info,
            bg: 'rgba(59,130,246,0.12)',
            border: '#3b82f6',
            iconColor: '#60a5fa',
            dot: 'rgba(59,130,246,0.9)',
            label: 'Info',
        },
    }[type] ?? {
        icon: Info,
        bg: 'rgba(100,116,139,0.1)',
        border: '#64748b',
        iconColor: '#94a3b8',
        dot: 'rgba(100,116,139,0.7)',
        label: 'Info',
    });

    return (
        <>
            <style>{`
                /* ── Topbar ─────────────────────────────────────────────── */
                .topbar {
                    height: 58px;
                    display: flex;
                    align-items: center;
                    padding: 0 20px;
                    gap: 12px;
                    flex-shrink: 0;
                    position: relative;
                    z-index: 40;
                    background: rgba(4, 9, 26, 0.75);
                    backdrop-filter: blur(24px) saturate(180%);
                    -webkit-backdrop-filter: blur(24px) saturate(180%);
                    border-bottom: 1px solid rgba(255,255,255,0.055);
                    box-shadow: 0 1px 0 rgba(0,0,0,0.2);
                }
                .topbar-title {
                    flex: 1;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: 17px;
                    font-weight: 700;
                    color: #f1f5f9;
                    letter-spacing: -0.025em;
                    truncate: true;
                }

                /* ── Icon button ─────────────────────────────────────────── */
                .topbar-icon-btn {
                    width: 36px; height: 36px;
                    border-radius: 10px;
                    display: flex; align-items: center; justify-content: center;
                    background: rgba(255,255,255,0.06);
                    border: 1px solid rgba(255,255,255,0.08);
                    color: rgba(148,163,184,0.8);
                    cursor: pointer;
                    transition: all 0.18s ease;
                    position: relative;
                }
                .topbar-icon-btn:hover {
                    background: rgba(255,255,255,0.1);
                    color: #e2e8f0;
                    border-color: rgba(255,255,255,0.14);
                }

                /* ── Notification badge ──────────────────────────────────── */
                .notif-badge {
                    position: absolute;
                    top: -4px; right: -4px;
                    width: 17px; height: 17px;
                    background: linear-gradient(135deg, #ef4444, #dc2626);
                    border: 2px solid #04091a;
                    border-radius: 99px;
                    font-size: 9px;
                    font-weight: 800;
                    color: #fff;
                    font-family: 'Inter', sans-serif;
                    display: flex; align-items: center; justify-content: center;
                    box-shadow: 0 0 10px rgba(239,68,68,0.5);
                }

                /* ── Notification panel ──────────────────────────────────── */
                .notif-panel {
                    position: absolute;
                    top: calc(100% + 10px);
                    right: 0;
                    width: 380px;
                    z-index: 50;
                    border-radius: 20px;
                    overflow: hidden;

                    /* Très sombre, ultra-lisible */
                    background: rgba(4, 8, 22, 0.97);
                    backdrop-filter: blur(40px) saturate(200%);
                    -webkit-backdrop-filter: blur(40px) saturate(200%);
                    border: 1px solid rgba(255,255,255,0.09);
                    box-shadow:
                        0 32px 80px rgba(0,0,0,0.75),
                        0 8px 24px rgba(0,0,0,0.5),
                        0 1px 0 rgba(255,255,255,0.06) inset;
                }

                /* Header du panel */
                .notif-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 16px 20px 14px;
                    border-bottom: 1px solid rgba(255,255,255,0.06);
                    background: rgba(255,255,255,0.02);
                }
                .notif-header-title {
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: 15px;
                    font-weight: 700;
                    color: #f1f5f9;
                    letter-spacing: -0.02em;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .notif-count-pill {
                    background: rgba(37,99,235,0.25);
                    border: 1px solid rgba(59,130,246,0.3);
                    border-radius: 99px;
                    padding: 1px 7px;
                    font-size: 10px;
                    font-weight: 700;
                    color: #60a5fa;
                    font-family: 'Inter', sans-serif;
                }

                /* Boutons header */
                .notif-header-btn {
                    display: flex; align-items: center; gap: 5px;
                    padding: 5px 10px;
                    border-radius: 8px;
                    font-size: 11.5px;
                    font-weight: 500;
                    color: rgba(100,116,139,0.9);
                    background: transparent;
                    border: none;
                    cursor: pointer;
                    font-family: 'Inter', sans-serif;
                    transition: all 0.15s;
                }
                .notif-header-btn:hover {
                    background: rgba(255,255,255,0.06);
                    color: #94a3b8;
                }
                .notif-close-btn {
                    width: 28px; height: 28px;
                    border-radius: 8px;
                    display: flex; align-items: center; justify-content: center;
                    color: rgba(100,116,139,0.8);
                    background: rgba(255,255,255,0.04);
                    border: 1px solid rgba(255,255,255,0.07);
                    cursor: pointer;
                    transition: all 0.15s;
                }
                .notif-close-btn:hover {
                    background: rgba(255,255,255,0.09);
                    color: #e2e8f0;
                }

                /* Liste des notifs */
                .notif-list {
                    max-height: 400px;
                    overflow-y: auto;
                    scrollbar-width: thin;
                    scrollbar-color: rgba(255,255,255,0.1) transparent;
                }

                /* Item notif */
                .notif-item {
                    display: flex;
                    gap: 12px;
                    align-items: flex-start;
                    padding: 14px 18px;
                    border-left: 2.5px solid transparent;
                    border-bottom: 1px solid rgba(255,255,255,0.04);
                    transition: background 0.15s;
                    cursor: pointer;
                    background: transparent;
                    width: 100%;
                    text-align: left;
                    font-family: 'Inter', sans-serif;
                }
                .notif-item:hover { background: rgba(255,255,255,0.03); }
                .notif-item.unread { background: rgba(255,255,255,0.025); }

                .notif-icon-box {
                    width: 34px; height: 34px;
                    border-radius: 10px;
                    display: flex; align-items: center; justify-content: center;
                    flex-shrink: 0;
                    margin-top: 1px;
                    border: 1px solid rgba(255,255,255,0.07);
                }

                .notif-title {
                    font-size: 12.5px;
                    font-weight: 600;
                    color: #e2e8f0;
                    line-height: 1.4;
                    letter-spacing: -0.01em;
                    margin-bottom: 3px;
                }
                .notif-title.read { color: rgba(148,163,184,0.7); font-weight: 500; }

                .notif-msg {
                    font-size: 11.5px;
                    color: rgba(100,116,139,0.85);
                    line-height: 1.55;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                .notif-time {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    font-size: 10.5px;
                    font-weight: 500;
                    color: rgba(71,85,105,0.8);
                    margin-top: 5px;
                    font-family: 'Inter', sans-serif;
                }
                .notif-dot {
                    width: 5px; height: 5px;
                    border-radius: 50%;
                }

                /* Empty state */
                .notif-empty {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 44px 20px;
                    gap: 10px;
                }
                .notif-empty-icon {
                    width: 52px; height: 52px;
                    border-radius: 14px;
                    display: flex; align-items: center; justify-content: center;
                    background: rgba(255,255,255,0.04);
                    border: 1px solid rgba(255,255,255,0.07);
                    color: rgba(100,116,139,0.5);
                    margin-bottom: 4px;
                }
                .notif-empty-text {
                    font-size: 13.5px;
                    font-weight: 600;
                    color: rgba(100,116,139,0.7);
                    font-family: 'Inter', sans-serif;
                }
                .notif-empty-sub {
                    font-size: 12px;
                    color: rgba(71,85,105,0.6);
                    font-family: 'Inter', sans-serif;
                    text-align: center;
                }

                /* Footer */
                .notif-footer {
                    padding: 10px 16px;
                    border-top: 1px solid rgba(255,255,255,0.05);
                    background: rgba(0,0,0,0.2);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .notif-footer-link {
                    font-size: 12px;
                    font-weight: 600;
                    color: rgba(96,165,250,0.75);
                    font-family: 'Inter', sans-serif;
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    transition: color 0.15s;
                    text-decoration: none;
                    cursor: pointer;
                    background: none;
                    border: none;
                }
                .notif-footer-link:hover { color: #60a5fa; }

                /* Avatar */
                .topbar-avatar {
                    width: 36px; height: 36px;
                    border-radius: 10px;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 13px;
                    font-weight: 700;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    color: #fff;
                    background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
                    box-shadow: 0 0 16px rgba(37,99,235,0.4);
                    border: 1.5px solid rgba(59,130,246,0.35);
                    text-decoration: none;
                    transition: box-shadow 0.2s, transform 0.2s;
                }
                .topbar-avatar:hover {
                    box-shadow: 0 0 24px rgba(37,99,235,0.6);
                    transform: scale(1.04);
                }
            `}</style>

            <header className="topbar">
                {/* Mobile menu toggle */}
                <button className="topbar-icon-btn lg:hidden" onClick={() => setMobileOpen(true)}>
                    <List size={18} />
                </button>

                {/* Title */}
                <h1 className="topbar-title truncate">{title}</h1>

                {/* Actions droite */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>

                    {/* ── Notifications ── */}
                    <div style={{ position: 'relative' }}>
                        <button
                            onClick={() => setNotifOpen(!notifOpen)}
                            className="topbar-icon-btn"
                            style={notifOpen ? { background: 'rgba(37,99,235,0.15)', borderColor: 'rgba(59,130,246,0.3)', color: '#60a5fa' } : {}}
                        >
                            <Bell size={17} />
                            {notifCount > 0 && (
                                <span className="notif-badge">
                                    {notifCount > 9 ? '9+' : notifCount}
                                </span>
                            )}
                        </button>

                        {notifOpen && (
                            <div className="notif-panel">

                                {/* Header */}
                                <div className="notif-header">
                                    <div className="notif-header-title">
                                        <Bell size={15} style={{ color: '#60a5fa' }} />
                                        Notifications
                                        {notifCount > 0 && (
                                            <span className="notif-count-pill">{notifCount} non lu{notifCount > 1 ? 'es' : 'e'}</span>
                                        )}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        {notifCount > 0 && (
                                            <button onClick={marquerToutesLues} className="notif-header-btn" title="Tout marquer comme lu">
                                                <CheckCheck size={13} />
                                                Tout lire
                                            </button>
                                        )}
                                        <button onClick={() => setNotifOpen(false)} className="notif-close-btn">
                                            <X size={14} />
                                        </button>
                                    </div>
                                </div>

                                {/* Liste */}
                                <div className="notif-list">
                                    {notifs.length === 0 ? (
                                        <div className="notif-empty">
                                            <div className="notif-empty-icon">
                                                <Bell size={22} />
                                            </div>
                                            <p className="notif-empty-text">Aucune notification</p>
                                            <p className="notif-empty-sub">Vous êtes à jour — tout est calme pour l'instant.</p>
                                        </div>
                                    ) : (
                                        notifs.map(n => {
                                            const cfg = typeConfig(n.type);
                                            const Icon = cfg.icon;
                                            return (
                                                <button
                                                    key={n.id}
                                                    onClick={() => marquerLue(n.id, n.lien ?? null)}
                                                    className={`notif-item ${!n.lue ? 'unread' : ''}`}
                                                    style={{ borderLeftColor: !n.lue ? cfg.border : 'transparent' }}
                                                >
                                                    <div className="notif-icon-box" style={{ background: cfg.bg }}>
                                                        <Icon size={15} style={{ color: cfg.iconColor }} />
                                                    </div>
                                                    <div style={{ flex: 1, minWidth: 0 }}>
                                                        <p className={`notif-title ${n.lue ? 'read' : ''}`}>{n.titre}</p>
                                                        <p className="notif-msg">{n.message}</p>
                                                        <div className="notif-time">
                                                            <span className="notif-dot" style={{ background: cfg.dot }} />
                                                            <span>{cfg.label}</span>
                                                            <span style={{ color: 'rgba(71,85,105,0.5)' }}>·</span>
                                                            <span>{tempsRelatif(n.date_raw ?? n.date ?? n.created_at)}</span>
                                                        </div>
                                                    </div>
                                                    {!n.lue && (
                                                        <span style={{
                                                            width: 7, height: 7,
                                                            borderRadius: '50%',
                                                            background: cfg.dot,
                                                            flexShrink: 0,
                                                            marginTop: 6,
                                                            boxShadow: `0 0 6px ${cfg.dot}`,
                                                        }} />
                                                    )}
                                                </button>
                                            );
                                        })
                                    )}
                                </div>

                                {/* Footer */}
                                {notifs.length > 0 && (
                                    <div className="notif-footer">
                                        <Link href={route('notifications.all')} onClick={() => setNotifOpen(false)} className="notif-footer-link">
                                            Voir toutes les notifications
                                            <ArrowRight size={12} />
                                        </Link>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* ── Avatar ── */}
                    <Link href={route('profile.edit')} className="topbar-avatar" title={user?.name}>
                        {user?.name?.[0]?.toUpperCase() ?? 'U'}
                    </Link>
                </div>
            </header>
        </>
    );
}
