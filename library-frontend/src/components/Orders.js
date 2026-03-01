import React, { useState, useEffect } from 'react';
import { FaShoppingCart, FaPlus, FaInfo, FaSync } from 'react-icons/fa';  // ← Déjà bon normalement
import moment from 'moment';
import API from '../services/api';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [formData, setFormData] = useState({
        CustomerID: '',
        BookID: '',
        initialDate: moment().format('YYYY-MM-DD'),
        deliveryDate: moment().add(7, 'days').format('YYYY-MM-DD')
    });

    const loadData = async () => {
        setLoading(true);
        try {
            const [ordersRes, customersRes, booksRes] = await Promise.all([
                API.orders.get('/orders'),
                API.customers.get('/customers'),
                API.books.get('/books')
            ]);
            setOrders(ordersRes.data.orders || []);
            setCustomers(customersRes.data.customers || []);
            setBooks(booksRes.data.books || []);
            setError(null);
        } catch (err) {
            setError('Erreur lors du chargement des données');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await API.orders.post('/order', formData);
            setSuccess('Commande créée avec succès !');
            setFormData({
                CustomerID: '',
                BookID: '',
                initialDate: moment().format('YYYY-MM-DD'),
                deliveryDate: moment().add(7, 'days').format('YYYY-MM-DD')
            });
            loadData();
            setTimeout(() => setSuccess(null), 3000);
        } catch (err) {
            setError('Erreur lors de la création de la commande');
        } finally {
            setLoading(false);
        }
    };

    const viewOrderDetails = async (id) => {
        try {
            const response = await API.orders.get(`/order/${id}`);
            setSelectedOrder(response.data.order);
        } catch (err) {
            setError('Erreur lors du chargement des détails');
        }
    };

    const getCustomerName = (id) => {
        const customer = customers.find(c => c._id === id);
        return customer ? customer.name : 'Inconnu';
    };

    const getBookTitle = (id) => {
        const book = books.find(b => b._id === id);
        return book ? book.title : 'Inconnu';
    };

    return (
        <div className="service-card">
            <div className="service-header">
                <h2><FaShoppingCart /> Gestion des Commandes</h2>
                <button onClick={loadData} className="btn btn-primary">
                    <FaSync /> Actualiser
                </button>
            </div>

            <div className="service-body">
                {error && <div className="alert alert-error">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Client :</label>
                        <select
                            name="CustomerID"
                            value={formData.CustomerID}
                            onChange={handleChange}
                            className="form-control"
                            required
                        >
                            <option value="">Sélectionnez un client</option>
                            {customers.map(customer => (
                                <option key={customer._id} value={customer._id}>
                                    {customer.name} - {customer.email}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Livre :</label>
                        <select
                            name="BookID"
                            value={formData.BookID}
                            onChange={handleChange}
                            className="form-control"
                            required
                        >
                            <option value="">Sélectionnez un livre</option>
                            {books.map(book => (
                                <option key={book._id} value={book._id}>
                                    {book.title} - {book.author}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Date de commande :</label>
                        <input
                            type="date"
                            name="initialDate"
                            value={formData.initialDate}
                            onChange={handleChange}
                            className="form-control"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Date de livraison :</label>
                        <input
                            type="date"
                            name="deliveryDate"
                            value={formData.deliveryDate}
                            onChange={handleChange}
                            className="form-control"
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-success" disabled={loading}>
                        <FaPlus /> {loading ? 'Création...' : 'Créer Commande'}
                    </button>
                </form>

                {selectedOrder && (
                    <div className="alert alert-info">
                        <h4>Détails de la commande</h4>
                        <p><strong>Client :</strong> {selectedOrder.customerName}</p>
                        <p><strong>Livre :</strong> {selectedOrder.bookTitle}</p>
                        <p><strong>Date commande :</strong> {moment(selectedOrder.initialDate).format('DD/MM/YYYY')}</p>
                        <p><strong>Date livraison :</strong> {moment(selectedOrder.deliveryDate).format('DD/MM/YYYY')}</p>
                        <button onClick={() => setSelectedOrder(null)} className="btn btn-primary">
                            Fermer
                        </button>
                    </div>
                )}

                <div className="table-container">
                    <h3>Liste des Commandes ({orders.length})</h3>
                    {loading ? (
                        <div className="spinner"></div>
                    ) : (
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Client</th>
                                    <th>Livre</th>
                                    <th>Date commande</th>
                                    <th>Date livraison</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => (
                                    <tr key={order._id}>
                                        <td>{order._id.substring(0, 8)}...</td>
                                        <td>{getCustomerName(order.CustomerID)}</td>
                                        <td>{getBookTitle(order.BookID)}</td>
                                        <td>{moment(order.initialDate).format('DD/MM/YYYY')}</td>
                                        <td>{moment(order.deliveryDate).format('DD/MM/YYYY')}</td>
                                        <td>
                                            <button
                                                onClick={() => viewOrderDetails(order._id)}
                                                className="btn btn-primary"
                                                style={{ padding: '0.5rem' }}
                                            >
                                                <FaInfo />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Orders;