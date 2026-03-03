const express = require('express');
const dotEnv = require('dotenv');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes');
const path = require('path');
const adminRoutes = require('./routes/Adminroutes');
const emailRoutes = require('./routes/emailroutes');
const cartRoutes = require('./routes/Cartroutes');

const app = express();
dotEnv.config();
console.log("checking",process.env.MONGO_URI);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enable CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// Serve static files from uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database connection
mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.error("Error connecting to MongoDB", err);
});

// Routes
app.use("/api", productRoutes);
app.use("/admin", adminRoutes);
app.use("/email", emailRoutes);
app.use("/cart", cartRoutes);
const PORT = 8000;

app.listen(PORT, () => {
    console.log(`Server is running on port  ${PORT}`); 
});