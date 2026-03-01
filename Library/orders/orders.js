// Load express
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const axios = require('axios');
const cors = require('cors');  // ← AJOUTER

// Load body-parser
const bodyParser = require('body-parser');

app.use(cors({  // ← Configuration CORS complète
    origin: process.env.FRONTEND_URL || ['http://localhost:3000', 'http://localhost:3001'],
    credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connect - SANS options obsolètes
const uri = process.env.MONGODB_URI || 'mongodb+srv://douaebenayad96_db_user:sn9ipJZpPwrebhYj@cluster0.xehkekr.mongodb.net/library';

mongoose.connect(uri)
  .then(() => console.log('✅ Connected to MongoDB (Orders) !!!'))
  .catch(err => console.error('❌ Could not connect to MongoDB', err));

// Load order model AFTER connection
require('./Order');
const Order = mongoose.model('Order');

// Route 1: Home
app.get('/', (req, res) => {
    res.send("Welcome to orders service !!!");
});

// Route 2: Insert new order

app.post("/order", (req, res) => {
    var newOrder = {
        CustomerID: req.body.CustomerID,
        BookID: req.body.BookID,
        initialDate: req.body.initialDate,
        deliveryDate: req.body.deliveryDate
    };

    let order = new Order(newOrder);

    order.save()
        .then(() => {
            console.log("✅ New order created!");
            res.json({ message: "a new order added !!!" });
        })
        .catch((err) => {
            console.error("❌ Error:", err);
            res.status(500).json({ error: err.message });
        });
});

// Route 3: List of orders
app.get('/orders', (req, res) => {
    Order.find()
        .then((orders) => {
            res.json({ orders: orders });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});

// Route 4: Order details with aggregation
app.get("/order/:id", async (req, res) => {
    try {
        // Get order
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        // Parallel calls to both services
        const [customerRes, bookRes] = await Promise.all([
            axios.get(`${process.env.CUSTOMERS_URL || 'http://localhost:5555'}/customers/${order.CustomerID}`),
            axios.get(`${process.env.BOOKS_URL || 'http://localhost:4545'}/books/${order.BookID}`)
        ]);

        // Build enriched response
        res.json({
            order: {
                customerName: customerRes.data.customer.name,
                bookTitle: bookRes.data.book.title,
                initialDate: order.initialDate,
                deliveryDate: order.deliveryDate
            }
        });

    } catch (error) {
        console.error("❌ Aggregation error:", error.message);
        
        if (error.code === 'ECONNREFUSED') {
            res.status(503).json({ 
                error: "Service temporarily unavailable",
                details: "Cannot contact Customers or Books service"
            });
        } else {
            res.status(500).json({ error: "Internal server error" });
        }
    }
});

// Start server
const PORT = process.env.PORT || 7777;
app.listen(PORT, () => {
    console.log(`🚀 Orders service running on port ${PORT}`);
});