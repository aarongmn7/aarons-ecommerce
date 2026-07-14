const express = require('express');
const Stripe = require('stripe');
const db = require('../config/db');

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy');
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET || 'whsec_dummy';

// Note: Stripe webhook needs the raw body
router.post('/', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const orderId = session.client_reference_id;

    if (orderId) {
      await db('orders').where({ id: orderId }).update({ status: 'PAID' });
      
      // Optionally decrement stock here based on order_items
      const items = await db('order_items').where({ order_id: orderId });
      for (const item of items) {
        await db('products').where({ id: item.product_id }).decrement('stock', item.quantity);
      }
    }
  }

  res.json({ received: true });
});

module.exports = router;
