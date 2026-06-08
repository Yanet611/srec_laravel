# Cahier des Charges — Système de Gestion SREC-UGANC

> **Référence** : SREC-CDC-v1.0  
> **Date** : Juin 2026  
> **Établissement** : Université Gamal Abdel Nasser de Conakry (UGANC)  
> **Service** : Service des Relations Extérieures et de la Coopération (SREC)  
> **Statut** : Document de référence projet

---

## Table des Matières

1. [Présentation du Projet](#1-présentation-du-projet)
2. [Contexte et Enjeux](#2-contexte-et-enjeux)
3. [Objectifs du Système](#3-objectifs-du-système)
4. [Périmètre Fonctionnel](#4-périmètre-fonctionnel)
5. [Acteurs et Rôles](#5-acteurs-et-rôles)
6. [Matrice des Permissions](#6-matrice-des-permissions)
7. [Modules Fonctionnels Détaillés](#7-modules-fonctionnels-détaillés)
8. [Diagrammes UML](#8-diagrammes-uml)
   - 8.1 [Diagramme de Cas d'Utilisation](#81-diagramme-de-cas-dutilisation)
   - 8.2 [Diagramme de Classes](#82-diagramme-de-classes)
   - 8.3 [Diagrammes de Séquence](#83-diagrammes-de-séquence)
   - 8.4 [Diagramme d'États (Machine à États)](#84-diagramme-détats-machine-à-états)
9. [Modèle de Données](#9-modèle-de-données)
10. [Architecture Technique](#10-architecture-technique)
11. [Interfaces Utilisateur](#11-interfaces-utilisateur)
12. [Sécurité et Authentification](#12-sécurité-et-authentification)
13. [Exigences Non Fonctionnelles](#13-exigences-non-fonctionnelles)
14. [Plan de Développement](#14-plan-de-développement)
15. [Glossaire](#15-glossaire)

---

## 1. Présentation du Projet

### 1.1 Identification

| Champ | Valeur |
|-------|--------|
| **Nom du projet** | SREC — Système de Gestion de la Coopération |
| **Acronyme** | SREC-UGANC |
| **Client** | Service des Relations Extérieures et de la Coopération, UGANC |
| **Type** | Application Web mono-page (SPA) |
| **Version du CDC** | 1.0 |

### 1.2 Résumé Exécutif

Le projet SREC-UGANC est une application web de gestion documentaire et administrative dédiée au Service des Relations Extérieures et de la Coopération de l'UGANC. Il couvre l'ensemble du cycle de vie des courriers entrants et sortants, des partenariats académiques, des conventions inter-institutionnelles, des mobilités (enseignants, étudiants), des rendez-vous institutionnels et des statistiques associées.

Le système remplace les processus papier actuels par une plateforme numérique sécurisée, traçable et accessible à tous les acteurs du circuit de validation en temps réel.

---

## 2. Contexte et Enjeux

### 2.1 Contexte

L'UGANC entretient des relations avec de nombreux partenaires nationaux et internationaux (universités, ONG, ambassades, organisations internationales, entreprises). Le SREC est le service pivot qui coordonne ces relations. Actuellement, la gestion des courriers, des conventions et des partenariats se fait en grande partie manuellement, ce qui engendre :

- Des pertes de courriers ou de délais de traitement.
- Une traçabilité insuffisante des décisions et des validations.
- L'impossibilité de générer des statistiques fiables rapidement.
- Une faible visibilité sur l'état d'avancement des dossiers.

### 2.2 Enjeux

| Enjeu | Description |
|-------|-------------|
| **Traçabilité** | Chaque action sur un dossier doit être horodatée, attribuée et consultable à tout moment. |
| **Flux de validation** | Les courriers doivent suivre un circuit précis Secrétariat → Directrice → Recteur selon leur type. |
| **Sécurité des données** | Les documents PDF et données sensibles doivent être accessibles uniquement aux rôles autorisés. |
| **Efficacité** | Réduction des délais de traitement grâce à des notifications et une visibilité en temps réel. |
| **Reporting** | Génération de statistiques et d'exports CSV pour le pilotage de l'activité. |

---

## 3. Objectifs du Système

### 3.1 Objectifs Principaux

- **OBJ-01** : Dématérialiser la réception, l'enregistrement et le traitement des courriers du SREC.
- **OBJ-02** : Mettre en place un circuit de validation multi-niveaux avec une machine à états finis.
- **OBJ-03** : Centraliser la gestion des partenaires et des conventions.
- **OBJ-04** : Gérer les rendez-vous institutionnels et leurs rapports d'entretien.
- **OBJ-05** : Suivre les mobilités sortantes (enseignants, étudiants).
- **OBJ-06** : Fournir un tableau de bord en temps réel adapté à chaque rôle.
- **OBJ-07** : Produire des statistiques et des exports de données.
- **OBJ-08** : Envoyer des notifications internes aux acteurs concernés par un changement de statut.

### 3.2 Objectifs Secondaires

- Permettre la génération de brouillons de conventions à partir des courriers validés.
- Gérer la signature électronique des conventions.
- Archiver automatiquement les dossiers clôturés.
- Conserver un journal complet des actions (logs) pour l'administrateur.

---

## 4. Périmètre Fonctionnel

### 4.1 Modules dans le Périmètre

| Module | Description |
|--------|-------------|
| **Authentification** | Connexion, gestion de session, profil utilisateur |
| **Courriers** | Enregistrement, circuit de validation, archivage |
| **Partenaires** | Fiche partenaire, historique, conventions liées |
| **Conventions** | Création, circuit de validation, signature électronique |
| **Rendez-vous** | Planification, rapports d'entretien |
| **Mobilités** | Suivi des déplacements entrants/sortants |
| **Activités** | Activités liées à une convention |
| **Notifications** | Alertes internes en temps réel |
| **Statistiques** | Tableaux de bord et graphiques |
| **Archives** | Consultation des dossiers archivés |
| **Administration** | Gestion des utilisateurs et des logs |

### 4.2 Hors Périmètre

- Gestion financière et comptabilité.
- Messagerie externe (email institutionnel).
- Portail étudiant public.
- Intégration ERP ou SIRH.

---

## 5. Acteurs et Rôles

### 5.1 Description des Acteurs

| Rôle | Identifiant système | Description |
|------|---------------------|-------------|
| **Secrétariat** | `secretariat` | Responsable de la réception et de l'enregistrement des courriers. Premier maillon du circuit. |
| **Directrice SREC** | `directrice` | Prend en charge les dossiers, planifie les rendez-vous, soumet aux instances supérieures. |
| **Recteur** | `recteur` | Décision finale sur les dossiers de partenariat et de convention. Peut valider ou rejeter. |
| **Administrateur** | `admin` | Accès complet au système : gestion des utilisateurs, consultation des logs, toutes les actions. |

### 5.2 Profils Utilisateur

Chaque utilisateur possède les attributs suivants :

| Attribut | Type | Obligatoire |
|----------|------|-------------|
| `name` | Texte | Oui |
| `email` | Email unique | Oui |
| `password` | Hash bcrypt | Oui |
| `telephone` | Texte | Non |
| `fonction` | Texte | Non |
| `service` | Texte | Non |
| `avatar` | Fichier image | Non |
| `actif` | Booléen | Oui |
| `role` | Spatie Permission | Oui |

### 5.3 Dashboard par Rôle

| Rôle | URL Dashboard | Contenu |
|------|---------------|---------|
| `admin` | `/dashboard` | Vue globale de tous les modules |
| `directrice` | `/dashboard` | Courriers en attente, RDV, conventions |
| `recteur` | `/dashboard/recteur` | Dossiers soumis, conventions à valider |
| `secretariat` | `/dashboard/secretariat` | File des courriers entrants |

---

## 6. Matrice des Permissions

### 6.1 Module Courriers

| Action | secretariat | directrice | recteur | admin |
|--------|:-----------:|:----------:|:-------:|:-----:|
| Créer un courrier | ✅ | ❌ | ❌ | ✅ |
| Modifier un courrier | ✅ | ❌ | ❌ | ✅ |
| Consulter la liste | ✅ | ✅ | ✅ | ✅ |
| Voir le détail | ✅ | ✅ | ✅ | ✅ |
| Changer le statut | ❌ | ✅ | ✅ | ✅ |
| Archiver | ❌ | ✅ | ❌ | ✅ |
| Exporter CSV | ✅ | ✅ | ✅ | ✅ |

### 6.2 Module Partenaires

| Action | secretariat | directrice | recteur | admin |
|--------|:-----------:|:----------:|:-------:|:-----:|
| Créer | ❌ | ✅ | ❌ | ✅ |
| Modifier | ❌ | ✅ | ❌ | ✅ |
| Consulter | ✅ | ✅ | ✅ | ✅ |

### 6.3 Module Conventions

| Action | secretariat | directrice | recteur | admin |
|--------|:-----------:|:----------:|:-------:|:-----:|
| Créer / Modifier | ❌ | ✅ | ❌ | ✅ |
| Consulter | ✅ | ✅ | ✅ | ✅ |
| Changer le statut | ❌ | ✅ | ✅ | ✅ |
| Signer électroniquement | ❌ | ✅ | ✅ | ✅ |
| Générer brouillon | ❌ | ✅ | ❌ | ✅ |

### 6.4 Module Rendez-vous

| Action | secretariat | directrice | recteur | admin |
|--------|:-----------:|:----------:|:-------:|:-----:|
| Planifier / Modifier | ✅ | ✅ | ❌ | ✅ |
| Consulter | ✅ | ✅ | ❌ | ✅ |
| Soumettre un rapport | ❌ | ✅ | ❌ | ✅ |

### 6.5 Module Mobilités

| Action | secretariat | directrice | recteur | admin |
|--------|:-----------:|:----------:|:-------:|:-----:|
| Créer / Modifier / Supprimer | ❌ | ✅ | ❌ | ✅ |
| Consulter | ❌ | ✅ | ✅ | ✅ |

### 6.6 Modules Réservés

| Module | Rôles autorisés |
|--------|----------------|
| Statistiques | `admin`, `directrice` |
| Archives | `admin`, `directrice`, `secretariat` |
| Gestion Utilisateurs | `admin` |
| Journal des Logs | `admin` |

---

## 7. Modules Fonctionnels Détaillés

### 7.1 Module Authentification

**Fonctionnalités :**
- Connexion par email / mot de passe.
- Déconnexion.
- Réinitialisation de mot de passe par email.
- Gestion du profil : nom, email, téléphone, avatar, mot de passe.
- Suppression du compte (avec confirmation).
- Redirection automatique vers le tableau de bord approprié selon le rôle.
- Avatar généré automatiquement via `ui-avatars.com` si aucune photo n'est fournie.

---

### 7.2 Module Courriers

#### 7.2.1 Enregistrement d'un Courrier

Un courrier est la pièce maîtresse du système. Il est créé par le **Secrétariat** et déclenche un circuit de traitement basé sur son **type**.

**Champs d'un courrier :**

| Champ | Type | Description |
|-------|------|-------------|
| `numero` | Auto-généré | Format : `SREC-{ANNÉE}-{SEQ}` (ex : `SREC-2026-001`) |
| `objet` | Texte | Objet du courrier |
| `type` | Enum | `demande_partenariat`, `demande_convention`, `rendez_vous`, `invitation`, `information` |
| `expediteur` | Texte | Nom de l'organisme expéditeur |
| `destinataire` | Texte | Destinataire du courrier |
| `date_courrier` | Date | Date figurant sur le courrier |
| `piece_jointe` | Fichier (PDF) | Document scanné du courrier |
| `observations` | Texte libre | Notes internes |
| `statut` | Enum | Voir Machine à États |
| `archive` | Booléen | Si le dossier est clôturé |

#### 7.2.2 Types de Courriers et Circuits

| Type | Circuit de traitement |
|------|-----------------------|
| `demande_partenariat` | Secrétariat → Directrice → (RDV → Rapport) → Recteur → Validation/Rejet → Partenaire + Convention |
| `demande_convention` | Secrétariat → Directrice → (Consultation projet) → Recteur → Validation/Rejet |
| `rendez_vous` | Secrétariat → Directrice → (RDV) → Clôture |
| `invitation` | Secrétariat → Directrice → (Classer ou Transmettre Recteur) |
| `information` | Secrétariat → Directrice → Classer |

#### 7.2.3 Machine à États du Courrier

| Statut | Label affiché | Couleur |
|--------|---------------|---------|
| `soumis_directrice` | Chez la Directrice | Jaune |
| `examine_directrice` | En cours de traitement | Orange |
| `rdv_planifie` | RDV planifié | Orange |
| `entretien_realise` | Entretien réalisé | Violet |
| `soumis_recteur` | Chez le Recteur | Jaune |
| `analyse_recteur` | En cours d'analyse | Violet |
| `valide` | Validé | Vert |
| `rejete` | Rejeté | Rouge |
| `archive` | Archivé | Gris |

#### 7.2.4 Historique des Actions

Chaque changement de statut est enregistré dans la table `historiques` avec :
- L'ancien statut
- Le nouveau statut
- L'auteur de l'action
- La date/heure
- Un commentaire optionnel

---

### 7.3 Module Partenaires

**Description :** Un partenaire est un organisme tiers (université, ONG, ambassade, entreprise…) avec lequel l'UGANC entretient ou envisage une relation de coopération.

**Champs principaux :**

| Champ | Description |
|-------|-------------|
| `nom` | Nom complet de l'organisme |
| `sigle` | Abréviation (ex : UM pour Université de Montréal) |
| `logo` | Fichier image du logo |
| `type` | `universite`, `ong`, `ambassade`, `organisation_internationale`, `entreprise`, `autre` |
| `nature` | `national` ou `international` |
| `pays`, `ville`, `adresse` | Localisation |
| `site_web`, `email`, `telephone` | Coordonnées |
| `contact_nom`, `contact_fonction`, `contact_email`, `contact_telephone` | Personne de contact |
| `statut` | `actif`, `inactif` |
| `notes` | Observations internes |

**Fonctionnalités :**
- Création à partir d'un courrier validé (liaison automatique).
- Consultation de toutes les conventions liées.
- Filtrage par type, nature, pays, statut.

---

### 7.4 Module Conventions

**Description :** Une convention est un accord formel entre l'UGANC et un partenaire, généré à la suite de la validation d'un courrier de partenariat ou de convention.

**Champs principaux :**

| Champ | Description |
|-------|-------------|
| `reference` | Auto-générée : `CONV-{ANNÉE}-{SEQ}` |
| `intitule` | Titre de la convention |
| `type` | Type d'accord (cadre, spécifique, etc.) |
| `date_signature` | Date de signature prévue |
| `date_debut`, `date_fin` | Durée de validité |
| `reconductible` | Booléen |
| `statut` | `brouillon`, `soumise_directrice`, `soumise_recteur`, `approuvee`, `rejetee`, `revision`, `signee`, `expiree`, `archive` |
| `document_pdf` | Fichier de la convention |
| `signature_token` | Token pour signature électronique |

**Circuit de validation :**
```
brouillon → soumise_directrice → soumise_recteur → approuvee/rejetee → signee → archive
```

**Fonctionnalités :**
- Génération d'un brouillon à partir d'un courrier validé.
- Signature électronique par token sécurisé.
- Alerte d'expiration si `date_fin` passée et statut `signee`.
- Suivi des activités et mobilités rattachées.

---

### 7.5 Module Rendez-vous

**Description :** Un rendez-vous est planifié par la Directrice ou le Secrétariat dans le cadre du traitement d'un courrier de type `demande_partenariat` ou `rendez_vous`.

**Champs :**

| Champ | Description |
|-------|-------------|
| `date_heure` | Date et heure du RDV |
| `lieu` | Lieu du rendez-vous |
| `ordre_du_jour` | Sujets à aborder |
| `notes` | Notes préparatoires |
| `statut` | `planifie` ou `realise` |

**Rapport d'entretien :**
- Soumis par la Directrice après le rendez-vous.
- Peut inclure un fichier PDF.
- Lu obligatoirement par le Recteur avant toute décision finale.

---

### 7.6 Module Mobilités

**Description :** Suivi des déplacements des personnels et étudiants dans le cadre des accords de coopération.

**Champs :**

| Champ | Description |
|-------|-------------|
| `type` | `enseignant_sortant`, `etudiant_sortant`, `enseignant_entrant`, `etudiant_entrant` |
| `nom_beneficiaire` | Nom de la personne |
| `destination` | Pays / Établissement |
| `date_debut`, `date_fin` | Période de mobilité |
| `convention_id` | Convention rattachée |
| `statut` | `en_cours`, `termine`, `annule` |

---

### 7.7 Module Notifications

- Notification interne créée automatiquement à chaque changement de statut.
- Destinataire déterminé par le rôle impliqué dans la prochaine étape.
- Interface : cloche en haut de la page avec badge du nombre de non-lues.
- Actions : marquer comme lue (unitaire ou tout lire).

---

### 7.8 Module Statistiques

**Accessible :** `admin`, `directrice`

**Indicateurs affichés :**
- Nombre total de courriers par type et par statut.
- Évolution mensuelle des courriers reçus.
- Nombre de partenaires actifs (nationaux / internationaux).
- Nombre de conventions actives / expirées.
- Mobilités en cours.
- Taux de traitement des courriers.

**Format :** Graphiques en barres, courbes et camemberts via `Recharts`.

---

### 7.9 Module Archives

- Liste de tous les courriers et conventions archivés.
- Filtrage par période, type, statut de clôture.
- Consultation en lecture seule.

---

### 7.10 Module Administration

**Accessible :** `admin` uniquement

**Fonctionnalités :**
- CRUD complet des utilisateurs (sans affichage de la page de détail).
- Activation / désactivation d'un compte.
- Attribution de rôle (Secrétariat, Directrice, Recteur, Admin).
- Consultation du journal des logs (toutes les actions du système).

---

## 8. Diagrammes UML

### 8.1 Diagramme de Cas d'Utilisation

```mermaid
graph TD
    S((Secrétariat))
    D((Directrice))
    R((Recteur))
    A((Administrateur))

    S -->|Crée, Modifie| UC1[Gérer un Courrier]
    S -->|Consulte| UC2[Voir la liste des Courriers]
    S -->|Planifie| UC3[Planifier un RDV]
    S -->|Consulte| UC4[Archives]

    D -->|Consulte| UC2
    D -->|Prend en charge| UC5[Traiter un Courrier]
    D -->|Soumet au Recteur| UC6[Changer le Statut]
    D -->|Planifie, Rédige| UC3
    D -->|Soumet rapport| UC7[Gérer Rapport Entretien]
    D -->|Crée, Modifie| UC8[Gérer Partenaires]
    D -->|Génère, Soumet| UC9[Gérer Conventions]
    D -->|Consulte| UC10[Statistiques]
    D -->|Gère| UC11[Mobilités]

    R -->|Consulte| UC2
    R -->|Valide ou Rejette| UC12[Décision Finale]
    R -->|Consulte| UC13[Rapport RDV]
    R -->|Consulte| UC14[Conventions à Signer]
    R -->|Signe| UC15[Signature Convention]

    A --> UC1
    A --> UC2
    A --> UC5
    A --> UC6
    A --> UC8
    A --> UC9
    A --> UC10
    A --> UC11
    A --> UC16[Gérer Utilisateurs]
    A --> UC17[Consulter Logs]
```

---

### 8.2 Diagramme de Classes

```mermaid
classDiagram
    class User {
        +int id
        +string name
        +string email
        +string password
        +string telephone
        +string fonction
        +string service
        +string avatar
        +boolean actif
        +getRoleDisplayAttribute()
        +getAvatarUrlAttribute()
        +getDashboardRouteAttribute()
        +estDirectrice() bool
        +estRecteur() bool
        +estSecretariat() bool
        +estAdmin() bool
    }

    class Courrier {
        +int id
        +string numero
        +string objet
        +string type
        +string expediteur
        +string destinataire
        +date date_courrier
        +string piece_jointe
        +string observations
        +string statut
        +boolean archive
        +datetime date_archivage
        +genererNumero() string
        +getStatutLabelAttribute() string
        +getStatutColorAttribute() string
        +scopeActifs()
        +scopeArchives()
        +scopeEnAttente()
    }

    class Partenaire {
        +int id
        +int courrier_id
        +string nom
        +string sigle
        +string logo
        +string type
        +string nature
        +string pays
        +string ville
        +string adresse
        +string email
        +string telephone
        +string contact_nom
        +string statut
        +getNomCompletAttribute() string
        +getTypeLabelAttribute() string
        +getLogoUrlAttribute() string
    }

    class Convention {
        +int id
        +int partenaire_id
        +int courrier_id
        +string reference
        +string intitule
        +string type
        +date date_signature
        +date date_debut
        +date date_fin
        +boolean reconductible
        +string statut
        +string document_pdf
        +string signature_token
        +genererReference() string
        +getStatutLabelAttribute() string
        +getEstExpireAttribute() bool
    }

    class RendezVous {
        +int id
        +int courrier_id
        +datetime date_heure
        +string lieu
        +string ordre_du_jour
        +string notes
        +string statut
        +string type
    }

    class RapportEntretien {
        +int id
        +int rendez_vous_id
        +string contenu
        +string fichier_pdf
        +datetime created_at
    }

    class Historique {
        +int id
        +string entite_type
        +int entite_id
        +string statut_avant
        +string statut_apres
        +int user_id
        +string commentaire
        +datetime created_at
    }

    class Activite {
        +int id
        +int convention_id
        +string titre
        +string description
        +date date_debut
        +date date_fin
        +string statut
    }

    class Mobilite {
        +int id
        +int convention_id
        +string type
        +string nom_beneficiaire
        +string destination
        +date date_debut
        +date date_fin
        +string statut
    }

    class NotificationSrec {
        +int id
        +int destinataire_id
        +string titre
        +string message
        +string lien
        +boolean lue
        +datetime created_at
    }

    User "1" --> "0..*" Courrier : soumis_par
    User "1" --> "0..*" Courrier : pris_en_charge_par
    Courrier "1" --> "0..*" Partenaire
    Courrier "1" --> "0..*" Convention
    Courrier "1" --> "0..*" RendezVous
    Courrier "1" --> "0..*" Historique : morphMany
    Convention "1" --> "0..*" Historique : morphMany
    Convention "1" --> "0..*" Activite
    Convention "1" --> "0..*" Mobilite
    Partenaire "1" --> "0..*" Convention
    RendezVous "1" --> "0..1" RapportEntretien
    User "1" --> "0..*" NotificationSrec
```

---

### 8.3 Diagrammes de Séquence

#### 8.3.1 Séquence : Enregistrement et Traitement d'un Courrier de Partenariat

```mermaid
sequenceDiagram
    actor S as Secrétariat
    actor D as Directrice
    actor R as Recteur
    participant Sys as Système SREC

    S->>Sys: Créer courrier (type=demande_partenariat)
    Sys-->>Sys: Générer numéro SREC-2026-XXX
    Sys-->>Sys: Statut = soumis_directrice
    Sys-->>D: 🔔 Notification "Nouveau courrier"

    D->>Sys: Prendre en charge le courrier
    Sys-->>Sys: Statut = examine_directrice
    Sys-->>Sys: Enregistrer historique

    D->>Sys: Planifier un RDV
    Sys-->>Sys: Créer RendezVous (statut=planifie)
    Sys-->>Sys: Statut courrier = rdv_planifie

    D->>Sys: Marquer RDV comme réalisé
    Sys-->>Sys: RendezVous.statut = realise

    D->>Sys: Soumettre rapport d'entretien
    Sys-->>Sys: Créer RapportEntretien
    Sys-->>Sys: Statut courrier = entretien_realise

    D->>Sys: Soumettre au Recteur
    Sys-->>Sys: Statut = soumis_recteur
    Sys-->>R: 🔔 Notification "Dossier à valider"

    R->>Sys: Lire le rapport (obligatoire)
    Sys-->>Sys: Statut = analyse_recteur
    Sys-->>Sys: Enregistrer lecture

    R->>Sys: Valider le dossier
    Sys-->>Sys: Statut = valide
    Sys-->>D: 🔔 Notification "Dossier validé"

    D->>Sys: Créer le profil Partenaire
    Sys-->>Sys: Créer Partenaire (lié au courrier)

    D->>Sys: Générer brouillon Convention
    Sys-->>Sys: Créer Convention (statut=brouillon)
    Sys-->>Sys: Générer référence CONV-2026-XXX
```

---

#### 8.3.2 Séquence : Validation d'une Convention

```mermaid
sequenceDiagram
    actor D as Directrice
    actor R as Recteur
    participant Sys as Système SREC

    D->>Sys: Soumettre convention à la Directrice
    Sys-->>Sys: Statut = soumise_directrice

    D->>Sys: Soumettre au Recteur
    Sys-->>Sys: Statut = soumise_recteur
    Sys-->>R: 🔔 Notification

    R->>Sys: Lire la convention (PDF)
    R->>Sys: Approuver
    Sys-->>Sys: Statut = approuvee

    D->>Sys: Signer électroniquement
    Sys-->>Sys: Générer signature_token
    Sys-->>Sys: Statut = signee
    Sys-->>Sys: Enregistrer date_signature_electronique
```

---

#### 8.3.3 Séquence : Notification d'un Changement de Statut

```mermaid
sequenceDiagram
    actor U as Utilisateur (Directrice/Recteur)
    participant C as CourrierController
    participant M as Courrier Model
    participant H as Historique
    participant N as NotificationSrec
    participant DB as Base de données

    U->>C: POST /courriers/{id}/statut
    C->>M: Récupérer courrier
    M-->>C: Courrier
    C->>C: Vérifier rôle et transition valide
    C->>DB: Mettre à jour statut
    C->>H: Créer entrée historique
    C->>N: Créer notification pour prochains acteurs
    N-->>DB: INSERT notification
    C-->>U: Retour Inertia (redirect avec flash)
```

---

### 8.4 Diagramme d'États (Machine à États)

#### États du Courrier

```mermaid
stateDiagram-v2
    [*] --> soumis_directrice : Secrétariat crée le courrier

    soumis_directrice --> examine_directrice : Directrice prend en charge
    examine_directrice --> rdv_planifie : Directrice planifie un RDV (partenariat / rdv)
    examine_directrice --> soumis_recteur : Directrice soumet (convention / invitation)
    examine_directrice --> archive : Directrice classe (information / invitation)

    rdv_planifie --> entretien_realise : RDV marqué réalisé + rapport soumis
    entretien_realise --> soumis_recteur : Directrice soumet au Recteur (partenariat)
    entretien_realise --> archive : Directrice clôture (rendez_vous)

    soumis_recteur --> analyse_recteur : Recteur consulte le document
    analyse_recteur --> valide : Recteur valide
    analyse_recteur --> rejete : Recteur rejette

    valide --> archive : Archivage manuel (directrice / admin)
    rejete --> archive : Archivé automatiquement
```

#### États de la Convention

```mermaid
stateDiagram-v2
    [*] --> brouillon : Génération depuis courrier validé
    brouillon --> soumise_directrice : Directrice soumet
    soumise_directrice --> soumise_recteur : Directrice transmet au Recteur
    soumise_recteur --> approuvee : Recteur approuve
    soumise_recteur --> rejetee : Recteur rejette
    approuvee --> signee : Signature électronique
    signee --> expiree : Date de fin dépassée
    expiree --> archive : Archivage
    rejetee --> revision : Demande de révision
    revision --> soumise_directrice : Resoumission
```

---

## 9. Modèle de Données

### 9.1 Tables Principales

#### `users`
| Colonne | Type | Contrainte |
|---------|------|------------|
| `id` | BIGINT | PK, Auto-increment |
| `name` | VARCHAR(255) | NOT NULL |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL |
| `password` | VARCHAR(255) | NOT NULL |
| `telephone` | VARCHAR(50) | NULL |
| `fonction` | VARCHAR(255) | NULL |
| `service` | VARCHAR(255) | NULL |
| `avatar` | VARCHAR(255) | NULL |
| `actif` | BOOLEAN | DEFAULT TRUE |
| `email_verified_at` | TIMESTAMP | NULL |
| `remember_token` | VARCHAR(100) | NULL |
| `created_at`, `updated_at` | TIMESTAMP | |

#### `courriers`
| Colonne | Type | Contrainte |
|---------|------|------------|
| `id` | BIGINT | PK |
| `numero` | VARCHAR(20) | UNIQUE, NOT NULL |
| `objet` | TEXT | NOT NULL |
| `type` | ENUM | NOT NULL |
| `expediteur` | VARCHAR(255) | NOT NULL |
| `destinataire` | VARCHAR(255) | NOT NULL |
| `date_courrier` | DATE | NOT NULL |
| `piece_jointe` | VARCHAR(255) | NULL |
| `observations` | TEXT | NULL |
| `statut` | ENUM | DEFAULT 'soumis_directrice' |
| `soumis_par` | FK → users | NOT NULL |
| `pris_en_charge_par` | FK → users | NULL |
| `archive` | BOOLEAN | DEFAULT FALSE |
| `date_archivage` | DATETIME | NULL |
| `deleted_at` | TIMESTAMP | Soft delete |

#### `partenaires`
| Colonne | Type |
|---------|------|
| `id` | BIGINT PK |
| `courrier_id` | FK → courriers |
| `nom`, `sigle` | VARCHAR |
| `logo` | VARCHAR (path) |
| `type`, `nature` | ENUM / VARCHAR |
| `pays`, `ville`, `adresse` | VARCHAR |
| `site_web`, `email`, `telephone` | VARCHAR |
| `contact_nom`, `contact_fonction`, `contact_email`, `contact_telephone` | VARCHAR |
| `statut` | ENUM (`actif`, `inactif`) |
| `notes` | TEXT |
| `deleted_at` | TIMESTAMP |

#### `conventions`
| Colonne | Type |
|---------|------|
| `id` | BIGINT PK |
| `partenaire_id` | FK → partenaires |
| `courrier_id` | FK → courriers |
| `reference` | VARCHAR UNIQUE |
| `intitule`, `type` | VARCHAR / TEXT |
| `date_signature`, `date_debut`, `date_fin` | DATE |
| `reconductible` | BOOLEAN |
| `statut` | ENUM |
| `document_pdf` | VARCHAR |
| `creee_par`, `soumise_par`, `decidee_par`, `signe_par` | FK → users |
| `motif_rejet`, `observations` | TEXT |
| `archive` | BOOLEAN |
| `date_signature_electronique` | DATETIME |
| `signature_token` | VARCHAR |
| `deleted_at` | TIMESTAMP |

#### `rendez_vous`
| Colonne | Type |
|---------|------|
| `id` | BIGINT PK |
| `courrier_id` | FK → courriers |
| `date_heure` | DATETIME |
| `lieu`, `ordre_du_jour`, `notes` | TEXT |
| `statut` | ENUM (`planifie`, `realise`) |
| `type` | VARCHAR |

#### `rapport_entretiens`
| Colonne | Type |
|---------|------|
| `id` | BIGINT PK |
| `rendez_vous_id` | FK → rendez_vous |
| `contenu` | TEXT |
| `fichier_pdf` | VARCHAR |

#### `historiques`
| Colonne | Type |
|---------|------|
| `id` | BIGINT PK |
| `entite_type` | VARCHAR (polymorphique) |
| `entite_id` | BIGINT (polymorphique) |
| `statut_avant` | VARCHAR |
| `statut_apres` | VARCHAR |
| `user_id` | FK → users |
| `commentaire` | TEXT |
| `created_at` | TIMESTAMP |

#### `notifications_srec`
| Colonne | Type |
|---------|------|
| `id` | BIGINT PK |
| `destinataire_id` | FK → users |
| `titre` | VARCHAR |
| `message` | TEXT |
| `lien` | VARCHAR |
| `lue` | BOOLEAN DEFAULT FALSE |

#### `mobilites`
| Colonne | Type |
|---------|------|
| `id` | BIGINT PK |
| `convention_id` | FK → conventions |
| `type` | ENUM |
| `nom_beneficiaire` | VARCHAR |
| `destination` | VARCHAR |
| `date_debut`, `date_fin` | DATE |
| `statut` | ENUM |

#### `activites`
| Colonne | Type |
|---------|------|
| `id` | BIGINT PK |
| `convention_id` | FK → conventions |
| `titre`, `description` | VARCHAR / TEXT |
| `date_debut`, `date_fin` | DATE |
| `statut` | VARCHAR |

### 9.2 Tables de Gestion des Rôles (Spatie Permission)

- `roles` : Rôles du système
- `permissions` : Permissions déclaratives
- `model_has_roles` : Attribution rôle → utilisateur
- `model_has_permissions` : Attribution permission → utilisateur
- `role_has_permissions` : Permissions par rôle

---

## 10. Architecture Technique

### 10.1 Stack Technique

| Couche | Technologie | Version |
|--------|-------------|---------|
| **Backend** | PHP / Laravel | 11.x |
| **Frontend** | React.js via Inertia.js | 18.x |
| **Build** | Vite | 5.x |
| **Styles** | Tailwind CSS | 3.x |
| **Icônes** | Lucide React | latest |
| **Graphiques** | Recharts | 2.x |
| **Base de données** | MySQL (prod) / SQLite (dev) | 8.x |
| **Gestion des rôles** | Spatie Laravel Permission | 6.x |
| **Stockage fichiers** | Laravel Storage (local/S3) | - |
| **Authentification** | Laravel Breeze (session) | - |

### 10.2 Architecture Générale

```
┌─────────────────────────────────────────┐
│           Navigateur (Client)           │
│        React SPA (Inertia.js)           │
└────────────────────┬────────────────────┘
                     │ HTTPS / Inertia Protocol
┌────────────────────▼────────────────────┐
│              Laravel 11                  │
│  ┌──────────┐  ┌──────────┐            │
│  │  Routes  │  │Middleware│            │
│  └────┬─────┘  └────┬─────┘            │
│       │              │ Auth + Roles      │
│  ┌────▼──────────────▼──────┐          │
│  │       Controllers         │          │
│  └────────────┬──────────────┘          │
│               │                          │
│  ┌────────────▼──────────────┐          │
│  │    Models / Eloquent ORM   │          │
│  │ + Spatie Permission        │          │
│  └────────────┬──────────────┘          │
│               │                          │
│  ┌────────────▼──────────────┐          │
│  │  Base de données MySQL     │          │
│  └───────────────────────────┘          │
└─────────────────────────────────────────┘
```

### 10.3 Conventions de Nommage

| Élément | Convention | Exemple |
|---------|-----------|---------|
| Controllers | PascalCase + `Controller` | `CourrierController` |
| Models | PascalCase | `Courrier`, `Partenaire` |
| Routes | kebab-case | `courriers`, `rendez-vous` |
| Composants React | PascalCase | `SectionCard`, `InfoPill` |
| Pages Inertia | `Pages/{Module}/{Action}.jsx` | `Pages/Courriers/Show.jsx` |
| CSS classes | Tailwind utility-first | `bg-slate-900`, `text-srec-400` |

### 10.4 Couleurs SREC (Design System)

La palette SREC est définie dans `tailwind.config.js` :

```js
srec: {
  100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc',
  400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7',
  700: '#0369a1', 800: '#075985', 900: '#0c4a6e',
}
```

### 10.5 Structure des Dossiers Frontend

```
resources/js/
├── Components/
│   ├── Ui.jsx          ← SectionCard, Timeline, StatusBadge, ConfirmModal…
│   ├── AppLayout.jsx
│   └── …
├── Layouts/
│   └── AppLayout.jsx
└── Pages/
    ├── Courriers/
    │   ├── Index.jsx
    │   ├── Show.jsx
    │   ├── Create.jsx
    │   ├── Edit.jsx
    │   └── Partials/
    │       ├── TransitionModal.jsx
    │       ├── CreateRdvModal.jsx
    │       ├── CreateRapportModal.jsx
    │       ├── RapportViewModal.jsx
    │       └── DocumentViewModal.jsx
    ├── Partenaires/
    ├── Conventions/
    ├── RendezVous/
    ├── Mobilites/
    ├── Statistiques/
    ├── Archives/
    ├── Notifications/
    ├── Admin/
    ├── Users/
    ├── Dashboard/
    ├── Profile/
    └── Auth/
```

---

## 11. Interfaces Utilisateur

### 11.1 Principes de Design

| Principe | Description |
|----------|-------------|
| **Glassmorphism** | Cartes avec `backdrop-blur`, bordures semi-transparentes |
| **Dark Mode natif** | Fond `slate-900`, texte `slate-100/300/500` |
| **Typographie** | Police `Inter` (Google Fonts), tailles cohérentes |
| **Micro-animations** | Transitions sur hover, fade-in des cartes |
| **Responsive** | Mobile-first, breakpoints `sm/md/lg` |
| **Accessibilité** | ARIA labels, IDs uniques, heading hierarchy |

### 11.2 Pages Principales

| Page | Route | Description |
|------|-------|-------------|
| Accueil | `/` | Redirection vers `/login` |
| Connexion | `/login` | Formulaire d'authentification |
| Dashboard | `/dashboard` | Vue globale selon rôle |
| Liste Courriers | `/courriers` | Table filtrée + pagination |
| Détail Courrier | `/courriers/{id}` | Infos + Historique côte à côte |
| Nouveau Courrier | `/courriers/create` | Formulaire de saisie |
| Liste Partenaires | `/partenaires` | Grille de partenaires |
| Détail Partenaire | `/partenaires/{id}` | Fiche complète + conventions |
| Conventions | `/conventions` | Liste et détail |
| Statistiques | `/statistiques` | Graphiques et KPIs |
| Archives | `/archives` | Dossiers clôturés |
| Profil | `/profile` | Infos personnelles |
| Administration | `/users` | CRUD utilisateurs |
| Logs | `/logs` | Journal des activités |

### 11.3 Composants UI Partagés

| Composant | Usage |
|-----------|-------|
| `SectionCard` | Carte avec titre, icône et accent couleur |
| `StatusBadge` | Badge coloré selon le statut |
| `Timeline` | Historique des actions chronologique |
| `InfoPill` | Ligne label + valeur avec icône |
| `ConfirmModal` | Modal de confirmation d'action critique |
| `TransitionModal` | Formulaire de changement de statut |
| `DocumentViewModal` | Lecteur PDF intégré |

---

## 12. Sécurité et Authentification

### 12.1 Authentification

- Basée sur les **sessions Laravel** (cookies httpOnly, CSRF protection).
- Déconnexion automatique après inactivité.
- Vérification email optionnelle (`email_verified_at`).
- Hachage des mots de passe via `bcrypt`.

### 12.2 Autorisation

- Basée sur **Spatie Laravel Permission** (RBAC).
- Contrôle d'accès au niveau des **routes** (middleware `role:`).
- Contrôle d'accès au niveau des **contrôleurs** via `authorize()` ou guards.
- Les actions de changement de statut vérifient la cohérence de la machine à états côté serveur.

### 12.3 Sécurité des Fichiers

- Les fichiers uploadés (PDF, images) sont stockés dans `storage/app/private`.
- Accessibles uniquement via des routes authentifiées.
- Validation MIME type et taille côté serveur.

### 12.4 Protection CSRF

- Activée par défaut via Laravel (token CSRF sur tous les formulaires).
- Inertia.js gère automatiquement le header `X-CSRF-TOKEN`.

### 12.5 Soft Deletes

- Les entités principales (`Courrier`, `Partenaire`, `Convention`, `Mobilite`) utilisent le **Soft Delete** de Laravel.
- Les enregistrements ne sont jamais physiquement supprimés, sauf action d'un administrateur.

---

## 13. Exigences Non Fonctionnelles

| Catégorie | Exigence |
|-----------|----------|
| **Performance** | Temps de réponse < 500 ms pour 95% des requêtes |
| **Disponibilité** | Uptime ≥ 99% en heures ouvrables |
| **Scalabilité** | Support de 50 utilisateurs simultanés sans dégradation |
| **Maintenabilité** | Code documenté, conventions de nommage respectées |
| **Portabilité** | Compatible Chrome, Firefox, Edge (dernières 2 versions) |
| **Sauvegarde** | Backup quotidien de la base de données |
| **Logs** | Toutes les actions sensibles enregistrées dans la table `logs` |
| **Responsive** | Accessible sur tablette et smartphone |

---

## 14. Plan de Développement

### 14.1 Phases

| Phase | Livrable | Durée estimée |
|-------|----------|---------------|
| **Phase 1** – Fondations | Auth, gestion utilisateurs, layout, design system | 1 semaine |
| **Phase 2** – Courriers | CRUD courriers, machine à états, historique | 2 semaines |
| **Phase 3** – Partenaires & Conventions | Fiches partenaires, circuits conventions | 2 semaines |
| **Phase 4** – RDV & Mobilités | Rendez-vous, rapports, mobilités | 1 semaine |
| **Phase 5** – Notifications | Système de notification interne | 3 jours |
| **Phase 6** – Statistiques & Archives | Tableaux de bord, graphiques, archives | 1 semaine |
| **Phase 7** – Finalisation | Tests, corrections, déploiement | 1 semaine |

### 14.2 Ordre de Priorité des Fonctionnalités

| Priorité | Module |
|----------|--------|
| 🔴 Critique | Auth, Courriers, Machine à états |
| 🟠 Haute | Partenaires, Conventions, Historique |
| 🟡 Moyenne | RDV, Rapports, Notifications |
| 🟢 Normale | Mobilités, Statistiques, Archives |
| 🔵 Basse | Logs, Export CSV, Signature électronique |

### 14.3 Livrables Techniques

- [ ] Migrations et seeders de la base de données
- [ ] Modèles Eloquent avec relations et accessors
- [ ] Contrôleurs avec validation des formulaires (Form Requests)
- [ ] Routes protégées par middleware de rôle
- [ ] Pages React / Inertia pour chaque module
- [ ] Composants UI partagés (`Ui.jsx`)
- [ ] Design system Tailwind (couleurs SREC, typographie)
- [ ] Tests unitaires (PHPUnit) pour les modèles et contrôleurs
- [ ] Documentation technique (README)

---

## 15. Glossaire

| Terme | Définition |
|-------|------------|
| **SREC** | Service des Relations Extérieures et de la Coopération |
| **UGANC** | Université Gamal Abdel Nasser de Conakry |
| **Courrier** | Document administratif reçu ou émis par le SREC |
| **Partenaire** | Organisme tiers engagé ou potentiellement engagé dans un accord avec l'UGANC |
| **Convention** | Accord formel signé entre l'UGANC et un partenaire |
| **Mobilité** | Déplacement d'un enseignant ou étudiant dans le cadre d'un accord |
| **Machine à états** | Automate définissant les transitions autorisées entre les statuts d'un courrier ou d'une convention |
| **Historique** | Journal chronologique des changements de statut d'un dossier |
| **Inertia.js** | Protocole permettant d'utiliser React comme frontend d'une application Laravel sans API REST séparée |
| **Soft Delete** | Suppression logique : l'enregistrement est marqué comme supprimé mais reste en base |
| **RBAC** | Role-Based Access Control — Contrôle d'accès basé sur les rôles |
| **SPA** | Single Page Application — L'application charge une seule page HTML et navigue dynamiquement |

---

*Document établi par l'équipe de développement SREC-UGANC — Juin 2026.*  
*Ce cahier des charges est un document vivant, susceptible d'être mis à jour à mesure que le projet évolue.*
