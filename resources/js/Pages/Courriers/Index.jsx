import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { StatusBadge, EmptyState, Pagination } from '@/Components/Ui';
import { useState } from 'react';
import { ArrowRight, Calendar, Download, Filter, Mail, Plus, Search, X } from 'lucide-react';

const STATUTS = [
    { value: '', label: 'Tous les statuts' },
    { value: 'soumis_directrice',  label: 'Chez la Directrice' },
    { value: 'examine_directrice', label: 'En cours de traitement' },
    { value: 'rdv_planifie',       label: 'RDV planifié' },
    { value: 'entretien_realise',  label: 'Entretien réalisé' },
    { value: 'soumis_recteur',     label: 'Chez le Recteur' },
    { value: 'analyse_recteur',    label: 'En cours d\'analyse' },
    { value: 'valide',             label: 'Validé' },
    { value: 'rejete',             label: 'Rejeté' },
    { value: 'archive',            label: 'Archivé' },
];

const TYPES_LABELS = {
    demande_partenariat: 'Partenariat',
    demande_convention:  'Convention',
    invitation:          'Invitation',
    rendez_vous:         'Rendez-vous',
    information:         'Information',
    autre:               'Autre',
};

const COLORS = {
    soumis: 'blue', recu: 'blue', pris_en_charge: 'orange',
    rdv_planifie: 'orange', entretien_realise: 'purple',
    soumis_directrice: 'yellow', examine_directrice: 'orange',
    soumis_recteur: 'yellow', analyse_recteur: 'purple',
    valide: 'green', rejete: 'red', archive: 'gray',
};

export default function Index({ courriers, filtres }) {
    const { auth } = usePage().props;
    const userRole = auth?.user?.roles?.[0]?.name ?? '';
    const canCreate = userRole === 'secretariat';

    const [search, setSearch] = useState(filtres.search ?? '');
    const [statut, setStatut] = useState(filtres.statut ?? '');
    const [type,   setType]   = useState(filtres.type   ?? '');

    const applyFilters = (params = {}) => {
        router.get(route('courriers.index'), {
            search: params.search ?? search,
            statut: params.statut ?? statut,
            type:   params.type   ?? type,
        }, { preserveState: true, replace: true });
    };

    const resetFilters = () => {
        setSearch(''); setStatut(''); setType('');
        router.get(route('courriers.index'));
    };

    const hasFilters = search || statut || type;

    return (
        <AppLayout title="Courriers">
            <Head title="Courriers" />

            {/* ── En-tête ────────────────────────────────────────────── */}
            <div className="page-header">
                <div>
                    <h2 className="page-title flex items-center gap-3">
                        <span className="icon-box-blue">
                            <Mail size={18} className="text-blue-400" />
                        </span>
                        Courriers
                    </h2>
                    <p className="page-subtitle pl-12">
                        {courriers.total} courrier{courriers.total > 1 ? 's' : ''} trouvé{courriers.total > 1 ? 's' : ''}
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <a
                        href={route('courriers.export.csv', { statut, type, search })}
                        className="btn-secondary"
                        title="Télécharger la liste filtrée en CSV"
                    >
                        <Download size={15} /> Export CSV
                    </a>
                    {canCreate && (
                        <Link href={route('courriers.create')} className="btn-primary">
                            <Plus size={15} /> Nouveau courrier
                        </Link>
                    )}
                </div>
            </div>

            {/* ── Filtres ─────────────────────────────────────────────── */}
            <div className="card-glass p-4 mb-6 flex flex-wrap gap-3 items-end">
                <div className="flex-1 min-w-48 relative">
                    <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Rechercher (numéro, objet, expéditeur...)"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && applyFilters()}
                        className="input pl-9"
                    />
                </div>
                <select value={statut} onChange={e => { setStatut(e.target.value); applyFilters({ statut: e.target.value }); }} className="input w-auto min-w-44">
                    {STATUTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
                <select value={type} onChange={e => { setType(e.target.value); applyFilters({ type: e.target.value }); }} className="input w-auto min-w-40">
                    <option value="">Tous (type)</option>
                    {Object.entries(TYPES_LABELS).map(([val, lbl]) => (
                        <option key={val} value={val}>{lbl}</option>
                    ))}
                </select>
                <button onClick={() => applyFilters()} className="btn-primary">
                    <Filter size={14} /> Filtrer
                </button>
                {hasFilters && (
                    <button onClick={resetFilters} className="btn-ghost">
                        <X size={14} /> Réinitialiser
                    </button>
                )}
            </div>

            {/* ── Table ───────────────────────────────────────────────── */}
            <div className="card-glass overflow-hidden">
                {courriers.data.length === 0 ? (
                    <div className="p-8">
                        <EmptyState
                            icon={Mail}
                            title="Aucun courrier trouvé"
                            description="Aucun courrier ne correspond à vos filtres."
                            action={canCreate ? (
                                <Link href={route('courriers.create')} className="btn-primary">
                                    <Plus size={14} /> Créer un courrier
                                </Link>
                            ) : null}
                        />
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="table-srec">
                            <thead>
                                <tr>
                                    <th>Numéro</th>
                                    <th>Objet</th>
                                    <th>Date</th>
                                    <th>Expéditeur</th>
                                    <th>Statut</th>
                                    <th>Soumis par</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {courriers.data.map(c => (
                                    <tr key={c.id}>
                                        <td>
                                            <span className="font-mono text-xs text-srec-300 font-semibold">{c.numero}</span>
                                        </td>
                                        <td className="max-w-xs">
                                            <p className="truncate font-medium text-slate-200">{c.objet}</p>
                                            <span className={`text-[10px] font-medium mt-0.5 inline-flex items-center gap-1 ${
                                                c.type === 'rendez_vous'         ? 'text-orange-400' :
                                                c.type === 'demande_partenariat' ? 'text-srec-400' :
                                                c.type === 'demande_convention'  ? 'text-blue-400' : 'text-slate-500'
                                            }`}>
                                                {c.type === 'rendez_vous' && <Calendar size={10} />}
                                                {TYPES_LABELS[c.type] ?? c.type}
                                            </span>
                                        </td>
                                        <td className="text-xs text-slate-500 whitespace-nowrap">
                                            {new Date(c.date_courrier).toLocaleDateString('fr-FR')}
                                        </td>
                                        <td className="text-slate-500 text-xs max-w-[160px] truncate">{c.expediteur}</td>
                                        <td>
                                            <StatusBadge color={c.statut_color ?? COLORS[c.statut] ?? 'gray'} label={c.statut_label ?? c.statut} />
                                        </td>
                                        <td className="text-xs text-slate-500">{c.soumis_par_user?.name ?? '—'}</td>
                                        <td>
                                            <Link href={route('courriers.show', c.id)} className="btn-ghost text-xs py-1 px-2 flex items-center gap-1">
                                                Voir <ArrowRight size={12} />
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <div className="px-4 pb-4">
                    <Pagination links={courriers.links} />
                </div>
            </div>
        </AppLayout>
    );
}
