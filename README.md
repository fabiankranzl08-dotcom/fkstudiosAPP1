# VideoPro Kundenportal

Professionelles PWA-Kundenportal für eine Videoproduktion.  
Gebaut mit **Next.js 15 · TypeScript · Tailwind CSS · MySQL · JWT · Web Push**.

---

## Projektstruktur

```
videopro-portal/
├── public/
│   ├── icons/                    # App-Icons (alle Größen)
│   ├── images/                   # Splash-Screens, Screenshots
│   ├── manifest.json             # PWA Manifest
│   └── sw-custom.js              # Custom Service Worker (Push)
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root Layout (Fonts, Metadata, PWA)
│   │   ├── page.tsx              # Root → Redirect
│   │   ├── auth/
│   │   │   ├── layout.tsx
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   └── forgot-password/page.tsx
│   │   ├── dashboard/
│   │   │   ├── layout.tsx        # Auth-Guard (Kunde)
│   │   │   ├── page.tsx          # Dashboard-Hauptseite
│   │   │   ├── projects/         # Projektliste + Detail
│   │   │   ├── notifications/    # Benachrichtigungen
│   │   │   └── settings/         # Einstellungen inkl. Push
│   │   ├── admin/
│   │   │   ├── layout.tsx        # Auth-Guard (Admin)
│   │   │   ├── page.tsx          # Admin-Übersicht
│   │   │   ├── customers/        # Kundenverwaltung
│   │   │   ├── projects/         # Projektverwaltung
│   │   │   └── notifications/    # Benachrichtigungen senden
│   │   └── api/
│   │       ├── auth/
│   │       │   ├── login/route.ts
│   │       │   ├── register/route.ts
│   │       │   └── logout/route.ts
│   │       ├── projects/route.ts
│   │       └── notifications/route.ts
│   ├── components/
│   │   ├── layout/AppShell.tsx   # Sidebar + Mobile Nav
│   │   ├── dashboard/
│   │   ├── project/
│   │   └── auth/
│   ├── lib/
│   │   ├── db.ts                 # MySQL Pool + helpers
│   │   ├── auth.ts               # JWT + bcrypt + cookies
│   │   └── push.ts               # Web Push (VAPID)
│   ├── hooks/                    # Custom React Hooks
│   ├── types/index.ts            # TypeScript Types
│   ├── styles/globals.css        # Tailwind + Design Tokens
│   └── middleware.ts             # Route Protection
├── schema.sql                    # Vollständiges DB-Schema
├── .env.example                  # Umgebungsvariablen Vorlage
├── next.config.js                # Next.js + PWA Config
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Datenbankarchitektur

```
users
  id, first_name, last_name, email, password_hash
  role (admin|customer), is_active
  reset_token, reset_token_expiry
  last_login, created_at, updated_at

projects
  id, user_id → users.id
  name, type, description
  status (11 Meilenstein-Stufen)
  progress_percent (0–100)
  price, contact_person
  admin_notes, customer_notes
  order_date, shoot_date, delivery_date
  created_at, updated_at

project_milestones
  id, project_id → projects.id
  milestone (enum), reached_at
  note, set_by → users.id (admin)

notification_settings
  id, user_id → users.id (UNIQUE)
  preference (off|push|email|push_email)
  push_subscription (JSON), email_verified

notifications
  id, user_id → users.id
  project_id → projects.id (nullable)
  title, message, type, is_read
  created_at

activity_log
  id, project_id, user_id
  action, old_value, new_value
  created_at
```

---

## Installation

### 1. Voraussetzungen

- **Node.js** ≥ 20.x
- **MySQL** ≥ 8.0 (oder MariaDB ≥ 10.6)
- **npm** ≥ 10.x

### 2. Projekt klonen / entpacken

```bash
cd /var/www
# Projekt-Dateien hier platzieren
cd videopro-portal
```

### 3. Abhängigkeiten installieren

```bash
npm install
```

### 4. Datenbank einrichten

```sql
-- In MySQL einloggen
mysql -u root -p

-- Schema importieren
source /var/www/videopro-portal/schema.sql;
```

Oder via Kommandozeile:
```bash
mysql -u root -p < schema.sql
```

MySQL-Benutzer anlegen:
```sql
CREATE USER 'videopro_user'@'localhost' IDENTIFIED BY 'STRONG_PASSWORD';
GRANT ALL PRIVILEGES ON videopro.* TO 'videopro_user'@'localhost';
FLUSH PRIVILEGES;
```

### 5. Umgebungsvariablen

```bash
cp .env.example .env.local
```

`.env.local` bearbeiten:

```bash
# JWT Secret generieren (64 Zeichen)
openssl rand -hex 64

# VAPID Keys generieren
npx web-push generate-vapid-keys
```

Alle Werte in `.env.local` eintragen.

### 6. App-Icons erstellen

Icons werden benötigt in:  
`public/icons/icon-72.png`, `icon-96.png`, `icon-128.png`, `icon-144.png`,  
`icon-152.png`, `icon-192.png`, `icon-384.png`, `icon-512.png`, `apple-touch-icon.png`

Empfehlung: [realfavicongenerator.net](https://realfavicongenerator.net/) oder eigenes Logo (mindestens 512×512 px).

### 7. Entwicklung starten

```bash
npm run dev
```

Öffne: [http://localhost:3000](http://localhost:3000)

**Standard-Admin-Login:**
- E-Mail: `admin@videopro.at`
- Passwort: `Admin1234!`  
  ⚠️ **Passwort sofort nach dem ersten Login ändern!**

---

## Produktion / Webhosting

### Build erstellen

```bash
npm run build
npm run start
```

### Node.js auf Shared Hosting (z.B. Hetzner, Uberspace)

```bash
# PM2 für Prozessmanagement
npm install -g pm2
pm2 start npm --name "videopro" -- start
pm2 startup
pm2 save
```

### Nginx Reverse Proxy

```nginx
server {
    listen 443 ssl;
    server_name portal.videopro.at;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Benutzerrollen

| Rolle    | Zugang             | Beschreibung                              |
|----------|--------------------|-------------------------------------------|
| admin    | `/admin/*`         | Voller Zugriff, Projekt- & Kundenverwaltung |
| customer | `/dashboard/*`     | Nur eigene Projekte & Benachrichtigungen  |

---

## PWA – Installation

Die App ist auf allen Plattformen installierbar:

**Android (Chrome):** „Zum Startbildschirm hinzufügen" Banner oder Menü  
**iOS (Safari):** Teilen → „Zum Home-Bildschirm"  
**Desktop (Chrome/Edge):** Installations-Symbol in der Adressleiste

---

## Fortschrittssystem

**Variante A – Prozent:**  
Freier Wert 0–100 %, wird als Balken angezeigt.

**Variante B – Meilensteine:**

| Key              | Label           |
|------------------|-----------------|
| inquiry          | Anfrage         |
| planning         | Planung         |
| concept          | Konzept         |
| pre_production   | Drehvorbereitung|
| production       | Dreh            |
| rough_cut        | Rohschnitt      |
| revision         | Revision        |
| color_grading    | Farbkorrektur   |
| sound_design     | Sounddesign     |
| final_approval   | Finale Freigabe |
| completed        | Abgeschlossen   |

---

## Nächste Ausbaustufen

- [ ] Projektdetail-Seite mit Meilenstein-Timeline
- [ ] Admin: Projekte erstellen/bearbeiten
- [ ] Admin: Kunden verwalten
- [ ] E-Mail-Benachrichtigungen (Nodemailer)
- [ ] Passwort-Reset per E-Mail
- [ ] Dateiuploads (Videos, Freigaben)
- [ ] Kundenwünsche / Feedback
- [ ] YouTube-Integration
- [ ] Öffentliche Website / CMS
