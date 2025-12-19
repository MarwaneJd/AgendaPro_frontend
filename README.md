# AgendaPro Frontend

Application Angular moderne pour la gestion de rendez-vous professionnels.

## 🛠️ Technologies

- **Angular 19** (Standalone Components)
- **Angular Material** + **TailwindCSS**
- **FullCalendar** pour le calendrier
- **RxJS** pour la programmation réactive
- **PWA** ready

## 🚀 Installation

### Prérequis
- Node.js 20+
- npm 10+

### Installation

```bash
cd agenda-pro
npm install
```

### Configuration

Modifier `src/environments/environment.ts` :
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

### Lancement

```bash
npm start
# ou
ng serve
```

L'application démarre sur `http://localhost:4200`

## 📱 Fonctionnalités

### 🏠 Dashboard
- Vue d'ensemble des statistiques
- Accès rapide aux fonctionnalités
- Création de RDV en un clic

### 📅 Gestion des Rendez-vous
- **Liste** : Tableau avec modification/suppression
- **Calendrier** : Vue FullCalendar interactive
- Statuts : En attente, Validé, Annulé

### 👥 Gestion des Clients
- CRUD complet
- Recherche et filtrage

### 🤖 Chatbot IA
- Assistant de réservation intelligent
- Création automatique de RDV
- Bouton flottant sur toutes les pages

### 📹 Visioconférence
- Salle de visio WebRTC
- Vidéo local/remote

## 🏗️ Structure du projet

```
src/app/
├── core/
│   ├── guards/         # AuthGuard
│   ├── interceptors/   # JWT interceptor
│   ├── models/         # Interfaces TypeScript
│   └── services/       # Services HTTP
├── features/
│   ├── auth/           # Login, Register
│   ├── dashboard/      # Tableau de bord
│   ├── rendezvous/     # Liste, Calendrier, Dialog
│   ├── clients/        # Gestion clients
│   └── visio/          # Visioconférence
└── shared/
    ├── layout/         # Sidebar navigation
    └── chatbot/        # Composant chatbot IA
```

## 🎨 Design

- **Sidebar** latérale avec navigation
- **Dégradés** violet/indigo modernes
- **Cartes** avec effets de survol
- **Responsive** mobile-first

## 🧪 Tests

```bash
npm test
```

## 📦 Build Production

```bash
npm run build
```

Les fichiers sont générés dans `dist/agenda-pro/`

## 🔧 Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm start` | Serveur de développement |
| `npm run build` | Build production |
| `npm test` | Tests unitaires |
| `npm run lint` | Vérification du code |

## 📝 Variables d'environnement

| Variable | Description | Défaut |
|----------|-------------|--------|
| `apiUrl` | URL de l'API backend | `http://localhost:8080/api` |
