-- SREC UGANC Complete SQL Dump
-- Generated: 2026-06-05 12:18:34
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `activites`;
CREATE TABLE `activites` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `convention_id` bigint unsigned NOT NULL,
  `creee_par` bigint unsigned NOT NULL,
  `titre` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb3_unicode_ci,
  `type` enum('formation','recherche','echange','conference','stage','autre') COLLATE utf8mb3_unicode_ci NOT NULL,
  `date_debut` date NOT NULL,
  `date_fin` date DEFAULT NULL,
  `lieu` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `participants_prevus` int DEFAULT NULL,
  `participants_reels` int DEFAULT NULL,
  `statut` enum('planifiee','en_cours','realisee','annulee') COLLATE utf8mb3_unicode_ci NOT NULL DEFAULT 'planifiee',
  `rapport_pdf` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `observations` text COLLATE utf8mb3_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `activites_convention_id_foreign` (`convention_id`),
  KEY `activites_creee_par_foreign` (`creee_par`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

INSERT INTO `activites` (`id`, `convention_id`, `creee_par`, `titre`, `description`, `type`, `date_debut`, `date_fin`, `lieu`, `participants_prevus`, `participants_reels`, `statut`, `rapport_pdf`, `observations`, `created_at`, `updated_at`, `deleted_at`) VALUES ('1', '1', '2', 'Séminaire franco-guinéen sur l\'innovation pédagogique', NULL, 'conference', '2025-11-10', '2025-11-12', 'Conakry - Campus UGANC', '80', '73', 'realisee', NULL, NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `activites` (`id`, `convention_id`, `creee_par`, `titre`, `description`, `type`, `date_debut`, `date_fin`, `lieu`, `participants_prevus`, `participants_reels`, `statut`, `rapport_pdf`, `observations`, `created_at`, `updated_at`, `deleted_at`) VALUES ('2', '1', '2', 'Atelier de renforcement de capacités - LMD', NULL, 'formation', '2026-06-15', '2026-06-20', 'Paris - Université Sorbonne', '10', NULL, 'planifiee', NULL, NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `activites` (`id`, `convention_id`, `creee_par`, `titre`, `description`, `type`, `date_debut`, `date_fin`, `lieu`, `participants_prevus`, `participants_reels`, `statut`, `rapport_pdf`, `observations`, `created_at`, `updated_at`, `deleted_at`) VALUES ('3', '2', '2', 'Jury commun de soutenance Master Management', NULL, 'echange', '2026-07-01', '2026-07-03', 'Conakry - UGANC', '30', NULL, 'planifiee', NULL, NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);

DROP TABLE IF EXISTS `cache`;
CREATE TABLE `cache` (
  `key` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb3_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_expiration_index` (`expiration`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

DROP TABLE IF EXISTS `cache_locks`;
CREATE TABLE `cache_locks` (
  `key` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `owner` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_locks_expiration_index` (`expiration`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

DROP TABLE IF EXISTS `conventions`;
CREATE TABLE `conventions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `partenaire_id` bigint unsigned NOT NULL,
  `courrier_id` bigint unsigned DEFAULT NULL,
  `reference` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `intitule` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `type` enum('accord_cadre','memorandum','accord_specifique','protocole','autre') COLLATE utf8mb3_unicode_ci NOT NULL,
  `date_signature` date DEFAULT NULL,
  `date_debut` date DEFAULT NULL,
  `date_fin` date DEFAULT NULL,
  `reconductible` tinyint(1) NOT NULL DEFAULT '0',
  `creee_par` bigint unsigned NOT NULL,
  `soumise_par` bigint unsigned DEFAULT NULL,
  `decidee_par` bigint unsigned DEFAULT NULL,
  `signe_par` bigint unsigned DEFAULT NULL,
  `date_signature_electronique` timestamp NULL DEFAULT NULL,
  `signature_token` varchar(64) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `statut` enum('brouillon','soumise_directrice','soumise_recteur','approuvee','rejetee','revision','signee','expiree','archive') COLLATE utf8mb3_unicode_ci NOT NULL DEFAULT 'brouillon',
  `document_pdf` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb3_unicode_ci,
  `motif_rejet` text COLLATE utf8mb3_unicode_ci,
  `observations` text COLLATE utf8mb3_unicode_ci,
  `archive` tinyint(1) NOT NULL DEFAULT '0',
  `date_archivage` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `conventions_reference_unique` (`reference`),
  UNIQUE KEY `conventions_signature_token_unique` (`signature_token`),
  KEY `conventions_partenaire_id_foreign` (`partenaire_id`),
  KEY `conventions_courrier_id_foreign` (`courrier_id`),
  KEY `conventions_creee_par_foreign` (`creee_par`),
  KEY `conventions_soumise_par_foreign` (`soumise_par`),
  KEY `conventions_decidee_par_foreign` (`decidee_par`),
  KEY `conventions_signe_par_foreign` (`signe_par`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

INSERT INTO `conventions` (`id`, `partenaire_id`, `courrier_id`, `reference`, `intitule`, `type`, `date_signature`, `date_debut`, `date_fin`, `reconductible`, `creee_par`, `soumise_par`, `decidee_par`, `signe_par`, `date_signature_electronique`, `signature_token`, `statut`, `document_pdf`, `description`, `motif_rejet`, `observations`, `archive`, `date_archivage`, `created_at`, `updated_at`, `deleted_at`) VALUES ('1', '1', NULL, 'CONV-2024-001', 'Accord de coopération scientifique et pédagogique', 'accord_cadre', '2024-09-01', '2024-09-01', '2027-08-31', '1', '2', NULL, '3', NULL, NULL, NULL, 'signee', NULL, 'Accord cadre portant sur les échanges d\'enseignants-chercheurs, les programmes conjoints de master, et les mobilités étudiantes.', NULL, NULL, '0', NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `conventions` (`id`, `partenaire_id`, `courrier_id`, `reference`, `intitule`, `type`, `date_signature`, `date_debut`, `date_fin`, `reconductible`, `creee_par`, `soumise_par`, `decidee_par`, `signe_par`, `date_signature_electronique`, `signature_token`, `statut`, `document_pdf`, `description`, `motif_rejet`, `observations`, `archive`, `date_archivage`, `created_at`, `updated_at`, `deleted_at`) VALUES ('2', '2', NULL, 'CONV-2025-001', 'Convention de co-diplomation en gestion', 'accord_specifique', '2025-01-15', '2025-02-01', '2028-01-31', '0', '2', NULL, '3', NULL, NULL, NULL, 'signee', NULL, 'Co-diplomation pour le Master en Management des Organisations.', NULL, NULL, '0', NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `conventions` (`id`, `partenaire_id`, `courrier_id`, `reference`, `intitule`, `type`, `date_signature`, `date_debut`, `date_fin`, `reconductible`, `creee_par`, `soumise_par`, `decidee_par`, `signe_par`, `date_signature_electronique`, `signature_token`, `statut`, `document_pdf`, `description`, `motif_rejet`, `observations`, `archive`, `date_archivage`, `created_at`, `updated_at`, `deleted_at`) VALUES ('3', '3', NULL, 'CONV-2026-001', 'Protocole d\'accord pour le programme BOURSE OIF', 'protocole', NULL, NULL, NULL, '0', '2', NULL, NULL, NULL, NULL, NULL, 'soumise_directrice', NULL, 'Protocole pour l\'attribution de bourses aux étudiants guinéens dans l\'espace francophone.', NULL, NULL, '0', NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);

DROP TABLE IF EXISTS `courriers`;
CREATE TABLE `courriers` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `numero` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `objet` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `type` enum('demande_partenariat','demande_convention','invitation','information','autre','rendez_vous') COLLATE utf8mb3_unicode_ci NOT NULL,
  `date_courrier` date NOT NULL,
  `expediteur` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `destinataire` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `soumis_par` bigint unsigned NOT NULL,
  `pris_en_charge_par` bigint unsigned DEFAULT NULL,
  `statut` enum('soumis','recu','pris_en_charge','rdv_planifie','entretien_realise','soumis_directrice','examine_directrice','soumis_recteur','analyse_recteur','valide','rejete','archive') COLLATE utf8mb3_unicode_ci DEFAULT 'soumis',
  `piece_jointe` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `observations` text COLLATE utf8mb3_unicode_ci,
  `archive` tinyint(1) NOT NULL DEFAULT '0',
  `date_archivage` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `courriers_numero_unique` (`numero`),
  KEY `courriers_soumis_par_foreign` (`soumis_par`),
  KEY `courriers_pris_en_charge_par_foreign` (`pris_en_charge_par`)
) ENGINE=MyISAM AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

INSERT INTO `courriers` (`id`, `numero`, `objet`, `type`, `date_courrier`, `expediteur`, `destinataire`, `soumis_par`, `pris_en_charge_par`, `statut`, `piece_jointe`, `observations`, `archive`, `date_archivage`, `created_at`, `updated_at`, `deleted_at`) VALUES ('1', 'SREC-2026-001', 'Nouvelle proposition de partenariat avec UADB', 'demande_partenariat', '2026-05-10', 'Université Alioune Diop de Bambey', 'SREC - UGANC', '4', NULL, 'soumis_directrice', NULL, NULL, '0', NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `courriers` (`id`, `numero`, `objet`, `type`, `date_courrier`, `expediteur`, `destinataire`, `soumis_par`, `pris_en_charge_par`, `statut`, `piece_jointe`, `observations`, `archive`, `date_archivage`, `created_at`, `updated_at`, `deleted_at`) VALUES ('2', 'SREC-2026-002', 'Invitation au colloque international sur l\'IA', 'invitation', '2026-05-12', 'Ministère de l\'Enseignement Supérieur', 'Recteur UGANC', '4', NULL, 'soumis_directrice', NULL, NULL, '0', NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `courriers` (`id`, `numero`, `objet`, `type`, `date_courrier`, `expediteur`, `destinataire`, `soumis_par`, `pris_en_charge_par`, `statut`, `piece_jointe`, `observations`, `archive`, `date_archivage`, `created_at`, `updated_at`, `deleted_at`) VALUES ('3', 'SREC-2026-003', 'Projet d\'accord cadre - Université de Montréal', 'demande_convention', '2026-05-14', 'Université de Montréal', 'SREC - UGANC', '4', NULL, 'soumis_directrice', NULL, NULL, '0', NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `courriers` (`id`, `numero`, `objet`, `type`, `date_courrier`, `expediteur`, `destinataire`, `soumis_par`, `pris_en_charge_par`, `statut`, `piece_jointe`, `observations`, `archive`, `date_archivage`, `created_at`, `updated_at`, `deleted_at`) VALUES ('4', 'SREC-2026-004', 'Renouvellement de convention AUF', 'demande_convention', '2026-05-16', 'Agence Universitaire de la Francophonie', 'SREC - UGANC', '4', NULL, 'soumis_directrice', NULL, NULL, '0', NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);

DROP TABLE IF EXISTS `failed_jobs`;
CREATE TABLE `failed_jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb3_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb3_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb3_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb3_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

DROP TABLE IF EXISTS `historiques`;
CREATE TABLE `historiques` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned DEFAULT NULL,
  `entite_type` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `entite_id` bigint unsigned NOT NULL,
  `action` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `ancien_statut` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `nouveau_statut` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `commentaire` text COLLATE utf8mb3_unicode_ci,
  `meta` json DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `historiques_user_id_foreign` (`user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

DROP TABLE IF EXISTS `job_batches`;
CREATE TABLE `job_batches` (
  `id` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `name` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb3_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb3_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

DROP TABLE IF EXISTS `jobs`;
CREATE TABLE `jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb3_unicode_ci NOT NULL,
  `attempts` smallint unsigned NOT NULL,
  `reserved_at` int unsigned DEFAULT NULL,
  `available_at` int unsigned NOT NULL,
  `created_at` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

DROP TABLE IF EXISTS `migrations`;
CREATE TABLE `migrations` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `batch` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('1', '0001_01_01_000000_create_users_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('2', '0001_01_01_000001_create_cache_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('3', '0001_01_01_000002_create_jobs_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('4', '2026_05_10_192125_create_permission_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('5', '2026_05_10_200001_add_srec_fields_to_users_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('6', '2026_05_10_200002_create_courriers_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('7', '2026_05_10_200003_create_rdv_rapports_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('8', '2026_05_10_200004_create_partenaires_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('9', '2026_05_14_000001_create_conventions_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('10', '2026_05_14_000002_create_activites_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('11', '2026_05_14_000003_create_mobilites_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('12', '2026_05_14_000004_create_historiques_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('13', '2026_05_14_000005_create_notifications_srec_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('14', '2026_05_16_000001_add_type_to_rendez_vous_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('15', '2026_05_17_015732_add_logo_to_partenaires_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('16', '2026_05_17_021516_add_deleted_at_to_multiple_tables', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('17', '2026_05_17_083701_add_rendez_vous_to_courriers_type', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('18', '2026_05_17_085650_add_avatar_to_users_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('19', '2026_05_18_203717_add_signature_electronique_to_conventions_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('20', '2026_06_04_120326_alter_statut_enum_on_courriers_table', '1');
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES ('21', '2026_06_04_142409_drop_sens_column_from_courriers_table', '1');

DROP TABLE IF EXISTS `mobilites`;
CREATE TABLE `mobilites` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `convention_id` bigint unsigned DEFAULT NULL,
  `creee_par` bigint unsigned NOT NULL,
  `reference` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `nom_beneficiaire` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `email_beneficiaire` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `telephone_beneficiaire` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `type_beneficiaire` enum('enseignant','chercheur','etudiant','personnel_administratif') COLLATE utf8mb3_unicode_ci NOT NULL,
  `type_mobilite` enum('sortante','entrante') COLLATE utf8mb3_unicode_ci NOT NULL,
  `institution_accueil` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `pays_destination` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `ville_destination` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `objet_sejour` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `date_depart` date NOT NULL,
  `date_retour` date NOT NULL,
  `financement` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `montant_financement` decimal(10,2) DEFAULT NULL,
  `statut` enum('en_attente','approuvee','en_cours','realisee','annulee') COLLATE utf8mb3_unicode_ci NOT NULL DEFAULT 'en_attente',
  `rapport_pdf` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `observations` text COLLATE utf8mb3_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `mobilites_reference_unique` (`reference`),
  KEY `mobilites_convention_id_foreign` (`convention_id`),
  KEY `mobilites_creee_par_foreign` (`creee_par`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

INSERT INTO `mobilites` (`id`, `convention_id`, `creee_par`, `reference`, `nom_beneficiaire`, `email_beneficiaire`, `telephone_beneficiaire`, `type_beneficiaire`, `type_mobilite`, `institution_accueil`, `pays_destination`, `ville_destination`, `objet_sejour`, `date_depart`, `date_retour`, `financement`, `montant_financement`, `statut`, `rapport_pdf`, `observations`, `created_at`, `updated_at`, `deleted_at`) VALUES ('1', '1', '2', 'MOB-2025-001', 'Dr. Mamadou Barry', 'm.barry@uganc.edu.gn', NULL, 'enseignant', 'sortante', 'Université Sorbonne Paris Nord', 'France', 'Paris', 'Stage de recherche en Sciences de l\'Éducation', '2025-10-01', '2025-12-31', 'Bourse Campus France', NULL, 'realisee', NULL, NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `mobilites` (`id`, `convention_id`, `creee_par`, `reference`, `nom_beneficiaire`, `email_beneficiaire`, `telephone_beneficiaire`, `type_beneficiaire`, `type_mobilite`, `institution_accueil`, `pays_destination`, `ville_destination`, `objet_sejour`, `date_depart`, `date_retour`, `financement`, `montant_financement`, `statut`, `rapport_pdf`, `observations`, `created_at`, `updated_at`, `deleted_at`) VALUES ('2', '1', '2', 'MOB-2026-001', 'Aissatou Camara', 'a.camara@etu.uganc.edu.gn', NULL, 'etudiant', 'sortante', 'Université Sorbonne Paris Nord', 'France', 'Paris', 'Semestre d\'études en L3 Sciences Économiques', '2026-09-01', '2027-01-31', 'Bourse UGANC', NULL, 'approuvee', NULL, NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `mobilites` (`id`, `convention_id`, `creee_par`, `reference`, `nom_beneficiaire`, `email_beneficiaire`, `telephone_beneficiaire`, `type_beneficiaire`, `type_mobilite`, `institution_accueil`, `pays_destination`, `ville_destination`, `objet_sejour`, `date_depart`, `date_retour`, `financement`, `montant_financement`, `statut`, `rapport_pdf`, `observations`, `created_at`, `updated_at`, `deleted_at`) VALUES ('3', NULL, '2', 'MOB-2026-002', 'Prof. Jean-Pierre Moreau', NULL, NULL, 'enseignant', 'entrante', 'UGANC', 'Guinée', 'Conakry', 'Cours intensif en Droit International - Master UGANC', '2026-10-15', '2026-11-15', 'Accord cadre Sorbonne-UGANC', NULL, 'en_attente', NULL, NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);

DROP TABLE IF EXISTS `model_has_permissions`;
CREATE TABLE `model_has_permissions` (
  `permission_id` bigint unsigned NOT NULL,
  `model_type` varchar(125) COLLATE utf8mb3_unicode_ci NOT NULL,
  `model_id` bigint unsigned NOT NULL,
  PRIMARY KEY (`permission_id`,`model_id`,`model_type`),
  KEY `model_has_permissions_model_id_model_type_index` (`model_id`,`model_type`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

DROP TABLE IF EXISTS `model_has_roles`;
CREATE TABLE `model_has_roles` (
  `role_id` bigint unsigned NOT NULL,
  `model_type` varchar(125) COLLATE utf8mb3_unicode_ci NOT NULL,
  `model_id` bigint unsigned NOT NULL,
  PRIMARY KEY (`role_id`,`model_id`,`model_type`),
  KEY `model_has_roles_model_id_model_type_index` (`model_id`,`model_type`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

INSERT INTO `model_has_roles` (`role_id`, `model_type`, `model_id`) VALUES ('1', 'App\\Models\\User', '1');
INSERT INTO `model_has_roles` (`role_id`, `model_type`, `model_id`) VALUES ('2', 'App\\Models\\User', '2');
INSERT INTO `model_has_roles` (`role_id`, `model_type`, `model_id`) VALUES ('3', 'App\\Models\\User', '3');
INSERT INTO `model_has_roles` (`role_id`, `model_type`, `model_id`) VALUES ('4', 'App\\Models\\User', '4');

DROP TABLE IF EXISTS `notifications_srec`;
CREATE TABLE `notifications_srec` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `destinataire_id` bigint unsigned NOT NULL,
  `emetteur_id` bigint unsigned DEFAULT NULL,
  `entite_type` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `entite_id` bigint unsigned DEFAULT NULL,
  `titre` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb3_unicode_ci NOT NULL,
  `type` enum('info','action_requise','alerte','succes') COLLATE utf8mb3_unicode_ci NOT NULL DEFAULT 'info',
  `priorite` enum('normale','haute','urgente') COLLATE utf8mb3_unicode_ci NOT NULL DEFAULT 'normale',
  `lue` tinyint(1) NOT NULL DEFAULT '0',
  `lue_le` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `notifications_srec_destinataire_id_foreign` (`destinataire_id`),
  KEY `notifications_srec_emetteur_id_foreign` (`emetteur_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

DROP TABLE IF EXISTS `partenaires`;
CREATE TABLE `partenaires` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `courrier_id` bigint unsigned DEFAULT NULL,
  `nom` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `sigle` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `logo` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `type` enum('universite','ong','ambassade','organisation_internationale','entreprise','autre') COLLATE utf8mb3_unicode_ci NOT NULL,
  `nature` enum('national','international') COLLATE utf8mb3_unicode_ci NOT NULL,
  `pays` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `ville` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `adresse` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `site_web` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `email` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `telephone` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `contact_nom` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `contact_fonction` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `contact_email` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `contact_telephone` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `statut` enum('actif','inactif','suspendu') COLLATE utf8mb3_unicode_ci NOT NULL DEFAULT 'actif',
  `notes` text COLLATE utf8mb3_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `partenaires_courrier_id_foreign` (`courrier_id`)
) ENGINE=MyISAM AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

INSERT INTO `partenaires` (`id`, `courrier_id`, `nom`, `sigle`, `logo`, `type`, `nature`, `pays`, `ville`, `adresse`, `site_web`, `email`, `telephone`, `contact_nom`, `contact_fonction`, `contact_email`, `contact_telephone`, `statut`, `notes`, `created_at`, `updated_at`, `deleted_at`) VALUES ('1', NULL, 'Université Sorbonne Paris Nord', 'USPN', NULL, 'universite', 'international', 'France', 'Paris', NULL, 'https://www.univ-paris13.fr', 'international@univ-paris13.fr', NULL, 'Dr. Sophie Martin', 'Directrice RI', 'smartin@univ-paris13.fr', NULL, 'actif', NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `partenaires` (`id`, `courrier_id`, `nom`, `sigle`, `logo`, `type`, `nature`, `pays`, `ville`, `adresse`, `site_web`, `email`, `telephone`, `contact_nom`, `contact_fonction`, `contact_email`, `contact_telephone`, `statut`, `notes`, `created_at`, `updated_at`, `deleted_at`) VALUES ('2', NULL, 'Institut Supérieur de Gestion de Dakar', 'ISG Dakar', NULL, 'universite', 'international', 'Sénégal', 'Dakar', NULL, NULL, 'contact@isg-dakar.sn', NULL, 'Pr. Oumar Diop', 'Directeur Général', NULL, NULL, 'actif', NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `partenaires` (`id`, `courrier_id`, `nom`, `sigle`, `logo`, `type`, `nature`, `pays`, `ville`, `adresse`, `site_web`, `email`, `telephone`, `contact_nom`, `contact_fonction`, `contact_email`, `contact_telephone`, `statut`, `notes`, `created_at`, `updated_at`, `deleted_at`) VALUES ('3', NULL, 'Organisation Internationale de la Francophonie', 'OIF', NULL, 'organisation_internationale', 'international', 'France', 'Paris', NULL, 'https://www.francophonie.org', NULL, NULL, 'Bureau Afrique de l\'Ouest', NULL, NULL, NULL, 'actif', NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `partenaires` (`id`, `courrier_id`, `nom`, `sigle`, `logo`, `type`, `nature`, `pays`, `ville`, `adresse`, `site_web`, `email`, `telephone`, `contact_nom`, `contact_fonction`, `contact_email`, `contact_telephone`, `statut`, `notes`, `created_at`, `updated_at`, `deleted_at`) VALUES ('4', NULL, 'Ambassade des États-Unis en Guinée', NULL, NULL, 'ambassade', 'international', 'Guinée', 'Conakry', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'actif', NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);
INSERT INTO `partenaires` (`id`, `courrier_id`, `nom`, `sigle`, `logo`, `type`, `nature`, `pays`, `ville`, `adresse`, `site_web`, `email`, `telephone`, `contact_nom`, `contact_fonction`, `contact_email`, `contact_telephone`, `statut`, `notes`, `created_at`, `updated_at`, `deleted_at`) VALUES ('5', NULL, 'Université de Kinshasa', 'UNIKIN', NULL, 'universite', 'international', 'Congo RDC', 'Kinshasa', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'actif', NULL, '2026-06-05 12:18:00', '2026-06-05 12:18:00', NULL);

DROP TABLE IF EXISTS `password_reset_tokens`;
CREATE TABLE `password_reset_tokens` (
  `email` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `token` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

DROP TABLE IF EXISTS `permissions`;
CREATE TABLE `permissions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(125) COLLATE utf8mb3_unicode_ci NOT NULL,
  `guard_name` varchar(125) COLLATE utf8mb3_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `permissions_name_guard_name_unique` (`name`,`guard_name`)
) ENGINE=MyISAM AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('1', 'courrier.voir', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('2', 'courrier.creer', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('3', 'courrier.modifier', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('4', 'courrier.supprimer', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('5', 'courrier.soumettre', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('6', 'courrier.prendre_en_charge', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('7', 'courrier.valider', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('8', 'courrier.rejeter', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('9', 'courrier.archiver', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('10', 'partenaire.voir', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('11', 'partenaire.creer', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('12', 'partenaire.modifier', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('13', 'partenaire.supprimer', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('14', 'convention.voir', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('15', 'convention.creer', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('16', 'convention.modifier', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('17', 'convention.supprimer', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('18', 'convention.soumettre', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('19', 'convention.approuver', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('20', 'convention.rejeter', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('21', 'convention.archiver', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('22', 'activite.voir', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('23', 'activite.creer', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('24', 'activite.modifier', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('25', 'mobilite.voir', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('26', 'mobilite.creer', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('27', 'mobilite.modifier', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('28', 'mobilite.approuver', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('29', 'stats.voir', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('30', 'admin.users', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('31', 'admin.logs', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');

DROP TABLE IF EXISTS `rapports_entretien`;
CREATE TABLE `rapports_entretien` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `rendez_vous_id` bigint unsigned NOT NULL,
  `redacteur_id` bigint unsigned NOT NULL,
  `compte_rendu` text COLLATE utf8mb3_unicode_ci NOT NULL,
  `decision_recommandee` enum('favorable','defavorable','en_attente') COLLATE utf8mb3_unicode_ci NOT NULL DEFAULT 'en_attente',
  `observations` text COLLATE utf8mb3_unicode_ci,
  `fichier` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `rapports_entretien_rendez_vous_id_foreign` (`rendez_vous_id`),
  KEY `rapports_entretien_redacteur_id_foreign` (`redacteur_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

DROP TABLE IF EXISTS `rendez_vous`;
CREATE TABLE `rendez_vous` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `courrier_id` bigint unsigned NOT NULL,
  `organise_par` bigint unsigned NOT NULL,
  `date_heure` datetime NOT NULL,
  `lieu` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `ordre_du_jour` text COLLATE utf8mb3_unicode_ci,
  `statut` enum('planifie','realise','annule') COLLATE utf8mb3_unicode_ci NOT NULL DEFAULT 'planifie',
  `type_rdv` enum('en_presentiel','en_video','en_ligne','par_telephone','autre') COLLATE utf8mb3_unicode_ci NOT NULL DEFAULT 'en_presentiel',
  `notes` text COLLATE utf8mb3_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `rendez_vous_courrier_id_foreign` (`courrier_id`),
  KEY `rendez_vous_organise_par_foreign` (`organise_par`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

DROP TABLE IF EXISTS `role_has_permissions`;
CREATE TABLE `role_has_permissions` (
  `permission_id` bigint unsigned NOT NULL,
  `role_id` bigint unsigned NOT NULL,
  PRIMARY KEY (`permission_id`,`role_id`),
  KEY `role_has_permissions_role_id_foreign` (`role_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('1', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('1', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('1', '3');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('1', '4');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('2', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('2', '4');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('3', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('3', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('3', '4');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('4', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('5', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('5', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('5', '4');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('6', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('6', '4');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('7', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('7', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('7', '3');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('8', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('8', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('8', '3');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('9', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('9', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('10', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('10', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('10', '3');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('10', '4');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('11', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('11', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('12', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('12', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('13', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('14', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('14', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('14', '3');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('14', '4');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('15', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('15', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('16', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('16', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('17', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('18', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('18', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('19', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('19', '3');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('20', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('20', '3');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('21', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('21', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('22', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('22', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('22', '3');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('22', '4');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('23', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('23', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('24', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('24', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('25', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('25', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('25', '3');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('25', '4');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('26', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('26', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('27', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('27', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('28', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('28', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('29', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('29', '2');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('29', '3');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('30', '1');
INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES ('31', '1');

DROP TABLE IF EXISTS `roles`;
CREATE TABLE `roles` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(125) COLLATE utf8mb3_unicode_ci NOT NULL,
  `guard_name` varchar(125) COLLATE utf8mb3_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `roles_name_guard_name_unique` (`name`,`guard_name`)
) ENGINE=MyISAM AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

INSERT INTO `roles` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('1', 'admin', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `roles` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('2', 'directrice', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `roles` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('3', 'recteur', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');
INSERT INTO `roles` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES ('4', 'secretariat', 'web', '2026-06-05 12:07:05', '2026-06-05 12:07:05');

DROP TABLE IF EXISTS `sessions`;
CREATE TABLE `sessions` (
  `id` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb3_unicode_ci,
  `payload` longtext COLLATE utf8mb3_unicode_ci NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `prenom` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `email` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `telephone` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(191) COLLATE utf8mb3_unicode_ci NOT NULL,
  `avatar` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `remember_token` varchar(100) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `fonction` varchar(191) COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `actif` tinyint(1) NOT NULL DEFAULT '1',
  `last_login_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=MyISAM AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

INSERT INTO `users` (`id`, `name`, `prenom`, `email`, `telephone`, `email_verified_at`, `password`, `avatar`, `remember_token`, `created_at`, `updated_at`, `fonction`, `actif`, `last_login_at`) VALUES ('1', 'Administrateur Système', NULL, 'admin@srec-uganc.gn', '+224 620 000 001', NULL, '$2y$12$KP8Eu6dAfmGU3IsOxj3QzeX9b3zijzCx8rNdz2ZdZl10p0R6VwLnG', NULL, NULL, '2026-06-05 12:07:06', '2026-06-05 12:07:06', 'Administrateur Système', '1', NULL);
INSERT INTO `users` (`id`, `name`, `prenom`, `email`, `telephone`, `email_verified_at`, `password`, `avatar`, `remember_token`, `created_at`, `updated_at`, `fonction`, `actif`, `last_login_at`) VALUES ('2', 'Dr. Mariama Baldé', NULL, 'directrice@srec-uganc.gn', '+224 624 000 002', NULL, '$2y$12$DDkVl6RgW5C.rjlDYVqyleoyfauNfyfaPqxEdg/W3KbIaKSbLLdfW', NULL, NULL, '2026-06-05 12:07:07', '2026-06-05 12:07:07', 'Directrice du SREC', '1', NULL);
INSERT INTO `users` (`id`, `name`, `prenom`, `email`, `telephone`, `email_verified_at`, `password`, `avatar`, `remember_token`, `created_at`, `updated_at`, `fonction`, `actif`, `last_login_at`) VALUES ('3', 'Pr. Ibrahima Kourouma', NULL, 'recteur@srec-uganc.gn', '+224 622 000 003', NULL, '$2y$12$.si2daZxdvs01jceqohRUOzOfk6EUc6nyXPt.qjJtYFAQHnUgAmhu', NULL, NULL, '2026-06-05 12:07:07', '2026-06-05 12:07:07', 'Recteur de l\'UGANC', '1', NULL);
INSERT INTO `users` (`id`, `name`, `prenom`, `email`, `telephone`, `email_verified_at`, `password`, `avatar`, `remember_token`, `created_at`, `updated_at`, `fonction`, `actif`, `last_login_at`) VALUES ('4', 'Fatoumata Diallo', NULL, 'secretariat@srec-uganc.gn', '+224 626 000 004', NULL, '$2y$12$yBijINpzXzNe1BVMNuvrDeGASSyD.CXxel1YWQIe.w4LzzcaIqNtS', NULL, NULL, '2026-06-05 12:07:08', '2026-06-05 12:07:08', 'Secrétaire SREC', '1', NULL);

SET FOREIGN_KEY_CHECKS = 1;
