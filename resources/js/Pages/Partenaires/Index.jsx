import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { StatusBadge, EmptyState, Pagination } from '@/Components/Ui';
import { useState } from 'react';
import { ArrowRight, Briefcase, Building, Building2, ClipboardList, Filter, Globe, GraduationCap, Handshake, HeartHandshake, Landmark, MapPin, Plus, Search, X } from 'lucide-react';

const NATURE_BADGE = { national: 'badge-green', international: 'badge-blue' };

const TYPE_ICONS = {
    universite:               <GraduationCap size={20} className="text-blue-400" />,
    ong:                      <HeartHandshake     size={20} className="text-rose-400" />,
    ambassade:                <Landmark          size={20} className="text-amber-400" />,
    organisation_internationale: <Globe      size={20} className="text-emerald-400" />,
    entreprise:               <Briefcase     size={20} className="text-purple-400" />,
    autre:                    <ClipboardList size={20} className="text-slate-500" />,
};

export default function Index({ partenaires, filtres }) {
    const { auth } = usePage().props;
    const userRole = auth?.user?.roles?.[0]?.name ?? '';
    const canCreate = ['admin', 'directrice'].includes(userRole);
    const [search, setSearch] = useState(filtres.search ?? '');
    const [nature, setNature] = useState(filtres.nature ?? '');

    const applyFilters = (params = {}) => {
        router.get(
            route('partenaires.index'),
            { search: params.search ?? search, nature: params.nature ?? nature },
            { preserveState: true, replace: true }
        );
    };

    return (
        <AppLayout title="Partenaires">
            <Head title="Partenaires" />

            {/* ── En-tête ─────────────────────────────────────────────── */}
            <div className="page-header">
                <div>
                    <h2 className="page-title flex items-center gap-3">
                        <span className="icon-box-blue">
                            <Handshake size={18} className="text-blue-400" />
                        </span>
                        Partenaires institutionnels
                    </h2>
                    <p className="page-subtitle pl-12">
                        {partenaires.total} partenaire{partenaires.total > 1 ? 's' : ''} enregistré{partenaires.total > 1 ? 's' : ''}
                    </p>
                </div>
                {canCreate && (
                    <Link href={route('partenaires.create')} className="btn-primary">
                        <Plus size={15} /> Nouveau partenaire
                    </Link>
                )}
            </div>

            {/* ── Filtres ─────────────────────────────────────────────── */}
            <div className="card-glass p-4 mb-6 flex flex-wrap gap-3 items-end">
                <div className="flex-1 min-w-48 relative">
                    <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Rechercher (nom, sigle, pays...)"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && applyFilters()}
                        className="input pl-9"
                    />
                </div>
                <select
                    value={nature}
                    onChange={e => { setNature(e.target.value); applyFilters({ nature: e.target.value }); }}
                    className="input w-auto"
                >
                    <option value="">Toutes natures</option>
                    <option value="national">National</option>
                    <option value="international">International</option>
                </select>
                <button onClick={() => applyFilters()} className="btn-primary">
                    <Filter size={14} /> Filtrer
                </button>
                {(search || nature) && (
                    <button
                        onClick={() => { setSearch(''); setNature(''); router.get(route('partenaires.index')); }}
                        className="btn-ghost"
                    >
                        <X size={14} /> Reset
                    </button>
                )}
            </div>

            {/* ── Cartes ─────────────────────────────────────────────── */}
            {partenaires.data.length === 0 ? (
                <div className="card-glass p-8">
                    <EmptyState
                        icon={Handshake}
                        title="Aucun partenaire"
                        description="Aucun partenaire ne correspond à vos critères."
                        action={canCreate && (
                            <Link href={route('partenaires.create')} className="btn-primary">
                                <Plus size={14} /> Ajouter
                            </Link>
                        )}
                    />
                </div>
            ) : (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {partenaires.data.map(p => (
                        <Link
                            key={p.id}
                            href={route('partenaires.show', p.id)}
                            className="card-glass p-5 group block"
                        >
                            {/* Avatar + infos */}
                            <div className="flex items-start gap-4">
                                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10/5 border border-white/10 border border-white/[0.08] flex items-center justify-center flex-shrink-0 overflow-hidden">
                                    {p.logo_url ? (
                                        <img src={p.logo_url} alt={p.nom} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="font-bold text-base text-slate-500">
                                            {(p.sigle ?? p.nom).substring(0, 2).toUpperCase()}
                                        </span>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-slate-100 text-sm truncate group-hover:text-srec-300 transition-colors">
                                        {p.nom}
                                    </h3>
                                    {p.sigle && <span className="text-xs text-slate-600">{p.sigle}</span>}
                                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                                        <span className={`badge ${NATURE_BADGE[p.nature] ?? 'badge-gray'}`}>{p.nature}</span>
                                        <span className="chip"><Globe size={10} /> {p.pays}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="divider" />

                            {/* Footer carte */}
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                                    <Building size={13} className="text-slate-500" />
                                    {p.conventions_count ?? 0} convention{(p.conventions_count ?? 0) > 1 ? 's' : ''}
                                </span>
                                <div className="flex items-center gap-2">
                                    <StatusBadge
                                        color={p.statut === 'actif' ? 'green' : p.statut === 'suspendu' ? 'yellow' : 'gray'}
                                        label={p.statut}
                                    />
                                    <ArrowRight
                                        size={14}
                                        className="text-slate-600 group-hover:text-srec-400 group-hover:translate-x-0.5 transition-all"
                                    />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            <div className="mt-6"><Pagination links={partenaires.links} /></div>
        </AppLayout>
    );
}
