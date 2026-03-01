import React, { useState, useEffect } from 'react';
import { FaUserPlus, FaTrash, FaSync, FaUsers } from 'react-icons/fa';  // ← AJOUTEZ FaUsers
import API from '../services/api';

// ... reste du code

const Customers = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: ''
    });

    // Charger les clients
    const loadCustomers = async () => {
        setLoading(true);
        try {
            const response = await API.customers.get('/customers');
            setCustomers(response.data.customers || []);
            setError(null);
        } catch (err) {
            setError('Erreur lors du chargement des clients');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCustomers();
    }, []);

    // Gérer les changements du formulaire
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Créer un nouveau client
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await API.customers.post('/customer', formData);
            setSuccess('Client créé avec succès !');
            setFormData({ name: '', email: '' });
            loadCustomers();
            setTimeout(() => setSuccess(null), 3000);
        } catch (err) {
            setError('Erreur lors de la création du client');
        } finally {
            setLoading(false);
        }
    };

    // Supprimer un client
    const handleDelete = async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) {
            try {
                await API.customers.delete(`/customers/${id}`);
                setSuccess('Client supprimé avec succès !');
                loadCustomers();
                setTimeout(() => setSuccess(null), 3000);
            } catch (err) {
                setError('Erreur lors de la suppression');
            }
        }
    };

    return (
        <div className="service-card">
            <div className="service-header">
                <h2><FaUsers /> Gestion des Clients</h2>
                <button onClick={loadCustomers} className="btn btn-primary">
                    <FaSync /> Actualiser
                </button>
            </div>

            <div className="service-body">
                {error && <div className="alert alert-error">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Nom :</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="form-control"
                            required
                            placeholder="Entrez le nom du client"
                        />
                    </div>
                    <div className="form-group">
                        <label>Email :</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="form-control"
                            required
                            placeholder="Entrez l'email du client"
                        />
                    </div>
                    <button type="submit" className="btn btn-success" disabled={loading}>
                        <FaUserPlus /> {loading ? 'Création...' : 'Ajouter Client'}
                    </button>
                </form>

                <div className="table-container">
                    <h3>Liste des Clients ({customers.length})</h3>
                    {loading ? (
                        <div className="spinner"></div>
                    ) : (
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nom</th>
                                    <th>Email</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.map(customer => (
                                    <tr key={customer._id}>
                                        <td>{customer._id.substring(0, 8)}...</td>
                                        <td>{customer.name}</td>
                                        <td>{customer.email}</td>
                                        <td>
                                            <button
                                                onClick={() => handleDelete(customer._id)}
                                                className="btn btn-danger"
                                                style={{ padding: '0.5rem' }}
                                            >
                                                <FaTrash />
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

export default Customers;