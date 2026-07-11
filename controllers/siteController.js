const Project = require('../models/Project');

const siteController = {
  async home(req, res) {
    try {
      const destaques = await Project.findDestaques();
      res.render('index', { page: 'home', destaques });
    } catch (err) {
      console.error(err);
      res.render('index', { page: 'home', destaques: [] });
    }
  },

  sobre(req, res) {
    res.render('about', { page: 'sobre' });
  },

  servicos(req, res) {
    res.render('services', { page: 'servicos' });
  },

  async projetos(req, res) {
    try {
      const lista = await Project.findAll();
      res.render('projects', { page: 'projetos', projetos: lista });
    } catch (err) {
      console.error(err);
      res.render('projects', { page: 'projetos', projetos: [] });
    }
  },

  competencias(req, res) {
    res.render('skills', { page: 'competencias' });
  },

  contacto(req, res) {
    res.render('contact', { page: 'contacto' });
  }
};

module.exports = siteController;
