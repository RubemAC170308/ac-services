const Project = require('../models/Project');
const Message = require('../models/Message');

const adminController = {
  async dashboard(req, res) {
    const projetos = await Project.findAll();
    const mensagens = await Message.findAll();
    const naoLidas = await Message.countNaoLidas();
    res.render('admin/dashboard', {
      layout: false,
      adminNome: req.session.adminNome,
      totalProjetos: projetos.length,
      totalMensagens: mensagens.length,
      naoLidas
    });
  },

  async listarProjetos(req, res) {
    const projetos = await Project.findAll();
    res.render('admin/projects', { layout: false, adminNome: req.session.adminNome, projetos });
  },

  novoProjetoForm(req, res) {
    res.render('admin/project-form', { layout: false, adminNome: req.session.adminNome, projeto: null });
  },

  async criarProjeto(req, res) {
    const { titulo, categoria, descricao, tecnologias, link_externo, destaque } = req.body;
    const imagem = req.file ? '/uploads/' + req.file.filename : null;
    try {
      await Project.create({ titulo, categoria, descricao, tecnologias, imagem, link_externo, destaque: !!destaque });
      req.flash('success', 'Projeto criado com sucesso.');
      res.redirect('/admin/projetos');
    } catch (err) {
      console.error(err);
      req.flash('error', 'Erro ao criar projeto.');
      res.redirect('/admin/projetos/novo');
    }
  },

  async editarProjetoForm(req, res) {
    const projeto = await Project.findById(req.params.id);
    if (!projeto) return res.redirect('/admin/projetos');
    res.render('admin/project-form', { layout: false, adminNome: req.session.adminNome, projeto });
  },

  async atualizarProjeto(req, res) {
    const { titulo, categoria, descricao, tecnologias, link_externo, destaque } = req.body;
    const imagem = req.file ? '/uploads/' + req.file.filename : null;
    try {
      await Project.update(req.params.id, { titulo, categoria, descricao, tecnologias, imagem, link_externo, destaque: !!destaque });
      req.flash('success', 'Projeto atualizado com sucesso.');
      res.redirect('/admin/projetos');
    } catch (err) {
      console.error(err);
      req.flash('error', 'Erro ao atualizar projeto.');
      res.redirect('/admin/projetos');
    }
  },

  async eliminarProjeto(req, res) {
    await Project.delete(req.params.id);
    req.flash('success', 'Projeto eliminado.');
    res.redirect('/admin/projetos');
  },

  async listarMensagens(req, res) {
    const mensagens = await Message.findAll();
    res.render('admin/messages', { layout: false, adminNome: req.session.adminNome, mensagens });
  },

  async marcarLida(req, res) {
    await Message.marcarLida(req.params.id);
    res.redirect('/admin/mensagens');
  },

  async eliminarMensagem(req, res) {
    await Message.delete(req.params.id);
    req.flash('success', 'Mensagem eliminada.');
    res.redirect('/admin/mensagens');
  }
};

module.exports = adminController;
