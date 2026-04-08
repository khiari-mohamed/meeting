require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;
const MAX_FILE_SIZE = process.env.MAX_FILE_SIZE || '100mb';
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

// Folders where data will be saved on your PC
const SUBMISSIONS_DIR = path.join(__dirname, 'submissions');
const UPLOADS_DIR = path.join(__dirname, 'uploads');

// Create folders if they don't exist
[SUBMISSIONS_DIR, UPLOADS_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

app.use(cors({ origin: CORS_ORIGIN })); // Allow the HTML form (on any origin) to talk to this server
app.use(express.json({ limit: MAX_FILE_SIZE })); // Allow large payloads with files

// ─── SUBMIT FORM ──────────────────────────────────────────────────────────────
// POST /submit  →  saves form answers + files to disk
app.post('/submit', (req, res) => {
  try {
    const { formData, users, files } = req.body;

    // Build a unique ID for this submission (timestamp + random)
    const id = new Date().toISOString().replace(/[:.]/g, '-') + '_' + Math.random().toString(36).slice(2, 6);
    const submissionDir = path.join(SUBMISSIONS_DIR, id);
    fs.mkdirSync(submissionDir, { recursive: true });

    // Save form answers as a readable JSON file
    const summary = {
      id,
      submitted_at: new Date().toISOString(),
      formData,
      users,
    };
    fs.writeFileSync(path.join(submissionDir, 'answers.json'), JSON.stringify(summary, null, 2));

    // Save uploaded files (they come as base64 strings)
    const savedFiles = {};
    if (files) {
      Object.entries(files).forEach(([category, fileList]) => {
        if (!Array.isArray(fileList)) return;
        savedFiles[category] = [];
        const catDir = path.join(submissionDir, category);
        fs.mkdirSync(catDir, { recursive: true });

        fileList.forEach(file => {
          if (!file.name || !file.data) return;
          // Strip the base64 header (e.g. "data:application/pdf;base64,")
          const base64Data = file.data.replace(/^data:[^;]+;base64,/, '');
          const filePath = path.join(catDir, file.name);
          fs.writeFileSync(filePath, Buffer.from(base64Data, 'base64'));
          savedFiles[category].push({ name: file.name, path: filePath });
        });
      });
    }

    console.log(`\n✅ New submission saved: ${id}`);
    console.log(`   Folder: ${submissionDir}`);

    res.json({ ok: true, id, message: 'Formulaire reçu et sauvegardé.' });
  } catch (err) {
    console.error('Error saving submission:', err);
    res.status(500).json({ ok: false, message: 'Erreur serveur: ' + err.message });
  }
});

// ─── LIST ALL SUBMISSIONS ─────────────────────────────────────────────────────
// GET /submissions  →  returns a list of all past submissions
app.get('/submissions', (req, res) => {
  try {
    const dirs = fs.readdirSync(SUBMISSIONS_DIR).filter(d =>
      fs.statSync(path.join(SUBMISSIONS_DIR, d)).isDirectory()
    );

    const list = dirs.map(dir => {
      const answersPath = path.join(SUBMISSIONS_DIR, dir, 'answers.json');
      if (!fs.existsSync(answersPath)) return null;
      const data = JSON.parse(fs.readFileSync(answersPath, 'utf8'));
      return {
        id: data.id,
        submitted_at: data.submitted_at,
        logiciel: data.formData?.compta_logiciel || '—',
        nb_affaires: data.formData?.nb_affaires || '—',
      };
    }).filter(Boolean).sort((a, b) => b.submitted_at.localeCompare(a.submitted_at));

    res.json(list);
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message });
  }
});

// ─── GET ONE SUBMISSION ───────────────────────────────────────────────────────
// GET /submissions/:id  →  returns full answers for a specific submission
app.get('/submissions/:id', (req, res) => {
  try {
    const answersPath = path.join(SUBMISSIONS_DIR, req.params.id, 'answers.json');
    if (!fs.existsSync(answersPath)) return res.status(404).json({ ok: false, message: 'Not found' });
    res.json(JSON.parse(fs.readFileSync(answersPath, 'utf8')));
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message });
  }
});

// ─── SERVE FORM (CLIENT ACCESS) ───────────────────────────────────────────────
// GET /form  →  the form that clients fill out
app.get('/form', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ─── SERVE VIEWER UI (ADMIN DASHBOARD) ────────────────────────────────────────
// GET /  →  opens the viewer dashboard in your browser
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`\n🚀 ARS Backend running`);
  console.log(`   Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`   Port: ${PORT}`);
  console.log(`   Base URL: ${BASE_URL}`);
  console.log(`   Submissions folder: ${SUBMISSIONS_DIR}`);
  console.log(`\n📊 Admin Dashboard: ${BASE_URL}`);
  console.log(`📝 Client Form: ${BASE_URL}/form`);
  console.log(`\n💡 Send the form URL to your clients!\n`);
});