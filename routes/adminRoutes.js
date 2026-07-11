const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { requireLogin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.use(requireLogin);

router.get('/dashboard', adminController.dashboard);

router.get('/projetos', adminController.listarProjetos);
router.get('/projetos/novo', adminController.novoProjetoForm);
router.post('/projetos/novo', upload.single('imagem'), adminController.criarProjeto);
router.get('/projetos/:id/editar', adminController.editarProjetoForm);
router.post('/projetos/:id/editar', upload.single('imagem'), adminController.atualizarProjeto);
router.post('/projetos/:id/eliminar', adminController.eliminarProjeto);

router.get('/mensagens', adminController.listarMensagens);
router.post('/mensagens/:id/lida', adminController.marcarLida);
router.post('/mensagens/:id/eliminar', adminController.eliminarMensagem);

module.exports = router;
