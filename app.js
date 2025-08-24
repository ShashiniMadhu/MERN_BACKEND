//SYMIWZ1t4MDlGd9M

const express = require('express');
const mongoose = require('mongoose');
const router = require('./Route/UserRoutes');

const app = express();

// Middleware to parse JSON requests
app.use(express.json());
app.use("/users",router)

// Connect to MongoDB
mongoose.connect("mongodb+srv://shashinimadushikams413:SYMIWZ1t4MDlGd9M@cluster0.82n75vz.mongodb.net/MERN?retryWrites=true&w=majority&appName=Cluster0")
.then(() => console.log('Connected to MongoDB'))
.then(() => {
    app.listen(5000);
})
.catch(err => console.error('Could not connect to MongoDB', err));