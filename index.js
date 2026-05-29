import express from 'express';
import dotenv from 'dotenv';
import connectDB from './src/config/db.js';
import userRoutes from './src/routes/userRoute.js';
import postRoutes from './src/routes/postRoute.js';

// Nạp biến môi trường
dotenv.config();

const app = express();
app.use(express.json());

// Kết nối cơ sở dữ liệu MongoDB
connectDB();

// Đăng ký định tuyến các tầng API
app.use('/users', userRoutes); // Các API đăng ký, đăng nhập sẽ có tiền tố /users
app.use('/posts', postRoutes);   // Các API bài viết sẽ có tiền tố /posts

// Khởi chạy Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} using MVC Architecture`);
});