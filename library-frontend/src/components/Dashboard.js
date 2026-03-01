import React, { useState, useEffect } from 'react';
import { FaUsers, FaBook, FaShoppingCart, FaCheckCircle, FaClock } from 'react-icons/fa';  // ← Vérifiez que tous sont importés
import API from '../services/api';
import moment from 'moment';

const Dashboard = () => {
    const [stats, setStats] = useState({
        customers: 0,
        books: 0,
        orders: 0,
        recentOrders: []
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadStats = async () => {
            try {
                console.log('🔍 Chargement des stats...');
                const [customersRes, booksRes, ordersRes] = await Promise.all([
                    API.customers.get('/customers'),
                    API.books.get('/books'),
                    API.orders.get('/orders')
                ]);

                console.log('✅ Orders reçus:', ordersRes.data);

                setStats({
                    customers: customersRes.data.customers?.length || 0,
                    books: booksRes.data.books?.length || 0,
                    orders: ordersRes.data.orders?.length || 0,
                    recentOrders: (ordersRes.data.orders || []).slice(-5).reverse()
                });
                setError(null);
            } catch (err) {
                console.error('❌ Erreur détaillée:', err.response || err);
                setError('Erreur lors du chargement des statistiques');
            } finally {
                setLoading(false);
            }
        };

        loadStats();
    }, []);

    const getStatusBadge = (deliveryDate) => {
        const today = moment();
        const delivery = moment(deliveryDate);
        
        if (delivery.isBefore(today)) {
            return <span className="badge badge-success">Livrée</span>;
        } else {
            const daysLeft = delivery.diff(today, 'days');
            return <span className="badge badge-warning">{daysLeft} jours restants</span>;
        }
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
                <div className="spinner"></div>
                <p>Chargement du tableau de bord...</p>
            </div>
        );
    }

    return (
        <div>
            {error && <div className="alert alert-error">{error}</div>}
            
            <div className="stats-container">
                <div className="stat-card">
                    <FaUsers size={32} color="#667eea" />
                    <h3>{stats.customers}</h3>
                    <p>Clients</p>
                </div>
                <div className="stat-card">
                    <FaBook size={32} color="#667eea" />
                    <h3>{stats.books}</h3>
                    <p>Livres</p>
                </div>
                <div className="stat-card">
                    <FaShoppingCart size={32} color="#667eea" />
                    <h3>{stats.orders}</h3>
                    <p>Commandes</p>
                </div>
            </div>

            <div className="service-card">
                <div className="service-header">
                    <h2><FaClock /> Commandes Récentes</h2>
                </div>
                <div className="service-body">
                    {stats.recentOrders.length === 0 ? (
                        <p>Aucune commande récente</p>
                    ) : (
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Client</th>
                                    <th>Livre</th>
                                    <th>Date commande</th>
                                    <th>Statut</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats.recentOrders.map(order => (
                                    <tr key={order._id}>
                                        <td>{order._id.substring(0, 8)}...</td>
                                        <td>{order.CustomerID.substring(0, 8)}...</td>
                                        <td>{order.BookID.substring(0, 8)}...</td>
                                        <td>{moment(order.initialDate).format('DD/MM/YYYY')}</td>
                                        <td>{getStatusBadge(order.deliveryDate)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            <div className="service-card">
                <div className="service-header">
                    <h2><FaCheckCircle /> État des Services</h2>
                </div>
                <div className="service-body">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Service</th>
                                <th>Port</th>
                                <th>Statut</th>
                                <th>Base de données</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Customers Service</td>
                                <td>5555</td>
                                <td><span className="badge badge-success">Actif</span></td>
                                <td>MongoDB Atlas</td>
                            </tr>
                            <tr>
                                <td>Books Service</td>
                                <td>4545</td>
                                <td><span className="badge badge-success">Actif</span></td>
                                <td>MongoDB Atlas</td>
                            </tr>
                            <tr>
                                <td>Orders Service</td>
                                <td>6666</td>
                                <td><span className="badge badge-success">Actif</span></td>
                                <td>MongoDB Atlas</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;