import { useState, useEffect, useCallback } from 'react';
import { usePage, router } from '@inertiajs/react';
import { List } from 'lucide-react';
import Sidebar from './Partials/Sidebar';
import Topbar from './Partials/Topbar';
import ToastNotifications from './Partials/ToastNotifications';

export default function AppLayout({ children, title }) {
    const { auth, ziggy } = usePage().props;
    const user = auth?.user;
    const userRole = user?.roles?.[0]?.name ?? 'secretariat';

    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [notifCount, setNotifCount] = useState(0);
    const [notifs, setNotifs] = useState([]);
    const [notifOpen, setNotifOpen] = useState(false);
    const [toast, setToast] = useState(null);

    const flash = usePage().props.flash;

    useEffect(() => {
        if (flash?.success) setToast({ type: 'success', message: flash.success });
        else if (flash?.error) setToast({ type: 'error', message: flash.error });
        else if (flash?.warning) setToast({ type: 'warning', message: flash.warning });
        else if (flash?.info) setToast({ type: 'info', message: flash.info });

        if (flash?.success || flash?.error || flash?.warning || flash?.info) {
            const timer = setTimeout(() => setToast(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    const currentRoute = ziggy?.location
        ? Object.entries(ziggy?.namedRoutes || {}).find(([name, r]) =>
            ziggy.location.includes(r.uri?.split('{')[0]?.replace(/\/$/, '')))?.[0]
        : '';

    // Polling notifications toutes les 60s
    const fetchNotifs = useCallback(async () => {
        try {
            const res = await fetch(route('notifications.index'), {
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'Accept': 'application/json'
                }
            });
            if (res.ok) {
                const data = await res.json();
                setNotifCount(data.non_lues ?? 0);
                setNotifs(data.notifications ?? []);
            }
        } catch {}
    }, []);

    useEffect(() => {
        fetchNotifs();

        if (user && window.Echo) {
            window.Echo.private(`user.${user.id}`)
                .listen('NotificationEnvoyee', (e) => {
                    setNotifs(prev => [e.notification, ...prev]);
                    setNotifCount(prev => prev + 1);
                    setToast({
                        type: e.notification.type === 'alerte' || e.notification.priorite === 'urgente' ? 'error' : 'info',
                        message: `${e.notification.titre} — ${e.notification.message}`
                    });
                });

            return () => {
                window.Echo.leaveChannel(`user.${user.id}`);
            };
        }
    }, [fetchNotifs, user]);

    const marquerLue = async (notifId, url) => {
        setNotifOpen(false);
        try {
            await fetch(route('notifications.lue', notifId), {
                method: 'POST',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]')?.content,
                }
            });
            await fetchNotifs();
        } catch {}
        if (url) router.visit(url);
    };

    const marquerToutesLues = async () => {
        try {
            await fetch(route('notifications.tout-lire'), {
                method: 'POST',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]')?.content,
                }
            });
            await fetchNotifs();
        } catch {}
    };

    const tempsRelatif = (dateStr) => {
        const diff = Math.floor((Date.now() - new Date(dateStr)) / 1000);
        if (diff < 60)   return 'À l\'instant';
        if (diff < 3600) return `Il y a ${Math.floor(diff / 60)} min`;
        if (diff < 86400) return `Il y a ${Math.floor(diff / 3600)}h`;
        return `Il y a ${Math.floor(diff / 86400)}j`;
    };

    return (
        <div className="flex h-screen overflow-hidden bg-mesh-gradient">
            {/* Desktop Sidebar */}
            <aside className={`sidebar hidden lg:flex flex-col transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'} flex-shrink-0`}>
                {collapsed && (
                    <div className="flex justify-center py-4 border-b border-slate-100">
                        <button onClick={() => setCollapsed(false)} className="text-slate-500 hover:text-slate-900 transition-colors p-1">
                            <List size={18} />
                        </button>
                    </div>
                )}
                <Sidebar userRole={userRole} user={user} collapsed={collapsed} setCollapsed={setCollapsed} currentRoute={currentRoute} />
            </aside>

            {/* Mobile Sidebar Overlay */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div className="absolute inset-0 bg-black/60 " onClick={() => setMobileOpen(false)} />
                    <aside className="sidebar absolute left-0 top-0 bottom-0 w-64 flex flex-col z-10 ">
                        <Sidebar userRole={userRole} user={user} collapsed={false} setCollapsed={setCollapsed} currentRoute={currentRoute} />
                    </aside>
                </div>
            )}

            {/* Main content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <Topbar
                    title={title}
                    user={user}
                    setMobileOpen={setMobileOpen}
                    notifCount={notifCount}
                    notifs={notifs}
                    notifOpen={notifOpen}
                    setNotifOpen={setNotifOpen}
                    marquerLue={marquerLue}
                    marquerToutesLues={marquerToutesLues}
                    tempsRelatif={tempsRelatif}
                />

                <main className="flex-1 overflow-y-auto p-6 relative z-0">
                    <div className="max-w-screen-xl mx-auto ">
                        {children}
                    </div>
                </main>
            </div>

            {/* Toast Notifications */}
            <ToastNotifications toast={toast} onClose={() => setToast(null)} />
        </div>
    );
}
