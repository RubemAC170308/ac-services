const db = require('../config/db');
const bcrypt = require('bcryptjs');

const Admin = {
  async findByEmail(email) {
    const [rows] = await db.query('SELECT * FROM admins WHERE email = ?', [email]);
    return rows[0];
  },

  async count() {
    const [rows] = await db.query('SELECT COUNT(*) as total FROM admins');
    return rows[0].total;
  },

  async create({ nome, email, senha }) {
    const hash = await bcrypt.hash(senha, 10);
    const [result] = await db.query(
      'INSERT INTO admins (nome, email, senha) VALUES (?, ?, ?)',
      [nome, email, hash]
    );
    return result.insertId;
  },

  async verificarSenha(senhaDigitada, senhaHash) {
    return bcrypt.compare(senhaDigitada, senhaHash);
  }
};

module.exports = Admin;
