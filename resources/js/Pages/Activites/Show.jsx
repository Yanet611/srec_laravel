import AppLayout from '@/Layouts/AppLayout';
import { Head, Link } from '@inertiajs/react';
import { StatusBadge } from '@/Components/Ui';
import { ArrowLeft, ArrowLeftRight, BookOpen, Building2, CalendarDays, ChevronRight, Clock, Edit, FileText, FlaskConical, GraduationCap, LayoutGrid, MapPin, Mic2, User, Users } from 'lucide-react';

const TYPE_META = {
    formation:  { icon: GraduationCap,  color: 'text-blue-400',    bg: 'bg-blue-600/15',    border: 'border-blue-500/20',    label: 'Formation' },
    recherche:  { icon: FlaskConical,   color: 'text-purple-400',  bg: 'bg-purple-600/15',  border: 'border-purple-500/20',  label: 'Recherche' },
    echange:    { icon: ArrowLeftRight, color: 'text-emerald-400', bg: 'bg-emerald-600/15', border: 'border-emerald-500/20', label: 'Échange' },
    conference: { icon: Mic2,           color: 'text-amber-400',   bg: 'bg-amber-600/15',   border: 'border-amber-500/20',   label: 'Conférence' },
    stage:      { icon: BookOpen,       color: 'text-orange-400',  bg: 'bg-orange-600/15',  border: 'border-orange-500/20',  label: 'Stage' },
    autre:      { icon: LayoutGrid,     color: 'text-slate-500',   bg: 'bg-slate-600/15',   border: 'border-slate-500/20',   label: 'Autre' },
};

const STATUT_COLORS = { planifiee: 'blue', en_cours: 'orange', realisee: 'green', annulee: 'red' };
const STATUT_LABELS = { planifiee: 'Planifiée', en_cours: 'En cours', realisee: 'Réalisée', annulee: 'Annulée' };
const STATUT_GLOW  = { planifiee: 'from-blue-500/10', en_cours: 'from-orange-500/10', realisee: 'from-emerald-500/10', annulee: 'from-red-500/10' };

function InfoPill({ icon: Icon, label, value }) {
    if (!value) return null;
    return (
        <div className="flex items-start gap-3 py-3 border-b border-white/5 last:border-0">
            <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10/5 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon size={13} className="text-slate-500" />
            </div>
            <div className="min-w-0">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">{label}</p>
                <p className="text-sm text-slate-200 mt-0.5 break-words">{value}</p>
            </div>
        </div>
    );
}

function SectionCard({ title, icon: Icon, children }) {
    return (
        <div className="card-glass overflow-hidden">
            <div className="px-5 py-4 border-b border-white/5 flex items-center gap-2">
                {Icon && <Icon size={14} className="text-slate-500" />}
                <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
            </div>
            <div className="p-5">{children}</div>
        </div>
    );
}

export default function Show({ activite }) {
    const meta     = TYPE_META[activite.type] ?? TYPE_META['autre'];
    const TypeIcon = meta.icon;
    const statutColor = STATUT_COLORS[activite.statut] ?? 'gray';
    const statusGlow  = STATUT_GLOW[activite.statut] ?? 'from-slate-500/5';

    const formatDate = (d) => d
        ? new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
        : null;

    return (
        <AppLayout title={activite.titre}>
            <Head title={`Activité — ${activite.titre}`} />

            {/* ══ HERO HEADER ═══════════════════════════════════════════════════ */}
            <div className={`relative mb-6 rounded-2xl overflow-hidden bg-gradient-to-br ${statusGlow} to-transparent border border-white/8 p-6`}>
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800/60 to-slate-900/80" />
                <div className="relative z-10">
                    <Link href={route('activites.index')} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors mb-4 group">
                        <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" /> Retour aux activités
                    </Link>

                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                            {/* Icône type activité */}
                            <div className={`w-12 h-12 rounded-xl ${meta.bg} border ${meta.border} flex items-center justify-center flex-shrink-0`}>
                                <TypeIcon size={22} className={meta.color} />
                            </div>
                            <div>
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                    <span className={`badge text-[10px] ${meta.color} bg-white/5 border border-white/10/5 border border-white/10 border border-white/[0.08]`}>
                                        {meta.label}
                                    </span>
                                    <StatusBadge
                                        color={statutColor}
                                        label={STATUT_LABELS[activite.statut] ?? activite.statut}
                                    />
                                </div>
                                <h1 className="text-xl font-bold text-slate-100 leading-tight mb-1">{activite.titre}</h1>
                                {activite.convention && (
                                    <p className="text-sm text-slate-500">
                                        Convention <span className="text-srec-400 font-mono">{activite.convention.reference}</span>
                                        {activite.convention.partenaire && ` · ${activite.convention.partenaire.nom}`}
                                    </p>
                                )}
                            </div>
                        </div>

                        <Link href={route('activites.edit', activite.id)} className="btn-secondary">
                            <Edit size={14} /> Modifier
                        </Link>
                    </div>
                </div>
            </div>

            {/* ══ CORPS ════════════════════════════════════════════════════════ */}
            <div className="grid lg:grid-cols-3 gap-5">
                {/* ── Colonne principale ───────────────────────────────────── */}
                <div className="lg:col-span-2 space-y-5">
                    <SectionCard title="Détails de l'activité" icon={LayoutGrid}>
                        <div className="divide-y divide-white/5">
                            {activite.convention && (
                                <InfoPill icon={FileText}    label="Convention"     value={`${activite.convention.reference} — ${activite.convention.intitule}`} />
                            )}
                            {activite.convention?.partenaire && (
                                <InfoPill icon={Building2}   label="Partenaire"     value={activite.convention.partenaire.nom} />
                            )}
                            <InfoPill icon={CalendarDays}    label="Date de début"  value={formatDate(activite.date_debut)} />
                            <InfoPill icon={CalendarDays}    label="Date de fin"    value={formatDate(activite.date_fin)} />
                            <InfoPill icon={MapPin}          label="Lieu"           value={activite.lieu} />
                            <InfoPill icon={Users}           label="Participants prévus" value={activite.participants_prevus?.toString()} />
                            <InfoPill icon={Users}           label="Participants réels"  value={activite.participants_reels?.toString()} />
                        </div>
                    </SectionCard>

                    {activite.description && (
                        <SectionCard title="Description" icon={FileText}>
                            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{activite.description}</p>
                        </SectionCard>
                    )}

                    {activite.observations && (
                        <SectionCard title="Observations" icon={FileText}>
                            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{activite.observations}</p>
                        </SectionCard>
                    )}
                </div>

                {/* ── Sidebar ──────────────────────────────────────────────── */}
                <div className="space-y-5 lg:sticky lg:top-5 self-start">
                    {/* Statut */}
                    <div className={`card-glass p-5 relative overflow-hidden border-t-2 border-t-srec-500`}>
                        <div className={`absolute inset-0 bg-gradient-to-b ${statusGlow} to-transparent opacity-40 pointer-events-none`} />
                        <div className="relative z-10">
                            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Statut</h3>
                            <StatusBadge color={statutColor} label={STATUT_LABELS[activite.statut] ?? activite.statut} />
                        </div>
                    </div>

                    {/* Meta */}
                    <SectionCard title="Informations" icon={Clock}>
                        <div className="divide-y divide-white/5">
                            <InfoPill icon={User}        label="Créée par"      value={activite.creee_par?.name} />
                            <InfoPill icon={CalendarDays} label="Enregistrée le" value={new Date(activite.created_at).toLocaleDateString('fr-FR')} />
                            {activite.lieu && <InfoPill icon={MapPin} label="Lieu" value={activite.lieu} />}
                            {activite.participants_prevus && (
                                <InfoPill icon={Users} label="Participants prévus" value={activite.participants_prevus.toString()} />
                            )}
                        </div>
                    </SectionCard>

                    {/* Convention liée */}
                    {activite.convention && (
                        <Link href={route('conventions.show', activite.convention.id)}
                            className="card-glass p-4 flex items-center gap-3 hover:border-white/20 transition-all group block border border-transparent">
                            <div className="w-9 h-9 rounded-lg bg-srec-600/20 border border-srec-500/20 flex items-center justify-center flex-shrink-0">
                                <FileText size={15} className="text-srec-400" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Convention</p>
                                <p className="text-sm font-semibold text-slate-100 truncate group-hover:text-srec-300 transition-colors mt-0.5">
                                    {activite.convention.reference}
                                </p>
                                <p className="text-xs text-slate-500 truncate">{activite.convention.intitule}</p>
                            </div>
                            <ChevronRight size={14} className="text-slate-600 group-hover:text-slate-300 transition-colors flex-shrink-0" />
                        </Link>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
