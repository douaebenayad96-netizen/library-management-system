import axios from 'axios';

// Configuration des URLs des microservices
const API = {
    customers: axios.create({
        baseURL: process.env.REACT_APP_CUSTOMERS_URL || 'http://localhost:5555'
    }),
    books: axios.create({
        baseURL: process.env.REACT_APP_BOOKS_URL || 'http://localhost:4545'
    }),
    orders: axios.create({
        baseURL: process.env.REACT_APP_ORDERS_URL || 'http://localhost:7777'
    })
};

export default API;