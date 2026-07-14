const express = require('express');
const Stripe = require('stripe');
const db = require('../config/db');
const { authMiddleware } = require('../middlewares/authMiddleware');
const z = require('zod');

const router = express.Router();
// Use the dummy key if not provided yet. process.env.STRIPE_SECRET_KEY
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy');

const checkoutSchema = z.object({
  items: z.array(z.object({
    productId: z.number().int().positive(),
    quantity: z.number().int().positive()
  })).min(1)
});

// POST /checkout
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { items } = checkoutSchema.parse(req.body);
    const userId = req.user.id;

    // Validate products and stock
    const lineItems = [];
    let totalAmount = 0;
    const orderItemsData = [];

    for (const item of items) {
      const product = await db('products').where({ id: item.productId }).first();
      if (!product) return res.status(404).json({ error: `Product ${item.productId} not found` });
      if (product.stock < item.quantity) return res.status(400).json({ error: `Not enough stock for ${product.name}` });

      totalAmount += product.price * item.quantity;
      
      lineItems.push({
        price_data: {
          currency: 'brl',
          product_data: {
            name: product.name,
            description: product.description || undefined,
            images: product.image_url ? [product.image_url] : [],
          },
          unit_amount: product.price,
        },
        quantity: item.quantity,
      });

      orderItemsData.push({
        product_id: product.id,
        quantity: item.quantity,
        price_at_time: product.price
      });
    }

    // Create Order in DB (PENDING)
    const [orderId] = await db('orders').insert({
      user_id: userId,
      total_amount: totalAmount,
      status: 'PENDING',
    }).returning('id');

    const mappedOrderItems = orderItemsData.map(oi => ({ ...oi, order_id: orderId.id || orderId }));
    await db('order_items').insert(mappedOrderItems);

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/cart?success=true`,
      cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/cart?canceled=true`,
      client_reference_id: String(orderId.id || orderId), // store order id
    });

    // Update order with stripe_session_id
    await db('orders').where({ id: orderId.id || orderId }).update({ stripe_session_id: session.id });

    res.json({ url: session.url });
  } catch (err) {
    if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
