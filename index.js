const express = require('express');
const cors = require('cors');
require('dotenv').config();
const fs=require('fs')
const app = express();
const path=require('path')

const uploadDir = '/tmp/public/files/images';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
app.use(cors());
const webhookRoutes=require('./routes/webhook')
app.use(webhookRoutes)
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ limit: '50mb', extended: true }))

app.use('/uploads', express.static('/tmp/public/files/images'));
const connectDB = require('./connection/connection')
connectDB()


const userRoutes = require('./routes/user');
const quizRoutes=require('./routes/quiz')
const adminRoutes=require('./routes/admin')
const subscriptionRoutes=require('./routes/subscription')
app.use('/api/users', userRoutes);
app.use('/api/quiz',quizRoutes)
app.use('/api/admin',adminRoutes)
app.use('/api/subscription',subscriptionRoutes)


app.listen(process.env.PORT, () => {
  console.log(`Listening on PORT ${process.env.PORT}`);
});