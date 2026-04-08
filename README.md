# ARS — Formulaire de Validation · Backend

## Ce que ça fait

- Vous hébergez ce serveur sur votre machine ou serveur
- Vous envoyez l'URL du formulaire à vos clients
- Les clients remplissent le formulaire et uploadent leurs fichiers
- Tout est sauvegardé automatiquement dans `submissions/` sur votre serveur
- Vous consultez toutes les réponses via le dashboard admin

---

## Installation (une seule fois)

### 1. Installer Node.js
Téléchargez et installez Node.js depuis :
👉 https://nodejs.org  (choisissez la version "LTS")

### 2. Installer les dépendances
Ouvrez un terminal dans ce dossier et tapez :

```bash
npm install
```

---

## Démarrer le serveur

```bash
node server.js
```

Vous devriez voir :
```
🚀 ARS Backend running at http://localhost:3001
   Submissions will be saved to: .../submissions

📊 Admin Dashboard: http://localhost:3001
📝 Client Form: http://localhost:3001/form

💡 Send the form URL to your clients!
```

**Laissez ce terminal ouvert** pour que le serveur reste actif.

---

## Utilisation

### Pour vous (Admin):
👉 **http://localhost:3001** — Dashboard pour consulter toutes les soumissions

### Pour vos clients:
👉 **http://localhost:3001/form** — Le formulaire à remplir

**Envoyez simplement cette URL à vos clients !**

---

## Hébergement sur serveur distant

Si vous voulez que vos clients puissent accéder au formulaire depuis n'importe où :

**Option A — ngrok (gratuit, temporaire)**
```bash
# Installez ngrok sur https://ngrok.com
ngrok http 3001
# Copiez l'URL générée (ex: https://abc123.ngrok.io)
# Envoyez https://abc123.ngrok.io/form à vos clients
```

**Option B — Hébergez sur un VPS/serveur**
1. Copiez le dossier `ars-backend` sur votre serveur
2. Installez Node.js sur le serveur
3. Lancez `node server.js`
4. Configurez votre firewall pour ouvrir le port 3001
5. Envoyez `http://votre-serveur.com:3001/form` à vos clients

---

## Consulter les réponses

Ouvrez votre navigateur et allez sur :
👉 **http://localhost:3001** (ou votre URL serveur)

Vous verrez toutes les soumissions dans la colonne de gauche.
Cliquez sur une soumission pour voir toutes les réponses.

Les fichiers uploadés par le client sont sauvegardés dans :
```
submissions/
  2025-01-15_abc123/
    answers.json          ← toutes les réponses texte
    compta_file/          ← fichiers comptables
    docs_file/            ← modèles de documents
    cedantes_file/        ← liste cédantes
    ...
```

---

## Structure des fichiers

```
ars-backend/
  server.js          ← le serveur backend
  package.json       ← dépendances Node
  index.html         ← le formulaire à envoyer au client
  public/
    index.html       ← le dashboard de consultation (http://localhost:3001)
  submissions/       ← créé automatiquement, contient les réponses
  uploads/           ← créé automatiquement (réservé)
```