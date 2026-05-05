const express = require('express');
const session = require('express-session');
const fs      = require('fs');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Usuarios ────────────────────────────────────────────────────────────────
// Para cambiar la contraseña: editá el valor de abajo y redesplegá.
const USERS = {
  diego:   process.env.PASS_DIEGO   || '23Oct22',
  julieta: process.env.PASS_JULIETA || '23Oct22',
};

// ─── Archivo de datos ─────────────────────────────────────────────────────────
// En Render usá un Disk montado en /data
// En Glitch los datos se guardan en .data/
const DATA_DIR  = process.env.DATA_DIR  || path.join(__dirname, '.data');
const DATA_FILE = path.join(DATA_DIR, 'finanzas.json');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const DEFAULT_DATA = { transactions: [], cajas: [], config: { usdRate: 1200 } };

function readData() {
  try {
    if (fs.existsSync(DATA_FILE)) return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (e) { console.error('Error leyendo datos:', e.message); }
  return { ...DEFAULT_DATA };
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data));
}

// ─── Middlewares ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: '5mb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'finanzas-hogar-secreto-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 }, // 7 días
}));

function requireAuth(req, res, next) {
  if (req.session?.user) return next();
  res.status(401).json({ error: 'No autorizado' });
}

// ─── Rutas de autenticación ───────────────────────────────────────────────────
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = username?.toLowerCase().trim();
  if (USERS[user] && USERS[user] === password) {
    req.session.user = user;
    const display = user.charAt(0).toUpperCase() + user.slice(1);
    res.json({ ok: true, user, display });
  } else {
    res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
  }
});

app.post('/api/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

app.get('/api/me', (req, res) => {
  if (req.session?.user) {
    const user = req.session.user;
    const display = user.charAt(0).toUpperCase() + user.slice(1);
    res.json({ user, display });
  } else {
    res.json({ user: null });
  }
});

// ─── Rutas de datos ───────────────────────────────────────────────────────────
app.get('/api/data', requireAuth, (req, res) => {
  res.json(readData());
});

app.post('/api/data', requireAuth, (req, res) => {
  try {
    writeData(req.body);
    res.json({ ok: true });
  } catch (e) {
    console.error('Error guardando datos:', e.message);
    res.status(500).json({ error: 'Error al guardar' });
  }
});

// ─── Inicio ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => console.log(`✅ Finanzas del hogar corriendo en http://localhost:${PORT}`));
