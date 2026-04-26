# VitalTrack — Modular Monolith API

API REST de suivi de constantes vitales pour patients chroniques, implémentée en **Modular Monolith** avec NestJS.

## Stack technique

| Outil | Rôle |
|-------|------|
| NestJS 10 | Framework |
| TypeScript strict | Langage |
| TypeORM + PostgreSQL | Persistance |
| `@nestjs/event-emitter` | Events inter-modules |
| `class-validator` | Validation des DTOs |
| `@nestjs/swagger` | Documentation API |
| Jest + Supertest | Tests unitaires & e2e |
| Docker Compose | Base de données locale |

---

## Démarrage rapide

### Prérequis

- Node.js 20+
- Docker & Docker Compose

### Installation

```bash
# 1. Cloner le dépôt
git clone <repo-url>
cd vitaltrack-modular-monolith

# 2. Installer les dépendances
npm install

# 3. Démarrer PostgreSQL
docker compose up -d

# 4. Lancer l'API en mode développement
npm run start:dev
```

L'API est disponible sur `http://localhost:3000`.  
La documentation Swagger est disponible sur `http://localhost:3000/api`.

### Variables d'environnement

Créer un fichier `.env` à la racine (non versionné) :

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=vitaltrack
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
PORT=3000
NODE_ENV=development
```

---

## Architecture

### Modular Monolith — règle fondamentale

Chaque module est une **bounded context** isolée. Un module n'importe **jamais** les entités, repositories ou services internes d'un autre module directement.

La communication inter-modules se fait **uniquement** via :
1. Le **barrel `index.ts`** du module (service public pour les appels synchrones)
2. Des **domain events** via `EventEmitter2` (side-effects asynchrones)

### Structure d'un module

```
src/modules/<module>/
  application/
    commands/          # Use cases d'écriture (CQRS léger)
    queries/           # Use cases de lecture
    dtos/              # Input / Output DTOs
    events/            # Domain events émis
    listeners/         # Écouteurs d'events d'autres modules
  domain/
    entities/          # Entités domaine (pas les entités TypeORM)
    value-objects/     # Value Objects avec validation
    ports/             # Interfaces repository (IPatientRepository…)
    services/          # Services domaine
  infrastructure/
    persistence/
      entities/        # Entités TypeORM
      repositories/    # Implémentations concrètes des ports
  presentation/
    controllers/       # REST controllers
  <module>.module.ts
  index.ts             # Barrel — seul fichier importable par les autres modules
```

### Modules

| Module | Responsabilité |
|--------|---------------|
| `patient` | Identité et profil médical du patient |
| `practitioner` | Médecins et spécialités |
| `measurement` | Soumission et stockage des constantes vitales |
| `alert` | Évaluation des seuils et création d'alertes médicales |
| `notification` | Envoi de notifications (simulées) aux patients |
| `report` | Génération de rapports mensuels de synthèse |

---

## Flux event-driven

```
POST /measurements
  → SubmitMeasurementHandler
    → PatientPublicService.findById()        ← cross-module via index.ts
    → Persist Measurement
    → emit « measurement.recorded »
        → Alert: EvaluateMeasurementHandler
            → AlertThresholdService.evaluate()
            → Persist Alert (si seuil dépassé)
            → emit « alert.triggered »
                → Notification: SendAlertNotificationHandler
                    → PatientPublicService.findById()
                    → Log + Persist Notification
```

---

## API REST

### Patient

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `POST` | `/patients` | Enregistrer un patient |
| `GET` | `/patients` | Lister les patients (paginé) |
| `GET` | `/patients/:id` | Récupérer un patient par ID |

### Practitioner

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `POST` | `/practitioners` | Enregistrer un médecin |
| `GET` | `/practitioners/:id` | Récupérer un médecin par ID |

### Measurement

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `POST` | `/measurements` | Soumettre une constante vitale |
| `GET` | `/patients/:id/measurements` | Historique des mesures (filtrable par type et période) |

### Alert

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/patients/:id/alerts` | Lister les alertes `PENDING` d'un patient |
| `PATCH` | `/alerts/:id/acknowledge` | Acquitter une alerte |

### Notification

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/notifications/:recipientId` | Historique des notifications |

### Report

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `POST` | `/reports/generate` | Générer un rapport mensuel |
| `GET` | `/patients/:id/reports/:year/:month` | Récupérer un rapport |

---

## Domaine

### Value Objects

| Value Object | Module | Validation |
|-------------|--------|------------|
| `SSN` | patient | 15 chiffres exactement |
| `RPPS` | practitioner | 11 chiffres exactement |
| `VitalSign` | measurement | Valeur dans la plage physiologique du type |
| `MonthPeriod` | report | Année 2000–2100, mois 1–12 |

### Plages physiologiques (`VitalSign`)

| Type | Min | Max | Unité |
|------|-----|-----|-------|
| `BLOOD_GLUCOSE` | 0.5 | 5.0 | g/L |
| `BLOOD_PRESSURE_SYSTOLIC` | 60 | 250 | mmHg |
| `BLOOD_PRESSURE_DIASTOLIC` | 40 | 150 | mmHg |
| `HEART_RATE` | 30 | 250 | bpm |
| `WEIGHT` | 20 | 300 | kg |
| `OXYGEN_SATURATION` | 50 | 100 | % |

### Seuils d'alerte

| Type | WARNING_LOW | CRITICAL_LOW | WARNING_HIGH | CRITICAL_HIGH |
|------|-------------|--------------|--------------|---------------|
| `BLOOD_GLUCOSE` | 0.7 g/L | 0.6 g/L | 1.6 g/L | 1.8 g/L |
| `BLOOD_PRESSURE_SYSTOLIC` | — | — | 140 mmHg | 180 mmHg |
| `HEART_RATE` | 50 bpm | 40 bpm | 100 bpm | 130 bpm |
| `OXYGEN_SATURATION` | 94 % | 90 % | — | — |

---

## Tests

```bash
# Tests unitaires
npm test

# Tests unitaires avec couverture
npm run test:cov

# Tests e2e (nécessite PostgreSQL actif)
npm run test:e2e
```

### Couverture des tests unitaires

- `SSN` — validation 15 chiffres, cas limites
- `VitalSign` — plages physiologiques par type de mesure
- `AlertThresholdService` — tous les seuils d'alerte, cas normaux et cas limites

---

## Docker

```bash
# Démarrer PostgreSQL
docker compose up -d

# Vérifier l'état
docker compose ps

# Arrêter (données conservées)
docker compose stop

# Supprimer tout y compris les données
docker compose down -v
```

---

## Patterns démontrés

| Pattern | Implémentation |
|---------|---------------|
| Modular Monolith | Isolation stricte des 6 modules via `index.ts` |
| Clean Architecture | Séparation `domain` / `application` / `infrastructure` |
| Ports & Adapters | `IPatientRepository` → `TypeOrmPatientRepository` |
| CQRS léger | Commands et Queries séparés, pas de bus |
| Event-driven | `MeasurementRecordedEvent` → `Alert` → `Notification` |
| Value Objects | `SSN`, `RPPS`, `VitalSign`, `MonthPeriod` |
| Domain Services | `AlertThresholdService` encapsule la logique de seuils |
