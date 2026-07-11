const express = require('express');
const router = express.Router();
const siteController = require('../controllers/siteController');
const contactController = require('../controllers/contactController');

router.get('/', siteController.home);
router.get('/sobre', siteController.sobre);
router.get('/servicos', siteController.servicos);
router.get('/projetos', siteController.projetos);
router.get('/competencias', siteController.competencias);
router.get('/contacto', siteController.contacto);
router.post('/contacto', contactController.enviar);

module.exports = router;
