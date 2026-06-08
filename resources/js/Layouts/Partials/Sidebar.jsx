import { Link } from '@inertiajs/react';
import { Archive, BarChart, Calendar, ChevronLeft, FileText, Handshake, LayoutDashboard, List, LogOut, Mail, Plane, ShieldCheck, User, Users, Zap } from 'lucide-react';

const navItems = [
    {
        section: 'Principal',
        items: [
            { label: 'Tableau de bord', icon: LayoutDashboard, route: 'dashboard', roles: ['admin', 'directrice', 'recteur', 'secretariat'] },
        ]
    },
    {
        section: 'Gestion',
        items: [
            { label: 'Courriers',   icon: Mail, route: 'courriers.index',   roles: ['admin', 'directrice', 'recteur', 'secretariat'] },
            { label: 'Partenaires', icon: Handshake,      route: 'partenaires.index', roles: ['admin', 'directrice', 'recteur', 'secretariat'] },
            { label: 'Conventions', icon: FileText,       route: 'conventions.index', roles: ['admin', 'directrice', 'recteur', 'secretariat'] },
            { label: 'Activités',   icon: Zap,      route: 'activites.index',   roles: ['admin', 'directrice'] },
            { label: 'Mobilités',   icon: Plane,       route: 'mobilites.index',   roles: ['admin', 'directrice', 'recteur'] },
            { label: 'Rendez-vous', icon: Calendar,  route: 'rendez-vous.index', roles: ['admin', 'directrice', 'secretariat'] },
        ]
    },
    {
        section: 'Analyse',
        items: [
            { label: 'Statistiques', icon: BarChart,  route: 'statistiques.index', roles: ['admin', 'directrice'] },
            { label: 'Archives',     icon: Archive,    route: 'archives.index',     roles: ['admin', 'directrice', 'secretariat'] },
        ]
    },
    {
        section: 'Administration',
        items: [
            { label: 'Utilisateurs', icon: Users,       route: 'users.index', roles: ['admin'] },
            { label: 'Logs Système', icon: ShieldCheck, route: 'logs.index',  roles: ['admin'] },
        ]
    },
];

const ROLE_META = {
    admin:      { label: 'Administrateur',   color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
    directrice: { label: 'Directrice SREC',  color: '#60a5fa', bg: 'rgba(59,130,246,0.12)' },
    recteur:    { label: 'Recteur',          color: '#c4b5fd', bg: 'rgba(139,92,246,0.12)' },
    secretariat:{ label: 'Secrétariat',      color: '#34d399', bg: 'rgba(52,211,153,0.12)' },
};

export default function Sidebar({ userRole, user, collapsed, setCollapsed, currentRoute }) {
    const role = ROLE_META[userRole] ?? { label: 'Utilisateur', color: '#94a3b8', bg: 'rgba(148,163,184,0.1)' };
    const initial = user?.name?.[0]?.toUpperCase() ?? 'U';

    return (
        <>
            <style>{`
                /* ── Sidebar premium ──────────────────────────────────────── */
                .sidebar-wrap {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    font-family: 'Inter', sans-serif;
                }

                /* Logo zone */
                .sidebar-logo {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 18px 16px;
                    border-bottom: 1px solid rgba(255,255,255,0.055);
                }
                .sidebar-logo-icon {
                    width: 38px; height: 38px;
                    border-radius: 12px;
                    display: flex; align-items: center; justify-content: center;
                    flex-shrink: 0;
                    background: linear-gradient(135deg, rgba(37,99,235,0.35) 0%, rgba(109,40,217,0.30) 100%);
                    border: 1px solid rgba(59,130,246,0.3);
                    box-shadow: 0 0 20px rgba(37,99,235,0.2), 0 1px 0 rgba(255,255,255,0.06) inset;
                    color: #60a5fa;
                }
                .sidebar-logo-name {
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: 14.5px;
                    font-weight: 800;
                    color: #f1f5f9;
                    letter-spacing: -0.03em;
                    line-height: 1;
                }
                .sidebar-logo-sub {
                    font-size: 10.5px;
                    color: rgba(100,116,139,0.65);
                    margin-top: 3px;
                    font-weight: 500;
                    letter-spacing: 0.04em;
                }
                .sidebar-collapse-btn {
                    margin-left: auto;
                    width: 26px; height: 26px;
                    border-radius: 7px;
                    display: flex; align-items: center; justify-content: center;
                    color: rgba(100,116,139,0.6);
                    background: rgba(255,255,255,0.04);
                    border: 1px solid rgba(255,255,255,0.07);
                    cursor: pointer;
                    transition: all 0.15s;
                    flex-shrink: 0;
                }
                .sidebar-collapse-btn:hover {
                    background: rgba(255,255,255,0.08);
                    color: #94a3b8;
                }

                /* User card */
                .sidebar-user {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 14px 16px;
                    border-bottom: 1px solid rgba(255,255,255,0.045);
                    background: rgba(0,0,0,0.12);
                }
                .sidebar-avatar {
                    width: 36px; height: 36px;
                    border-radius: 10px;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 14px;
                    font-weight: 700;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    color: #fff;
                    background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
                    flex-shrink: 0;
                    box-shadow: 0 0 12px rgba(37,99,235,0.35);
                }
                .sidebar-user-name {
                    font-size: 13px;
                    font-weight: 600;
                    color: #e2e8f0;
                    letter-spacing: -0.01em;
                    line-height: 1;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .sidebar-role-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                    padding: 2px 8px;
                    border-radius: 99px;
                    font-size: 10px;
                    font-weight: 700;
                    margin-top: 4px;
                    letter-spacing: 0.04em;
                    width: fit-content;
                }
                .sidebar-status {
                    width: 7px; height: 7px;
                    border-radius: 50%;
                    background: #34d399;
                    margin-left: auto;
                    flex-shrink: 0;
                    box-shadow: 0 0 7px rgba(52,211,153,0.7);
                }

                /* Nav */
                .sidebar-nav { flex: 1; overflow-y: auto; padding: 10px 8px; }

                .sidebar-section-label {
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    color: #94a3b8;
                    padding: 8px 8px 4px;
                    margin-top: 6px;
                }

                /* Item nav */
                .nav-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 10px 12px;
                    border-radius: 11px;
                    font-size: 14px;
                    font-weight: 600;
                    color: #cbd5e1;
                    border: 1px solid transparent;
                    cursor: pointer;
                    transition: all 0.18s ease;
                    text-decoration: none;
                    margin-bottom: 2px;
                    font-family: 'Inter', sans-serif;
                    letter-spacing: -0.01em;
                }
                .nav-item:hover {
                    background: rgba(255,255,255,0.06);
                    color: #ffffff;
                    border-color: rgba(255,255,255,0.08);
                }
                .nav-item.active {
                    background: linear-gradient(135deg, rgba(37,99,235,0.25) 0%, rgba(109,40,217,0.18) 100%);
                    color: #bfdbfe;
                    border-color: rgba(59,130,246,0.25);
                    font-weight: 700;
                    box-shadow: 0 0 20px rgba(37,99,235,0.15), 0 1px 0 rgba(255,255,255,0.06) inset;
                }
                .nav-item.collapsed { justify-content: center; }

                /* Bottom */
                .sidebar-bottom {
                    padding: 8px;
                    border-top: 1px solid rgba(255,255,255,0.045);
                    background: rgba(0,0,0,0.1);
                }
                .nav-item-logout { color: rgba(248,113,113,0.6); }
                .nav-item-logout:hover {
                    background: rgba(239,68,68,0.08);
                    color: #f87171;
                    border-color: rgba(239,68,68,0.12);
                }
            `}</style>

            <div className="sidebar-wrap">
                {/* Logo */}
                <div className="sidebar-logo" style={collapsed ? { justifyContent: 'center', padding: '18px 0' } : {}}>
                    <div className="sidebar-logo-icon">
                        <ShieldCheck size={20} />
                    </div>
                    {!collapsed && (
                        <>
                            <div style={{ minWidth: 0 }}>
                                <div className="sidebar-logo-name">SREC</div>
                                <div className="sidebar-logo-sub">UGANC · Portail</div>
                            </div>
                            <button className="sidebar-collapse-btn" onClick={() => setCollapsed(true)}>
                                <ChevronLeft size={13} />
                            </button>
                        </>
                    )}
                </div>

                {/* User */}
                {!collapsed ? (
                    <div className="sidebar-user">
                        <div className="sidebar-avatar">{initial}</div>
                        <div style={{ minWidth: 0 }}>
                            <div className="sidebar-user-name">{user?.name}</div>
                            <div
                                className="sidebar-role-badge"
                                style={{ background: role.bg, color: role.color, border: `1px solid ${role.color}30` }}
                            >
                                {role.label}
                            </div>
                        </div>
                        <span className="sidebar-status" />
                    </div>
                ) : (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.045)' }}>
                        <div className="sidebar-avatar" style={{ width: 30, height: 30, fontSize: 12 }}>{initial}</div>
                    </div>
                )}

                {/* Nav */}
                <nav className="sidebar-nav custom-scrollbar">
                    {navItems.map(section => {
                        const visible = section.items.filter(i => i.roles.includes(userRole));
                        if (!visible.length) return null;
                        return (
                            <div key={section.section}>
                                {!collapsed && (
                                    <div className="sidebar-section-label">{section.section}</div>
                                )}
                                {visible.map(item => {
                                    const Icon = item.icon;
                                    const isActive = currentRoute === item.route ||
                                        currentRoute?.startsWith(item.route.replace('.index', ''));
                                    return (
                                        <Link
                                            key={item.route}
                                            href={route(item.route)}
                                            className={`nav-item ${isActive ? 'active' : ''} ${collapsed ? 'collapsed' : ''}`}
                                            title={collapsed ? item.label : undefined}
                                        >
                                            <Icon size={17} style={{ flexShrink: 0 }} />
                                            {!collapsed && <span>{item.label}</span>}
                                        </Link>
                                    );
                                })}
                            </div>
                        );
                    })}
                </nav>

                {/* Bottom */}
                <div className="sidebar-bottom">
                    <Link href={route('profile.edit')} className={`nav-item ${collapsed ? 'collapsed' : ''}`}>
                        <User size={16} />
                        {!collapsed && <span>Profil</span>}
                    </Link>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className={`nav-item nav-item-logout w-full text-left ${collapsed ? 'collapsed' : ''}`}
                    >
                        <LogOut size={16} />
                        {!collapsed && <span>Déconnexion</span>}
                    </Link>
                </div>
            </div>
        </>
    );
}
