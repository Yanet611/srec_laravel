import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { StatusBadge, Timeline, ConfirmModal, SectionCard } from '@/Components/Ui';
import { useState } from 'react';
import { Archive, ArrowLeft, Calendar, CheckCircle, ChevronRight, Clock, Edit2, FileText, Hash, Mail, Send, Tag, User, UserCheck, XCircle } from 'lucide-react';

import TransitionModal    from './Partials/TransitionModal';
import RapportViewModal   from './Partials/RapportViewModal';
import CreateRdvModal     from './Partials/CreateRdvModal';
import CreateRapportModal from './Partials/CreateRapportModal';
import DocumentViewModal  from './Partials/DocumentViewModal';

// ─── Machine à états ──────────────────────────────────────────────────────────
const getTransitions = (courrier, dernier_rdv) => {
    const isPartenariat = courrier.type === 'demande_partenariat';
    const isRdvRealise  = dernier_rdv?.statut === 'realise';
    const rdvTransitions = isRdvRealise
        ? [{ to: 'entretien_realise', label: 'Soumettre le rapport du RDV', color: 'purple', icon: FileText,    roles: ['directrice'], action: 'rapport' }]
        : [{ to: 'rdv_planifie',      label: 'Marquer le RDV comme réalisé', color: 'primary', icon: CheckCircle, roles: ['directrice'], action: 'marquer_rdv_realise' }];

    if (isPartenariat) return {
        soumis_directrice:  [{ to: 'examine_directrice', label: 'Prendre en charge', color: 'orange', icon: UserCheck, roles: ['directrice'] }],
        examine_directrice: [{ to: 'rdv_planifie', label: 'Planifier un Rendez-vous', color: 'primary', icon: Calendar, roles: ['directrice'], action: 'rdv' }],
        rdv_planifie:       rdvTransitions,
        entretien_realise:  [{ to: 'soumis_recteur', label: 'Soumettre au Recteur', color: 'warning', icon: Send, roles: ['directrice'] }],
        soumis_recteur:     [],
    };
    if (courrier.type === 'demande_convention') return {
        soumis_directrice:  [{ to: 'examine_directrice', label: 'Prendre en charge', color: 'orange', icon: UserCheck, roles: ['directrice'] }],
        examine_directrice: [],
        soumis_recteur:     [],
    };
    if (courrier.type === 'rendez_vous') return {
        soumis_directrice:  [{ to: 'examine_directrice', label: 'Prendre en charge', color: 'orange', icon: UserCheck, roles: ['directrice'] }],
        examine_directrice: [{ to: 'rdv_planifie', label: 'Planifier le Rendez-vous', color: 'primary', icon: Calendar, roles: ['directrice'], action: 'rdv' }],
        rdv_planifie:       rdvTransitions,
        entretien_realise:  [{ to: 'archive', label: 'Clôturer le dossier', color: 'gray', icon: Archive, roles: ['directrice'], action: 'archiver' }],
    };
    if (courrier.type === 'invitation') return {
        soumis_directrice:  [{ to: 'examine_directrice', label: 'Prendre en charge', color: 'orange', icon: UserCheck, roles: ['directrice'] }],
        examine_directrice: [
            { to: 'archive',        label: 'Classer (Participation décidée)', color: 'gray',    icon: Archive,       roles: ['directrice'], action: 'archiver' },
            { to: 'soumis_recteur', label: 'Transmettre au Recteur',          color: 'warning', icon: Send, roles: ['directrice'] },
        ],
        soumis_recteur: [{ to: 'archive', label: 'Classer après lecture', color: 'gray', icon: Archive, roles: ['recteur'], action: 'archiver' }],
    };
    return {
        soumis_directrice:  [{ to: 'examine_directrice', label: 'Prendre en charge', color: 'orange', icon: UserCheck, roles: ['directrice'] }],
        examine_directrice: [{ to: 'archive', label: 'Classer / Archiver', color: 'gray', icon: Archive, roles: ['directrice'], action: 'archiver' }],
    };
};

const STATUT_COLORS = {
    soumis_directrice: 'yellow', examine_directrice: 'orange', rdv_planifie: 'orange',
    entretien_realise: 'purple', soumis_recteur: 'yellow', analyse_recteur: 'purple',
    valide: 'green', rejete: 'red', archive: 'gray',
};
const STATUT_LABELS = {
    soumis_directrice: 'Chez la Directrice', examine_directrice: 'En cours de traitement',
    rdv_planifie: 'RDV planifié', entretien_realise: 'Entretien réalisé',
    soumis_recteur: 'Chez le Recteur', analyse_recteur: 'En cours d\'analyse',
    valide: 'Validé', rejete: 'Rejeté', archive: 'Archivé',
};

const TYPE_LABELS = {
    demande_partenariat: 'Demande de partenariat',
    demande_convention: 'Demande de convention',
    rendez_vous: 'Rendez-vous',
    invitation: 'Invitation',
    information: 'Information',
};

const getBtnClass = (color) => ({
    success: 'btn-success', danger: 'btn-danger', warning: 'btn-warning',
    primary: 'btn-primary', orange: 'btn-primary', purple: 'btn-secondary',
    gray: 'btn-ghost',
}[color] ?? 'btn-primary');

// ─── Composant InfoPill ──────────────────────────────────────────────────────
function InfoPill({ icon: Icon, label, value }) {
    if (!value) return null;
    return (
        <div className="flex items-start gap-3 py-3 border-b border-white/5 last:border-0">
            <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon size={13} className="text-slate-500" />
            </div>
            <div className="min-w-0">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">{label}</p>
                <p className="text-sm text-slate-200 mt-0.5 break-words">{value}</p>
            </div>
        </div>
    );
}

// ─── Composant SectionCard ───────────────────────────────────────────────────


// ─── Page principale ─────────────────────────────────────────────────────────
export default function Show({ courrier, historique, partenaire_potentiel, dernier_rdv }) {
    const { auth } = usePage().props;
    const userRole = auth?.user?.roles?.[0]?.name ?? '';

    const [modal,              setModal]              = useState(null);
    const [confirmAction,      setConfirmAction]      = useState(null);
    const [rdvModalOpen,       setRdvModalOpen]       = useState(false);
    const [rapportModalOpen,   setRapportModalOpen]   = useState(false);
    const [rapportViewOpen,    setRapportViewOpen]    = useState(false);
    const [documentViewOpen,   setDocumentViewOpen]   = useState(false);
    const [conventionViewOpen, setConventionViewOpen] = useState(false);
    const [rapportLu,          setRapportLu]          = useState(false);
    const [documentLu,         setDocumentLu]         = useState(false);

    const { post: postArchive, processing: archiving } = useForm();

    const getConventionFileUrl = () => {
        if (courrier.piece_jointe) return `/storage/${courrier.piece_jointe}`;
        const conv = courrier.conventions?.[0];
        if (conv?.document_pdf) return `/storage/${conv.document_pdf}`;
        return null;
    };

    const TRANSITIONS = getTransitions(courrier, dernier_rdv);
    const currentTransitions = (TRANSITIONS[courrier.statut] ?? []).filter(t => t.roles.includes(userRole));
    const hasRapport = !!(dernier_rdv?.rapport);
    const isRejete   = courrier.statut === 'rejete';

    const handleMarquerRdvRealise = () => {
        if (!dernier_rdv) return;
        setConfirmAction({
            title: 'Marquer comme réalisé',
            message: 'Confirmer que le rendez-vous a bien eu lieu ?',
            onConfirm: () => router.put(route('rendez-vous.update', dernier_rdv.id), {
                date_heure: dernier_rdv.date_heure, lieu: dernier_rdv.lieu,
                ordre_du_jour: dernier_rdv.ordre_du_jour, notes: dernier_rdv.notes, statut: 'realise',
            }, { preserveScroll: true }),
        });
    };

    const handleArchiver = () => {
        setConfirmAction({
            title: 'Archiver le courrier',
            message: 'Voulez-vous vraiment classer et archiver ce courrier ?',
            onConfirm: () => postArchive(route('courriers.archiver', courrier.id), { preserveScroll: true }),
        });
    };

    const handleTransitionClick = (t) => {
        if (t.action === 'rdv')                  return setRdvModalOpen(true);
        if (t.action === 'rapport')              return setRapportModalOpen(true);
        if (t.action === 'marquer_rdv_realise')  return handleMarquerRdvRealise();
        if (t.action === 'archiver')             return handleArchiver();
        return setModal(t);
    };

    const genererBrouillon = (partenaireId) =>
        router.post(route('conventions.brouillon', courrier.id), { partenaire_id: partenaireId });

    // ── Statut visuels
    const statutColor = STATUT_COLORS[courrier.statut];
    const statusGlow = {
        yellow: 'from-amber-500/10', orange: 'from-orange-500/10', purple: 'from-purple-500/10',
        green:  'from-emerald-500/10', red: 'from-red-500/10', gray: 'from-slate-500/10',
    }[statutColor] ?? 'from-slate-500/10';

    return (
        <AppLayout title={`Courrier ${courrier.numero}`}>
            <Head title={`Courrier — ${courrier.numero}`} />

            {/* ══ HERO HEADER ══════════════════════════════════════════════════ */}
            <div className={`relative mb-6 rounded-2xl overflow-hidden bg-gradient-to-br ${statusGlow} to-transparent border border-white/8 p-6`}>
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800/60 to-slate-900/80" />
                <div className="relative z-10">
                    <Link href={route('courriers.index')} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors mb-4 group">
                        <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" /> Retour aux courriers
                    </Link>

                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                            {/* Icône type */}
                            <div className="w-12 h-12 rounded-xl bg-srec-600/20 border border-srec-500/20 flex items-center justify-center flex-shrink-0">
                                <Mail size={22} className="text-srec-400" />
                            </div>
                            <div>
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                    <span className="font-mono text-srec-400 font-bold text-sm tracking-wide">{courrier.numero}</span>
                                    <StatusBadge
                                        color={statutColor}
                                        label={STATUT_LABELS[courrier.statut] ?? courrier.statut_label ?? courrier.statut}
                                    />
                                    {isRejete && (
                                        <span className="badge badge-red flex items-center gap-1">
                                            <XCircle size={11} /> Rejeté & Archivé
                                        </span>
                                    )}
                                    {courrier.archive && !isRejete && (
                                        <span className="badge badge-gray flex items-center gap-1">
                                            <Archive size={11} /> Archivé
                                        </span>
                                    )}
                                </div>
                                <h1 className="text-xl font-bold text-slate-100 leading-tight mb-1">{courrier.objet}</h1>
                                <p className="text-sm text-slate-500">
                                    {TYPE_LABELS[courrier.type] ?? courrier.type} · De <span className="text-slate-300">{courrier.expediteur}</span>
                                </p>
                            </div>
                        </div>

                        {/* Actions (non archivé) */}
                        {!courrier.archive && (
                            <div className="flex flex-wrap gap-2 items-center">
                                {currentTransitions.map(t => {
                                    const Icon = t.icon;
                                    return (
                                        <button key={t.to} onClick={() => handleTransitionClick(t)} className={getBtnClass(t.color)}>
                                            <Icon size={14} /> {t.label}
                                        </button>
                                    );
                                })}

                                {/* Directrice — demande_convention */}
                                {courrier.type === 'demande_convention' && courrier.statut === 'examine_directrice' && ['directrice', 'admin'].includes(userRole) && (
                                    <>
                                        {!documentLu ? (
                                            <div className="flex items-center gap-2">
                                                <button onClick={() => setConventionViewOpen(true)} className="btn-warning animate-pulse">
                                                    <FileText size={14} /> 👁️ Consulter le projet
                                                </button>
                                                <span className="text-[11px] text-amber-400/80 italic">Lecture obligatoire</span>
                                            </div>
                                        ) : (
                                            <>
                                                <button onClick={() => setConventionViewOpen(true)} className="btn-ghost text-xs">
                                                    <FileText size={13} /> Relire
                                                </button>
                                                <button onClick={() => setModal({ to: 'soumis_recteur', label: 'Soumettre au Recteur', icon: Send, color: 'warning' })} className="btn-warning">
                                                    <Send size={14} /> Soumettre au Recteur
                                                </button>
                                            </>
                                        )}
                                    </>
                                )}

                                {/* Recteur */}
                                {['soumis_recteur', 'analyse_recteur'].includes(courrier.statut) && ['recteur', 'admin'].includes(userRole) && ['demande_partenariat', 'demande_convention'].includes(courrier.type) && (
                                    <>
                                        {courrier.type === 'demande_partenariat' && hasRapport && !rapportLu && (
                                            <div className="flex items-center gap-2">
                                                <button onClick={() => setRapportViewOpen(true)} className="btn-warning animate-pulse">
                                                    <FileText size={14} /> 📋 Lire le rapport
                                                </button>
                                                <span className="text-[11px] text-amber-400/80 italic">Obligatoire</span>
                                            </div>
                                        )}
                                        {courrier.type === 'demande_convention' && !documentLu && (
                                            <div className="flex items-center gap-2">
                                                <button onClick={() => setConventionViewOpen(true)} className="btn-warning animate-pulse">
                                                    <FileText size={14} /> 👁️ Lire la convention
                                                </button>
                                                <span className="text-[11px] text-amber-400/80 italic">Obligatoire</span>
                                            </div>
                                        )}
                                        {((courrier.type === 'demande_partenariat' && hasRapport && rapportLu) ||
                                          (courrier.type === 'demande_convention' && documentLu)) && (
                                            <>
                                                {courrier.type === 'demande_partenariat' && hasRapport && (
                                                    <button onClick={() => setRapportViewOpen(true)} className="btn-ghost text-xs">
                                                        <FileText size={13} /> Relire le rapport
                                                    </button>
                                                )}
                                                {courrier.type === 'demande_convention' && (
                                                    <button onClick={() => setConventionViewOpen(true)} className="btn-ghost text-xs">
                                                        <FileText size={13} /> Relire
                                                    </button>
                                                )}
                                                <button onClick={() => setModal({ to: 'valide', label: 'Valider le dossier', icon: CheckCircle, color: 'success' })} className="btn-success">
                                                    <CheckCircle size={14} /> Valider
                                                </button>
                                                <button onClick={() => setModal({ to: 'rejete', label: 'Rejeter le dossier', icon: XCircle, color: 'danger' })} className="btn-danger">
                                                    <XCircle size={14} /> Rejeter
                                                </button>
                                            </>
                                        )}
                                    </>
                                )}

                                {/* Secrétariat */}
                                {userRole === 'secretariat' && ['soumis_directrice'].includes(courrier.statut) && (
                                    <Link href={route('courriers.edit', courrier.id)} className="btn-secondary">
                                        <Edit2 size={14} /> Modifier
                                    </Link>
                                )}

                                {/* Archive manuel après validation */}
                                {courrier.statut === 'valide' && ['directrice', 'admin'].includes(userRole) && (
                                    <button onClick={handleArchiver} disabled={archiving} className="btn-ghost">
                                        <Archive size={14} /> Archiver
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

{/* ══ Bloc post-validation (suite à donner) ═══════════════════════ */}
            {!courrier.archive && courrier.statut === 'valide' && ['directrice', 'admin'].includes(userRole) && ['demande_partenariat', 'demande_convention'].includes(courrier.type) && (
                <div className="mb-6 p-5 bg-gradient-to-r from-srec-900/60 to-srec-900/20 border border-srec-500/20 rounded-2xl">
                    <h3 className="text-sm font-semibold text-slate-100 mb-4 flex items-center gap-2">
                        <ChevronRight size={16} className="text-srec-400" /> Suite à donner — Validation Recteur
                    </h3>
                    {courrier.conventions?.length > 0 ? (
                        <p className="text-sm text-green-400 flex items-center gap-2">
                            <CheckCircle size={16} /> Convention déjà générée.
                        </p>
                    ) : (
                        <div className="flex flex-col gap-3">
                            {courrier.partenaires?.length > 0 ? (
                                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl space-y-3">
                                    <p className="text-sm font-medium text-emerald-300 flex items-center gap-2">
                                        <CheckCircle size={16} /> Partenaire « {courrier.partenaires[0].nom} » lié au dossier.
                                    </p>
                                    <button onClick={() => genererBrouillon(courrier.partenaires[0].id)} className="btn-success w-full justify-center">
                                        <Handshake size={14} /> Générer le brouillon de Convention
                                    </button>
                                </div>
                            ) : partenaire_potentiel ? (
                                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                                    <p className="text-sm text-blue-300 mb-2">
                                        Partenaire existant détecté : <strong>{partenaire_potentiel.nom}</strong>
                                    </p>
                                    <div className="flex gap-2">
                                        <button onClick={() => genererBrouillon(partenaire_potentiel.id)} className="btn-primary">
                                            <Handshake size={14} /> Générer Convention
                                        </button>
                                        <Link href={route('partenaires.create', { source_courrier_id: courrier.id, nom_predefini: courrier.expediteur })} className="btn-secondary">
                                            Créer un nouveau partenaire
                                        </Link>
                                    </div>
                                </div>
                            ) : (
                                <Link href={route('partenaires.create', { source_courrier_id: courrier.id, nom_predefini: courrier.expediteur })} className="btn-success self-start">
                                    <Building2 size={14} /> Créer le profil Partenaire
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* ══ CORPS — deux colonnes ════════════════════════════════════════ */}
            <div className="flex flex-col lg:flex-row gap-5 items-start">

                {/* ── Colonne gauche — Historique ── */}
                <div className="w-full lg:w-2/5 flex-shrink-0">
                    <SectionCard title="Historique des actions" icon={Clock} accent="srec-500">
                        <Timeline items={historique} />
                    </SectionCard>
                </div>

                {/* ── Colonne droite — Informations du courrier ── */}
                <div className="w-full lg:flex-1 min-w-0">
                    <SectionCard title="Informations du courrier" icon={Hash} accent="srec-500">
                        <div className="flex flex-col">
                            <InfoPill icon={Tag}      label="Type"                   value={TYPE_LABELS[courrier.type] ?? courrier.type} />
                            <InfoPill icon={Mail}     label="Expéditeur"             value={courrier.expediteur} />
                            <InfoPill icon={User}     label="Destinataire"           value={courrier.destinataire} />
                            <InfoPill icon={Calendar} label="Date du courrier"       value={new Date(courrier.date_courrier).toLocaleDateString('fr-FR', { day:'numeric', month:'long', year:'numeric' })} />
                            <InfoPill icon={Clock}    label="Date d'enregistrement"  value={new Date(courrier.created_at).toLocaleDateString('fr-FR')} />
                            <InfoPill icon={User}     label="Soumis par"             value={courrier.soumis_par_user?.name} />
                            <InfoPill icon={UserCheck} label="Pris en charge par"    value={courrier.pris_en_charge_par_user?.name} />
                            {courrier.observations && (
                                <div className="mt-3 pt-3 border-t border-white/5">
                                    <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Observations</p>
                                    <p className="text-sm text-slate-300 leading-relaxed">{courrier.observations}</p>
                                </div>
                            )}
                        </div>
                    </SectionCard>
                </div>

            </div>

            {/* ══ MODALS ════════════════════════════════════════════════════════ */}
            <TransitionModal
                open={!!modal} onClose={() => setModal(null)}
                transition={modal} courrierId={courrier.id}
            />
            <CreateRdvModal
                open={rdvModalOpen} onClose={() => setRdvModalOpen(false)}
                courrier={courrier}
            />
            <CreateRapportModal
                open={rapportModalOpen} onClose={() => setRapportModalOpen(false)}
                courrier={courrier}
            />
            <RapportViewModal
                open={rapportViewOpen} onClose={() => setRapportViewOpen(false)}
                rapport={dernier_rdv?.rapport}
                onFileClick={() => {
                    if (!rapportLu) {
                        setRapportLu(true);
                        if (courrier.statut === 'soumis_recteur' && ['recteur', 'admin'].includes(userRole)) {
                            router.post(route('courriers.statut', courrier.id), { statut: 'analyse_recteur', commentaire: 'Le Recteur consulte le rapport.' }, { preserveScroll: true });
                        }
                    }
                }}
            />
            <DocumentViewModal
                open={documentViewOpen} onClose={() => setDocumentViewOpen(false)}
                fileUrl={courrier.piece_jointe ? `/storage/${courrier.piece_jointe}` : null}
                onFileClick={() => !documentLu && setDocumentLu(true)}
            />
            <DocumentViewModal
                open={conventionViewOpen} onClose={() => setConventionViewOpen(false)}
                fileUrl={getConventionFileUrl()}
                title="Projet de convention"
                onFileClick={() => {
                    if (!documentLu) {
                        setDocumentLu(true);
                        if (courrier.statut === 'soumis_recteur' && ['recteur', 'admin'].includes(userRole)) {
                            router.post(route('courriers.statut', courrier.id), { statut: 'analyse_recteur', commentaire: 'Le Recteur consulte le projet de convention.' }, { preserveScroll: true });
                        }
                    }
                }}
            />
            <ConfirmModal
                open={!!confirmAction} onClose={() => setConfirmAction(null)}
                title={confirmAction?.title} message={confirmAction?.message}
                onConfirm={confirmAction?.onConfirm}
            />
        </AppLayout>
    );
}

