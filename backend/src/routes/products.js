const express = require('express');
const db = require('../config/db');
const { authMiddleware, rbacMiddleware } = require('../middlewares/authMiddleware');
const z = require('zod');

const router = express.Router();

const productSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.number().int().positive(), // in cents
  stock: z.number().int().nonnegative(),
  image_url: z.string().url().optional()
});

// GET /products - Public
router.get('/', async (req, res) => {
  try {
    const products = await db('products').select('*');
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /products - Admin Only
router.post('/', authMiddleware, rbacMiddleware('ADMIN'), async (req, res) => {
  try {
    const data = productSchema.parse(req.body);
    const [id] = await db('products').insert(data).returning('id');
    res.status(201).json({ id, ...data });
  } catch (err) {
    if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
    res.status(500).json({ error: err.message });
  }
});

// PUT /products/:id - Admin Only
router.put('/:id', authMiddleware, rbacMiddleware('ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;
    const data = productSchema.partial().parse(req.body);
    await db('products').where({ id }).update(data);
    res.json({ success: true });
  } catch (err) {
    if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
    res.status(500).json({ error: err.message });
  }
});

// DELETE /products/:id - Admin Only
router.delete('/:id', authMiddleware, rbacMiddleware('ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;
    await db('products').where({ id }).del();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
