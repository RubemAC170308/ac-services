const Admin = require('../models/Admin');

const authController = {
  loginForm(req, res) {
    res.render('admin/login', { layout: false });
  },

  async login(req, res) {
    const { email, senha } = req.body;
    try {
      const admin = await Admin.findByEmail(email);
      if (!admin) {
        req.flash('error', 'Credenciais inválidas.');
        return res.redirect('/admin/login');
      }
      const senhaOk = await Admin.verificarSenha(senha, admin.senha);
      if (!senhaOk) {
        req.flash('error', 'Credenciais inválidas.');
        return res.redirect('/admin/login');
      }
      req.session.adminId = admin.id;
      req.session.adminNome = admin.nome;
      res.redirect('/admin/dashboard');
    } catch (err) {
      console.error(err);
      req.flash('error', 'Erro ao iniciar sessão. Verifica se a base de dados está configurada.');
      res.redirect('/admin/login');
    }
  },

  logout(req, res) {
    req.session.destroy(() => {
      res.redirect('/admin/login');
    });
  }
};

module.exports = authController;
