const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const path=require('path')


app.use(cors());
const webhookRoutes=require('./routes/webhook')
app.use(webhookRoutes)
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ limit: '50mb', extended: true }))

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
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