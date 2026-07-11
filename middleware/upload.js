const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'public', 'uploads'));
  },
  filename: function (req, file, cb) {
    const nomeUnico = Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, nomeUnico);
  }
});

function filtroArquivo(req, file, cb) {
  const tiposPermitidos = /jpeg|jpg|png|webp|gif/;
  const extensaoValida = tiposPermitidos.test(path.extname(file.originalname).toLowerCase());
  const mimeValido = tiposPermitidos.test(file.mimetype);
  if (extensaoValida && mimeValido) {
    return cb(null, true);
  }
  cb(new Error('Apenas imagens (jpg, jpeg, png, webp, gif) são permitidas.'));
}

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: filtroArquivo
});

module.exports = upload;
