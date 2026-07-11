const db = require('../config/db');

const Project = {
  async findAll() {
    const [rows] = await db.query('SELECT * FROM projetos ORDER BY criado_em DESC');
    return rows;
  },

  async findDestaques() {
    const [rows] = await db.query('SELECT * FROM projetos WHERE destaque = TRUE ORDER BY criado_em DESC LIMIT 6');
    return rows;
  },

  async findById(id) {
    const [rows] = await db.query('SELECT * FROM projetos WHERE id = ?', [id]);
    return rows[0];
  },

  async create({ titulo, categoria, descricao, tecnologias, imagem, link_externo, destaque }) {
    const [result] = await db.query(
      `INSERT INTO projetos (titulo, categoria, descricao, tecnologias, imagem, link_externo, destaque)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [titulo, categoria, descricao, tecnologias, imagem, link_externo, destaque ? 1 : 0]
    );
    return result.insertId;
  },

  async update(id, { titulo, categoria, descricao, tecnologias, imagem, link_externo, destaque }) {
    if (imagem) {
      await db.query(
        `UPDATE projetos SET titulo=?, categoria=?, descricao=?, tecnologias=?, imagem=?, link_externo=?, destaque=? WHERE id=?`,
        [titulo, categoria, descricao, tecnologias, imagem, link_externo, destaque ? 1 : 0, id]
      );
    } else {
      await db.query(
        `UPDATE projetos SET titulo=?, categoria=?, descricao=?, tecnologias=?, link_externo=?, destaque=? WHERE id=?`,
        [titulo, categoria, descricao, tecnologias, link_externo, destaque ? 1 : 0, id]
      );
    }
  },

  async delete(id) {
    await db.query('DELETE FROM projetos WHERE id = ?', [id]);
  }
};

module.exports = Project;
