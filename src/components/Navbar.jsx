import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navItems = ['Services', 'Process', 'Contact'];

    return (
        <>
            <motion.nav
                className="navbar"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <div className="logo interactive" style={{ zIndex: 1001 }}>
                    IKONIC <span style={{ color: 'var(--accent-primary)' }}>CREATIVES</span>
                </div>

                {/* Desktop Menu */}
                <ul className="nav-links">
                    {navItems.map((item) => (
                        <li key={item} className="interactive">
                            <a href={`#${item.toLowerCase() === 'services' ? 'about' : item.toLowerCase()}`}>{item}</a>
                        </li>
                    ))}
                </ul>

                {/* Mobile Hamburger */}
                <div className="mobile-menu-btn" onClick={toggleMenu} style={{ zIndex: 1001 }}>
                    {isOpen ? <X size={28} color="white" /> : <Menu size={28} color="white" />}
                </div>
            </motion.nav>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="mobile-sidebar"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: "spring", damping: 20 }}
                    >
                        <ul className="mobile-nav-links">
                            {navItems.map((item) => (
                                <li key={item} onClick={toggleMenu}>
                                    <a href={`#${item.toLowerCase() === 'services' ? 'about' : item.toLowerCase()}`}>{item}</a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
