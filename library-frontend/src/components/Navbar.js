import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBook, FaUsers, FaShoppingCart, FaHome } from 'react-icons/fa';  // ← Vérifiez que tous sont importés
const Navbar = () => {
    const location = useLocation();

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                <FaBook /> Library Microservices
            </Link>
            <ul className="navbar-menu">
                <li>
                    <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
                        <FaHome /> Dashboard
                    </Link>
                </li>
                <li>
                    <Link to="/customers" className={location.pathname === '/customers' ? 'active' : ''}>
                        <FaUsers /> Customers
                    </Link>
                </li>
                <li>
                    <Link to="/books" className={location.pathname === '/books' ? 'active' : ''}>
                        <FaBook /> Books
                    </Link>
                </li>
                <li>
                    <Link to="/orders" className={location.pathname === '/orders' ? 'active' : ''}>
                        <FaShoppingCart /> Orders
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;