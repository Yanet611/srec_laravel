import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { StatusBadge } from '@/Components/Ui';
import { ArrowDownLeft, ArrowLeft, ArrowUpRight, Banknote, Building2, CalendarDays, ChevronRight, Clock, Edit, FileText, Globe, Mail, MapPin, Phone, Plane, User } from 'lucide-react';

const STATUT_COLORS = {
    en_attente: 'yellow', approuvee: 'green', en_cours: 'orange',
    realisee: 'blue', annulee: 'red',
};
const STATUT_LABELS = {
    en_attente: 'En attente', approuvee: 'Approuvée', en_cours: 'En cours',
    realisee: 'Réalisée', annulee: 'Annulée',
};
const BENEF_LABELS = {
    etudiant: 'Étudiant', enseignant: 'Enseignant',
    chercheur: 'Chercheur', personnel_admin: 'Personnel administratif',
};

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

export default function Show({ mobilite }) {
    const { auth } = usePage().props;
    const userRole  = auth?.user?.roles?.[0]?.name ?? '';
    const isRecteur = userRole === 'recteur';
    const isEntrant = mobilite.type_mobilite === 'entrant';

    const statutColor = STATUT_COLORS[mobilite.statut] ?? 'gray';
    const statusGlow  = {
        yellow: 'from-amber-500/10', green: 'from-emerald-500/10',
        orange: 'from-orange-500/10', blue: 'from-blue-500/10', red: 'from-red-500/10',
    }[statutColor] ?? 'from-slate-500/5';

    const formatDate = (d) => d
        ? new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
        : null;

    return (
        <AppLayout title={`Mobilité ${mobilite.reference}`}>
            <Head title={`Mobilité — ${mobilite.reference}`} />

            {/* ══ HERO HEADER ═══════════════════════════════════════════════════ */}
            <div className={`relative mb-6 rounded-2xl overflow-hidden bg-gradient-to-br ${statusGlow} to-transparent border border-white/8 p-6`}>
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800/60 to-slate-900/80" />
                <div className="relative z-10">
                    <Link href={route('mobilites.index')} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors mb-4 group">
                        <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" /> Retour aux mobilités
                    </Link>

                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                            {/* Icône directionnelle */}
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                                isEntrant
                                    ? 'bg-blue-600/15 border-blue-500/20'
                                    : 'bg-purple-600/15 border-purple-500/20'
                            }`}>
                                {isEntrant
                                    ? <ArrowDownLeft size={22} className="text-blue-400" />
                                    : <ArrowUpRight  size={22} className="text-purple-400" />
                                }
                            </div>
                            <div>
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                    <span className="font-mono text-srec-400 font-bold text-sm tracking-wide">{mobilite.reference}</span>
                                    <StatusBadge
                                        color={statutColor}
                                        label={STATUT_LABELS[mobilite.statut] ?? mobilite.statut}
                                    />
                                    <span className={`badge ${isEntrant ? 'badge-blue' : 'badge-purple'}`}>
                                        {isEntrant ? '↓ Entrant' : '↑ Sortant'}
                                    </span>
                                </div>
                                <h1 className="text-xl font-bold text-slate-100 leading-tight mb-1">{mobilite.nom_beneficiaire}</h1>
                                <p className="text-sm text-slate-500">
                                    {BENEF_LABELS[mobilite.type_beneficiaire] ?? mobilite.type_beneficiaire}
                                    {mobilite.institution_accueil && ` · ${mobilite.institution_accueil}`}
                                </p>
                            </div>
                        </div>

                        {/* Actions */}
                        {!isRecteur && (
                            <Link href={route('mobilites.edit', mobilite.id)} className="btn-secondary">
                                <Edit size={14} /> Modifier
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* ══ CORPS ════════════════════════════════════════════════════════ */}
            <div className="grid lg:grid-cols-3 gap-5">
                {/* ── Colonne principale ───────────────────────────────────── */}
                <div className="lg:col-span-2 space-y-5">

                    {/* Détails du séjour */}
                    <SectionCard title="Détails du séjour" icon={Plane}>
                        <div className="divide-y divide-white/5">
                            <InfoPill icon={Building2}   label="Institution d'accueil" value={mobilite.institution_accueil} />
                            <InfoPill icon={Globe}       label="Pays de destination"   value={mobilite.pays_destination} />
                            {mobilite.ville_destination && <InfoPill icon={MapPin} label="Ville" value={mobilite.ville_destination} />}
                            <InfoPill icon={CalendarDays} label="Date de départ"       value={formatDate(mobilite.date_depart)} />
                            <InfoPill icon={CalendarDays} label="Date de retour"       value={formatDate(mobilite.date_retour)} />
                        </div>
                        {mobilite.objet_sejour && (
                            <div className="mt-4 pt-4 border-t border-white/5">
                                <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">Objet du séjour</p>
                                <p className="text-sm text-slate-300 leading-relaxed">{mobilite.objet_sejour}</p>
                            </div>
                        )}
                    </SectionCard>

                    {/* Bénéficiaire */}
                    <SectionCard title="Bénéficiaire" icon={User}>
                        <div className="divide-y divide-white/5">
                            <InfoPill icon={User}  label="Nom complet" value={mobilite.nom_beneficiaire} />
                            <InfoPill icon={User}  label="Profil"      value={BENEF_LABELS[mobilite.type_beneficiaire] ?? mobilite.type_beneficiaire} />
                            <InfoPill icon={Mail}  label="Email"       value={mobilite.email_beneficiaire} />
                            <InfoPill icon={Phone} label="Téléphone"   value={mobilite.telephone_beneficiaire} />
                        </div>
                    </SectionCard>

                    {/* Financement */}
                    {(mobilite.financement || mobilite.montant_financement) && (
                        <SectionCard title="Financement" icon={Banknote}>
                            <div className="divide-y divide-white/5">
                                <InfoPill icon={Banknote} label="Source de financement" value={mobilite.financement} />
                                <InfoPill icon={Banknote} label="Montant"
                                    value={mobilite.montant_financement
                                        ? `${Number(mobilite.montant_financement).toLocaleString('fr-FR')} GNF`
                                        : null
                                    }
                                />
                            </div>
                        </SectionCard>
                    )}

                    {/* Observations */}
                    {mobilite.observations && (
                        <SectionCard title="Observations" icon={FileText}>
                            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{mobilite.observations}</p>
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
                            <StatusBadge color={statutColor} label={STATUT_LABELS[mobilite.statut] ?? mobilite.statut} />
                        </div>
                    </div>

                    {/* Meta infos */}
                    <SectionCard title="Informations" icon={Clock}>
                        <div className="divide-y divide-white/5">
                            <InfoPill icon={Plane}       label="Type"       value={isEntrant ? '↓ Mobilité entrante' : '↑ Mobilité sortante'} />
                            <InfoPill icon={User}        label="Créée par"  value={mobilite.creee_par?.name} />
                            <InfoPill icon={CalendarDays} label="Enregistrée le" value={new Date(mobilite.created_at).toLocaleDateString('fr-FR')} />
                        </div>
                    </SectionCard>

                    {/* Convention liée */}
                    {mobilite.convention && (
                        <Link href={route('conventions.show', mobilite.convention.id)}
                            className="card-glass p-4 flex items-center gap-3 hover:border-white/20 transition-all group block border border-transparent">
                            <div className="w-9 h-9 rounded-lg bg-srec-600/20 border border-srec-500/20 flex items-center justify-center flex-shrink-0">
                                <FileText size={15} className="text-srec-400" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Convention</p>
                                <p className="text-sm font-semibold text-slate-100 truncate group-hover:text-srec-300 transition-colors mt-0.5">
                                    {mobilite.convention.reference}
                                </p>
                                <p className="text-xs text-slate-500 truncate">{mobilite.convention.intitule}</p>
                            </div>
                            <ChevronRight size={14} className="text-slate-600 group-hover:text-slate-300 transition-colors flex-shrink-0" />
                        </Link>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
