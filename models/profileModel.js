const pool = require("../config/db");

async function getAll(title) {
  if (title) {
    const result = await pool.query(
      "SELECT * FROM profiles WHERE professional_title ILIKE $1",
      [`%${title}%`]
    );
    return result.rows;
  }

  const result = await pool.query("SELECT * FROM profiles");
  return result.rows;
}

async function getById(id) {
  const result = await pool.query(
    "SELECT * FROM profiles WHERE id = $1",
    [id]
  );
  return result.rows[0];
}

async function create(data) {
  const result = await pool.query(
    `INSERT INTO profiles (name, email, professional_title, bio)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [data.name, data.email, data.professional_title, data.bio]
  );
  return result.rows[0];
}

async function update(id, data) {
  const result = await pool.query(
    `UPDATE profiles
     SET name = $1, email = $2, professional_title = $3, bio = $4
     WHERE id = $5
     RETURNING *`,
    [data.name, data.email, data.professional_title, data.bio, id]
  );
  return result.rows[0];
}

async function remove(id) {
  const result = await pool.query(
    "DELETE FROM profiles WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};