require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const flash = require('connect-flash');

const db = require('./config/db');
const Admin = require('./models/Admin');

const siteRoutes = require('./routes/siteRoutes');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET || 'ac-services-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 4 } // 4 horas
}));
app.use(flash());

// Disponibiliza mensagens flash e ano atual em todas as views
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.anoAtual = new Date().getFullYear();
  next();
});

// Rotas
app.use('/', siteRoutes);
app.use('/admin', authRoutes);
app.use('/admin', adminRoutes);

// 404
app.use((req, res) => {
  res.status(404).render('404', { page: '404' });
});

// Cria a conta de administrador inicial se ainda não existir nenhuma
async function garantirAdminInicial() {
  try {
    const total = await Admin.count();
    if (total === 0 && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
      await Admin.create({
        nome: 'Rubem Culete',
        email: process.env.ADMIN_EMAIL,
        senha: process.env.ADMIN_PASSWORD
      });
      console.log('✔ Conta de administrador inicial criada com sucesso:', process.env.ADMIN_EMAIL);
    }
  } catch (err) {
    console.warn('⚠ Não foi possível verificar/criar o administrador inicial. Confirma se a base de dados "ac_services" existe e o portfolio.sql foi importado.');
  }
}

app.listen(PORT, async () => {
  console.log(`🚀 AC Services a correr em http://localhost:${PORT}`);
  await garantirAdminInicial();
});
