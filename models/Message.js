const db = require('../config/db');

const Message = {
  async create({ nome, email, assunto, mensagem }) {
    const [result] = await db.query(
      'INSERT INTO mensagens (nome, email, assunto, mensagem) VALUES (?, ?, ?, ?)',
      [nome, email, assunto, mensagem]
    );
    return result.insertId;
  },

  async findAll() {
    const [rows] = await db.query('SELECT * FROM mensagens ORDER BY criado_em DESC');
    return rows;
  },

  async countNaoLidas() {
    const [rows] = await db.query('SELECT COUNT(*) as total FROM mensagens WHERE lida = FALSE');
    return rows[0].total;
  },

  async marcarLida(id) {
    await db.query('UPDATE mensagens SET lida = TRUE WHERE id = ?', [id]);
  },

  async delete(id) {
    await db.query('DELETE FROM mensagens WHERE id = ?', [id]);
  }
};

module.exports = Message;
