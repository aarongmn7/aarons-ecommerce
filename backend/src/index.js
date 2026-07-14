require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const productsRoutes = require('./routes/products');
const checkoutRoutes = require('./routes/checkout');
const webhookRoutes = require('./routes/webhook');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

// Webhook needs raw body, so we apply it before express.json()
app.use('/webhook', webhookRoutes);

app.use(express.json());

app.use('/auth', authRoutes);
app.use('/products', productsRoutes);
app.use('/checkout', checkoutRoutes);

app.get('/', (req, res) => {
  res.send('E-commerce API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
