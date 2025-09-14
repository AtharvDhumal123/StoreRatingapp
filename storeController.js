// Store Controller 
import pool from "../config/db.js";

export const getStores = async (req, res) => {
  try {
    const [stores] = await pool.query(
      `SELECT s.id, s.name, s.address, 
              IFNULL(AVG(r.rating), 0) as rating
       FROM stores s
       LEFT JOIN ratings r ON s.id = r.store_id
       GROUP BY s.id`
    );
    res.json(stores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const rateStore = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating) 
       VALUES (?, ?, ?) 
       ON DUPLICATE KEY UPDATE rating = ?`,
      [userId, storeId, rating, rating]
    );

    res.json({ msg: "Rating submitted ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
