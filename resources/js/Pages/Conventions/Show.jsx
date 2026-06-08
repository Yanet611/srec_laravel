import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { StatusBadge, Timeline, Modal, ConfirmModal } from '@/Components/Ui';
import { useState, useEffect } from 'react';
import { Activity, Archive, ArrowLeft, Calendar, CheckCircle2, ChevronRight, Clock, FileText, Handshake, PenTool, Plane, Plus, RefreshCw, RotateCcw, SendHorizonal, ShieldCheck, Tag, User, X, XCircle } from 'lucide-react';

import PdfViewerModal from './Partials/PdfViewerModal';
import ActionModal from './Partials/ActionModal';

// ─── Config Statuts & Transitions ────────────────────────────────────────────
const STATUT_COLORS = {
    brouillon: 'gray', soumise_directrice: 'yellow', soumise_recteur: 'yellow',
    approuvee: 'green', rejetee: 'red', revision: 'orange',
    signee: 'green', expiree: 'slate', archive: 'slate', annulee: 'red',
};

const STATUT_LABELS = {
    brouillon: 'Brouillon', soumise_directrice: 'Chez la Directrice',
    soumise_recteur: 'Chez le Recteur', approuvee: 'Approuvée',
    rejetee: 'Rejetée', revision: 'En révision', signee: 'Signée',
    expiree: 'Expirée', archive: 'Archivée', annulee: 'Annulée',
};

const TYPE_LABELS = {
    accord_cadre: 'Accord-cadre', memorandum: 'Mémorandum',
    accord_specifique: 'Accord spécifique', protocole: 'Protocole', autre: 'Autre',
};

const TRANSITIONS = {
    brouillon:           [{ to: 'soumise_directrice', label: 'Soumettre à la Directrice', color: 'yellow', icon: SendHorizonal }],
    soumise_directrice:  [
        { to: 'soumise_recteur', label: 'Soumettre au Recteur', color: 'yellow', icon: SendHorizonal },
        { to: 'revision',        label: 'Renvoyer en révision',  color: 'orange', icon: RotateCcw },
    ],
    soumise_recteur:     [
        { to: 'approuvee', label: 'Approuver',        color: 'green',  icon: CheckCircle2 },
        { to: 'rejetee',   label: 'Rejeter',           color: 'red',    icon: XCircle },
        { to: 'revision',  label: 'Demander révision', color: 'orange', icon: RotateCcw },
    ],
    revision:  [{ to: 'soumise_directrice', label: 'Resoumettre', color: 'yellow', icon: SendHorizonal }],
    approuvee: [],
    signee:    [
        { to: 'expiree', label: 'Marquer expirée', color: 'gray',   icon: XCircle },
        { to: 'archive', label: 'Archiver',         color: 'gray',   icon: Archive },
    ],
    expiree:  [{ to: 'revision', label: 'Renouveler (Réviser)', color: 'orange', icon: RotateCcw }],
    annulee:  [{ to: 'revision', label: 'Restaurer (Réviser)',  color: 'orange', icon: RotateCcw }],
    archive:  [{ to: 'revision', label: 'Désarchiver',          color: 'orange', icon: RotateCcw }],
    rejetee:  [{ to: 'revision', label: 'Désarchiver',          color: 'orange', icon: RotateCcw }],
};

// ─── Helpers UI ───────────────────────────────────────────────────────────────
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

function SectionCard({ title, icon: Icon, topBorder, headerRight, children }) {
    return (
        <div className={`card-glass overflow-hidden ${topBorder ? `border-t-2 border-t-${topBorder}` : ''}`}>
            <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {Icon && <Icon size={14} className="text-slate-500" />}
                    <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
                </div>
                {headerRight}
            </div>
            <div className="p-5">{children}</div>
        </div>
    );
}

function EmptyState({ icon: Icon, message }) {
    return (
        <div className="flex flex-col items-center justify-center py-8 gap-3">
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10/5 border border-white/10 flex items-center justify-center">
                <Icon size={18} className="text-slate-600" />
            </div>
            <p className="text-sm text-slate-500">{message}</p>
        </div>
    );
}

// ─── Page principale ─────────────────────────────────────────────────────────
export default function Show({ convention, historique }) {
    const { auth } = usePage().props;
    const userRole = auth?.user?.roles?.[0]?.name ?? '';
    const [modal,         setModal]         = useState(null);
    const [confirmAction, setConfirmAction] = useState(null);
    const [pdfViewOpen,   setPdfViewOpen]   = useState(false);
    const { post: postSigner, processing: signing } = useForm();

    const handleSigner = () => setConfirmAction({
        title: 'Signature Électronique',
        message: "Vous êtes sur le point d'apposer votre signature électronique officielle sur cette convention. Cette action est irréversible. Confirmer ?",
        onConfirm: () => postSigner(route('conventions.signer', convention.id))
    });

    const currentTransitions = TRANSITIONS[convention.statut] ?? [];
    const canTransition = (t) => {
        if (userRole === 'admin') return true;
        if (['soumise_directrice', 'revision'].includes(t.to)) return ['directrice', 'admin'].includes(userRole);
        if (t.to === 'soumise_recteur') return ['directrice', 'admin'].includes(userRole);
        if (['approuvee', 'rejetee'].includes(t.to)) return ['recteur', 'admin'].includes(userRole);
        return ['directrice', 'admin'].includes(userRole);
    };

    const formatDate = (d) => d ? new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : null;
    const statutColor = STATUT_COLORS[convention.statut] ?? 'gray';
    const statusGlow = {
        yellow: 'from-amber-500/10', orange: 'from-orange-500/10', green: 'from-emerald-500/10',
        red: 'from-red-500/10', gray: 'from-slate-500/10', slate: 'from-slate-500/5',
    }[statutColor] ?? 'from-slate-500/5';

    return (
        <AppLayout title={`Convention ${convention.reference}`}>
            <Head title={`Convention — ${convention.reference}`} />

            {/* ══ HERO HEADER ═══════════════════════════════════════════════════ */}
            <div className={`relative mb-6 rounded-2xl overflow-hidden bg-gradient-to-br ${statusGlow} to-transparent border border-white/8 p-6`}>
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800/60 to-slate-900/80" />
                <div className="relative z-10">
                    <Link href={route('conventions.index')} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors mb-4 group">
                        <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" /> Retour aux conventions
                    </Link>

                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-srec-600/20 border border-srec-500/20 flex items-center justify-center flex-shrink-0 shadow-glow-blue">
                                <FileText size={20} className="text-srec-400" />
                            </div>
                            <div>
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                    <span className="font-mono text-srec-400 font-bold text-sm tracking-wide">{convention.reference}</span>
                                    <StatusBadge color={statutColor} label={STATUT_LABELS[convention.statut] ?? convention.statut_label ?? convention.statut} />
                                    {convention.archive && <span className="badge badge-gray flex items-center gap-1"><Archive size={11} /> Archivée</span>}
                                    {convention.signature_token && <span className="badge badge-green flex items-center gap-1"><ShieldCheck size={11} /> Signée électroniquement</span>}
                                </div>
                                <h1 className="text-xl font-bold text-slate-100 leading-tight mb-1">{convention.intitule}</h1>
                                {convention.partenaire && (
                                    <Link href={route('partenaires.show', convention.partenaire.id)} className="text-sm flex items-center gap-1.5 text-srec-400 hover:text-srec-300 transition-colors mt-1">
                                        <Handshake size={13} /> {convention.partenaire.nom}
                                    </Link>
                                )}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-2">
                            {currentTransitions.filter(canTransition).map(t => {
                                const Icon = t.icon;
                                const cls = t.color === 'green' ? 'btn-success' : t.color === 'red' ? 'btn-danger' : t.color === 'orange' ? 'btn-warning' : t.color === 'gray' ? 'btn-ghost' : 'btn-primary';
                                return (
                                    <button key={t.to} onClick={() => setModal(t)} className={cls}>
                                        <Icon size={14} /> {t.label}
                                    </button>
                                );
                            })}

                            {/* Bouton Signature Numérique */}
                            {convention.statut === 'approuvee' && !convention.signature_token && ['recteur', 'admin'].includes(userRole) && (
                                <button onClick={handleSigner} disabled={signing}
                                    className="btn-success flex items-center gap-2 animate-pulse shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                                    <PenTool size={14} />
                                    {signing ? 'Signature en cours...' : '✍️ Apposer ma signature électronique'}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* ══ CORPS — Layout 3 colonnes ════════════════════════════════════ */}
            <div className="grid lg:grid-cols-3 gap-5">

                {/* ── Colonne principale (2/3) ─────────────────────────────── */}
                <div className="lg:col-span-2 space-y-5">

                    {/* Infos convention */}
                    <SectionCard title="Détails de la convention" icon={Tag} topBorder="srec-500">
                        <div className="divide-y divide-white/5">
                            <InfoPill icon={Tag}      label="Type"           value={TYPE_LABELS[convention.type] ?? convention.type} />
                            <InfoPill icon={RefreshCw} label="Reconductible" value={convention.reconductible ? '✅ Oui' : '❌ Non'} />
                            <InfoPill icon={Calendar} label="Date de début"  value={formatDate(convention.date_debut)} />
                            <InfoPill icon={Calendar} label="Date de fin"    value={formatDate(convention.date_fin)} />
                            <InfoPill icon={Calendar} label="Date de signature officielle" value={formatDate(convention.date_signature)} />
                            <InfoPill icon={User}     label="Créée par"      value={convention.creee_par?.name} />
                            <InfoPill icon={User}     label="Soumise par"    value={convention.soumise_par?.name} />
                            <InfoPill icon={User}     label="Décidée par"    value={convention.decidee_par?.name} />
                        </div>
                        {convention.description && (
                            <div className="mt-4 pt-4 border-t border-white/5">
                                <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">Description</p>
                                <p className="text-sm text-slate-300 leading-relaxed">{convention.description}</p>
                            </div>
                        )}
                        {convention.motif_rejet && (
                            <div className="mt-4 p-4 bg-red-950/30 border border-red-800/30 rounded-xl">
                                <span className="text-xs font-semibold text-red-400 block mb-1">⚠️ Motif du rejet</span>
                                <p className="text-sm text-slate-300">{convention.motif_rejet}</p>
                            </div>
                        )}
                    </SectionCard>

                    {/* Document PDF */}
                    {convention.document_pdf && (
                        <SectionCard title="Document de convention" icon={FileText}>
                            <button type="button" onClick={() => setPdfViewOpen(true)}
                                className="w-full flex items-center gap-4 p-4 bg-white/5 border border-white/10/5 border border-white/10 hover:bg-white/5 border border-white/10/8 rounded-xl transition-colors group border border-white/5 hover:border-white/[0.08]">
                                <div className="w-12 h-12 bg-red-600/15 border border-red-500/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-red-600/25 transition-colors">
                                    <FileText size={20} className="text-red-400" />
                                </div>
                                <div className="text-left flex-1">
                                    <p className="text-sm font-medium text-slate-200">Texte de la convention (PDF)</p>
                                    <p className="text-xs text-slate-500">Cliquez pour ouvrir le lecteur PDF intégré</p>
                                </div>
                                <ChevronRight size={16} className="text-slate-600 group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all" />
                            </button>
                        </SectionCard>
                    )}

                    {/* Activités */}
                    <SectionCard
                        title={`Activités (${convention.activites?.length ?? 0})`}
                        icon={Activity}
                        headerRight={
                            ['approuvee', 'signee'].includes(convention.statut) && userRole !== 'recteur' ? (
                                <Link href={route('activites.create', { convention_id: convention.id })} className="btn-secondary text-xs py-1.5 px-3">
                                    <Plus size={12} /> Nouvelle activité
                                </Link>
                            ) : null
                        }
                    >
                        {!convention.activites?.length ? (
                            <EmptyState icon={Activity} message="Aucune activité enregistrée." />
                        ) : (
                            <div className="space-y-2">
                                {convention.activites.map(a => (
                                    <Link key={a.id} href={route('activites.show', a.id)}
                                        className="flex items-center gap-3 p-3 bg-white/5 border border-white/10/5 border border-white/10 rounded-xl hover:bg-surface-900 transition-colors group border border-transparent hover:border-white/8">
                                        <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                                            <Activity size={14} className="text-purple-400" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-slate-200 group-hover:text-slate-100 truncate">{a.titre}</p>
                                            <p className="text-xs text-slate-500">{a.type} · {new Date(a.date_debut).toLocaleDateString('fr-FR')}</p>
                                        </div>
                                        <span className={`badge ${a.statut === 'realisee' ? 'badge-green' : a.statut === 'planifiee' ? 'badge-blue' : 'badge-gray'}`}>
                                            {a.statut}
                                        </span>
                                        <ChevronRight size={14} className="text-slate-600 group-hover:text-slate-300 transition-colors" />
                                    </Link>
                                ))}
                            </div>
                        )}
                    </SectionCard>

                    {/* Mobilités */}
                    <SectionCard
                        title={`Mobilités (${convention.mobilites?.length ?? 0})`}
                        icon={Plane}
                        headerRight={
                            ['approuvee', 'signee'].includes(convention.statut) && userRole !== 'recteur' ? (
                                <Link href={route('mobilites.create', { convention_id: convention.id })} className="btn-secondary text-xs py-1.5 px-3">
                                    <Plus size={12} /> Nouvelle mobilité
                                </Link>
                            ) : null
                        }
                    >
                        {!convention.mobilites?.length ? (
                            <EmptyState icon={Plane} message="Aucune mobilité enregistrée." />
                        ) : (
                            <div className="space-y-2">
                                {convention.mobilites.map(m => (
                                    <Link key={m.id} href={route('mobilites.show', m.id)}
                                        className="flex items-center gap-3 p-3 bg-white/5 border border-white/10/5 border border-white/10 rounded-xl hover:bg-surface-900 transition-colors group border border-transparent hover:border-white/8">
                                        <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                                            <Plane size={14} className="text-blue-400" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-slate-200 group-hover:text-slate-100 truncate">{m.nom_beneficiaire}</p>
                                            <p className="text-xs text-slate-500 capitalize">{m.type_mobilite} · {m.pays_destination}</p>
                                        </div>
                                        <span className="font-mono text-xs text-srec-400">{m.reference}</span>
                                        <ChevronRight size={14} className="text-slate-600 group-hover:text-slate-300 transition-colors" />
                                    </Link>
                                ))}
                            </div>
                        )}
                    </SectionCard>

                    {/* Historique */}
                    <SectionCard title="Historique des actions" icon={Clock}>
                        <div className="pt-2">
                            <Timeline items={historique} />
                        </div>
                    </SectionCard>
                </div>

                {/* ── Sidebar (1/3) ─────────────────────────────────────────── */}
                <div className="space-y-5 lg:sticky lg:top-5 self-start">

                    {/* Tampon Signature Électronique */}
                    {convention.signature_token && (
                        <div className="card-glass p-5 border border-emerald-500/40 bg-emerald-950/20 relative overflow-hidden group shadow-[0_0_30px_rgba(16,185,129,0.12)]">
                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500/8 to-transparent" />
                            <div className="relative z-10 flex items-center gap-2 mb-4">
                                <ShieldCheck size={16} className="text-emerald-400" />
                                <h3 className="text-sm font-bold text-emerald-300">Signature électronique</h3>
                            </div>
                            <div className="relative z-10 flex justify-center mb-5">
                                <div className="relative w-36 h-36 group-hover:scale-105 transition-transform duration-500">
                                    <div className="absolute inset-0 rounded-full border-4 border-emerald-500/60 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                                        <div className="absolute inset-2 rounded-full border-2 border-emerald-500/30 border-dashed animate-[spin_20s_linear_infinite]" />
                                        <div className="text-center z-10 px-3 bg-emerald-950/40 rounded-full  py-2">
                                            <CheckCircle2 size={22} className="text-emerald-400 mx-auto mb-1 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                                            <p className="text-[9px] font-black text-emerald-300 uppercase tracking-widest leading-tight">CERTIFIÉ</p>
                                            <p className="text-[7px] font-semibold text-emerald-500 leading-tight">SREC — UGANC</p>
                                        </div>
                                    </div>
                                    {[...Array(8)].map((_, i) => (
                                        <div key={i}
                                            className="absolute w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                                            style={{
                                                top:  `${50 - 46 * Math.cos((i * 45 * Math.PI) / 180)}%`,
                                                left: `${50 + 46 * Math.sin((i * 45 * Math.PI) / 180)}%`,
                                                transform: 'translate(-50%,-50%)'
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="relative z-10 bg-black/20 p-3 rounded-xl border border-white/5 space-y-2 text-xs">
                                <div className="flex justify-between items-center">
                                    <span className="text-emerald-500 font-semibold">Signé le</span>
                                    <span className="text-emerald-300 font-bold">
                                        {convention.date_signature_electronique
                                            ? new Date(convention.date_signature_electronique).toLocaleString('fr-FR')
                                            : '—'}
                                    </span>
                                </div>
                                <div>
                                    <span className="text-emerald-500 font-semibold block mb-1">Token</span>
                                    <span className="font-mono text-[10px] text-emerald-400 break-all bg-emerald-950/50 p-2 rounded-lg border border-emerald-500/20 block">
                                        {convention.signature_token?.substring(0, 32)}...
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Statut */}
                    <div className={`card-glass p-5 relative overflow-hidden border-t-2 border-t-srec-500`}>
                        <div className={`absolute inset-0 bg-gradient-to-b ${statusGlow} to-transparent opacity-40 pointer-events-none`} />
                        <div className="relative z-10">
                            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Statut actuel</h3>
                            <StatusBadge color={statutColor} label={STATUT_LABELS[convention.statut] ?? convention.statut_label} />
                            {convention.archive && (
                                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-3">
                                    <Archive size={11} /> Archivée
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* ══ MODALS ════════════════════════════════════════════════════════ */}
            <ActionModal open={!!modal} onClose={() => setModal(null)} transition={modal} conventionId={convention.id} />
            <ConfirmModal
                open={!!confirmAction} onClose={() => setConfirmAction(null)}
                title={confirmAction?.title} message={confirmAction?.message}
                onConfirm={confirmAction?.onConfirm}
            />
            <PdfViewerModal
                open={pdfViewOpen} onClose={() => setPdfViewOpen(false)}
                fileUrl={convention.document_pdf ? `/storage/${convention.document_pdf}` : null}
            />
        </AppLayout>
    );
}
