function requireLogin(req, res, next) {
  if (req.session && req.session.adminId) {
    return next();
  }
  req.flash('error', 'Precisas de iniciar sessão para aceder a essa página.');
  return res.redirect('/admin/login');
}

function redirectIfLogged(req, res, next) {
  if (req.session && req.session.adminId) {
    return res.redirect('/admin/dashboard');
  }
  next();
}

module.exports = { requireLogin, redirectIfLogged };
