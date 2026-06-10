// server.js
import './config/env.js'; // forces environment loading before anything else hoists
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';

import productRoutes from './routes/product.route.js';
import userRoutes from './routes/user.route.js'; // import auth endpoints

const app = express();

// establish or reuse database connection
connectDB();

app.use(cors());
app.use(express.json());

// mount service components
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('ecommerce engine online and secured.');
});

// only start standard port listener if running locally
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`server operational on port ${PORT}`));
}

// export app configuration for vercel serverless execution
export default app;