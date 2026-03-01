import React, { useState, useEffect } from 'react';
import { FaBook, FaPlus, FaTrash, FaSync } from 'react-icons/fa';  // ← Déjà bon normalement
import API from '../services/api';

const Books = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        publisher: '',
        numberPages: ''
    });

    const loadBooks = async () => {
        setLoading(true);
        try {
            const response = await API.books.get('/books');
            setBooks(response.data.books || []);
            setError(null);
        } catch (err) {
            setError('Erreur lors du chargement des livres');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBooks();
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
            await API.books.post('/book', formData);
            setSuccess('Livre créé avec succès !');
            setFormData({ title: '', author: '', publisher: '', numberPages: '' });
            loadBooks();
            setTimeout(() => setSuccess(null), 3000);
        } catch (err) {
            setError('Erreur lors de la création du livre');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce livre ?')) {
            try {
                await API.books.delete(`/books/${id}`);
                setSuccess('Livre supprimé avec succès !');
                loadBooks();
                setTimeout(() => setSuccess(null), 3000);
            } catch (err) {
                setError('Erreur lors de la suppression');
            }
        }
    };

    return (
        <div className="service-card">
            <div className="service-header">
                <h2><FaBook /> Gestion des Livres</h2>
                <button onClick={loadBooks} className="btn btn-primary">
                    <FaSync /> Actualiser
                </button>
            </div>

            <div className="service-body">
                {error && <div className="alert alert-error">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Titre :</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="form-control"
                            required
                            placeholder="Titre du livre"
                        />
                    </div>
                    <div className="form-group">
                        <label>Auteur :</label>
                        <input
                            type="text"
                            name="author"
                            value={formData.author}
                            onChange={handleChange}
                            className="form-control"
                            required
                            placeholder="Nom de l'auteur"
                        />
                    </div>
                    <div className="form-group">
                        <label>Éditeur :</label>
                        <input
                            type="text"
                            name="publisher"
                            value={formData.publisher}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Nom de l'éditeur"
                        />
                    </div>
                    <div className="form-group">
                        <label>Nombre de pages :</label>
                        <input
                            type="number"
                            name="numberPages"
                            value={formData.numberPages}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Nombre de pages"
                        />
                    </div>
                    <button type="submit" className="btn btn-success" disabled={loading}>
                        <FaPlus /> {loading ? 'Création...' : 'Ajouter Livre'}
                    </button>
                </form>

                <div className="table-container">
                    <h3>Liste des Livres ({books.length})</h3>
                    {loading ? (
                        <div className="spinner"></div>
                    ) : (
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Titre</th>
                                    <th>Auteur</th>
                                    <th>Éditeur</th>
                                    <th>Pages</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {books.map(book => (
                                    <tr key={book._id}>
                                        <td>{book._id.substring(0, 8)}...</td>
                                        <td>{book.title}</td>
                                        <td>{book.author}</td>
                                        <td>{book.publisher || '-'}</td>
                                        <td>{book.numberPages || '-'}</td>
                                        <td>
                                            <button
                                                onClick={() => handleDelete(book._id)}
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

export default Books;