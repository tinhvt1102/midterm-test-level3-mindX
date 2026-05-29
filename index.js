import express from 'express';
import dotenv from 'dotenv';
import connectDB from './src/config/db.js';
import userRoutes from './src/routes/userRoute.js';
import postRoutes from './src/routes/postRoute.js';

dotenv.config();

const app = express();
app.use(express.json());

connectDB();

app.use('/users', userRoutes);
app.use('/posts', postRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} using MVC Architecture`);
});