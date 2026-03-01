// Load express
const express = require("express");
const app = express();
const cors = require('cors');  // ← AJOUTER CETTE LIGNE

// Load customer model 
require('./Customer');

// Load mongoose

const mongoose = require("mongoose");

// Load body-parser
const bodyParser = require('body-parser');

app.use(cors());  // ← AJOUTER CETTE LIGNE (AVANT body-parser)
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connect - SANS options obsolètes
const uri = 'mongodb+srv://douaebenayad96_db_user:sn9ipJZpPwrebhYj@cluster0.xehkekr.mongodb.net/library';

mongoose.connect(uri)
  .then(() => console.log('✅ Connected to MongoDB (Customers) !!!'))
  .catch(err => console.error('❌ Could not connect to MongoDB', err));

// Route 1: Home
app.get('/', (req, res) => {
    res.send("Welcome to customers service !!!");
});

// Route 2: Insert new customer
const Customer = mongoose.model('Customer');

app.post("/customer", (req, res) => {
    var newCustomer = {
        name: req.body.name,
        email: req.body.email
    };

    let customer = new Customer(newCustomer);

    customer.save()
        .then(() => {
            console.log("✅ New customer created!");
            res.json({ message: "a new customer added !!!" });
        })
        .catch((err) => {
            console.error("❌ Error:", err);
            res.status(500).json({ error: err.message });
        });
});

// Route 3: List of customers
app.get('/customers', (req, res) => {
    Customer.find()
        .then((customers) => {
            res.json({ customers: customers });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});

// Route 4: Get customer by ID
app.get('/customers/:id', (req, res) => {
    Customer.findById(req.params.id)
        .then((customer) => {
            if (customer) {
                res.json({ customer: customer });
            } else {
                res.status(404).json({ error: "Customer not found" });
            }
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});

// Route 5: Delete customer
app.delete('/customers/:id', (req, res) => {
    Customer.findByIdAndDelete(req.params.id)
        .then(() => {
            res.json({ msg: "customer deleted" });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});

// Start server
const PORT = 5555;
app.listen(PORT, () => {
    console.log(`🚀 Customers service running on port ${PORT}`);
});