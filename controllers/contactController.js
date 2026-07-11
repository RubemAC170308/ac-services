const Message = require('../models/Message');

const contactController = {
  async enviar(req, res) {
    const { nome, email, assunto, mensagem } = req.body;

    if (!nome || !email || !mensagem) {
      req.flash('error', 'Por favor preenche os campos obrigatórios.');
      return res.redirect('/contacto');
    }

    try {
      await Message.create({ nome, email, assunto, mensagem });
      req.flash('success', 'Mensagem enviada com sucesso! Entraremos em contacto em breve.');
      res.redirect('/contacto');
    } catch (err) {
      console.error(err);
      req.flash('error', 'Ocorreu um erro ao enviar a tua mensagem. Tenta novamente.');
      res.redirect('/contacto');
    }
  }
};

module.exports = contactController;
