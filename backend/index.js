const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const authRoutes = require('./routes/auth');
const contributionRoutes = require('./routes/contribution');
const { sequelize } = require('./models');

const app = express();

// 🔍 Request logging
app.use(morgan('dev'));

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://genai-colosseum.vercel.app'
  ],
  credentials: true
}));

app.use(express.json());

// Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/contributions', contributionRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
  console.log(`Server running on port: ${PORT}`);

  try {
    await sequelize.authenticate();
    console.log('Database connected!');

    // 🚫 DO NOT auto-sync in production (Supabase = prod DB)
    if (process.env.NODE_ENV !== 'production') {
      await sequelize.sync();
      console.log('Sequelize models synced (dev only)');
    }

  } catch (error) {
    console.error('Unable to connect to the database:', error.message);
  }
});
