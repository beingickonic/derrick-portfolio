import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Dribbble } from 'lucide-react';

const Contact = () => {
    return (
        <section className="contact" id="contact">
            <motion.div
                className="contact-container"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
            >
                <h2>READY TO DEFY GRAVITY?</h2>
                <p>Let's build something extraordinary together.</p>
                <div className="cta-group">
                    <motion.a
                        href="mailto:derrickmuriithi07@gmail.com"
                        className="contact-btn interactive"
                        whileHover={{ scale: 1.05, backgroundColor: "#fff", color: "#000" }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Email Me
                    </motion.a>
                    <motion.a
                        href="https://wa.me/254728097596"
                        className="contact-btn outline interactive"
                        whileHover={{ scale: 1.05, borderColor: "var(--accent-primary)", color: "var(--accent-primary)" }}
                        whileTap={{ scale: 0.95 }}
                    >
                        WhatsApp
                    </motion.a>
                </div>

                <div className="social-links">
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon interactive"><Github size={24} /></a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon interactive"><Linkedin size={24} /></a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon interactive"><Twitter size={24} /></a>
                    <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="social-icon interactive"><Dribbble size={24} /></a>
                </div>

                <footer className="footer">
                    <p>&copy; {new Date().getFullYear()} Derrick Muriithi | <span style={{ color: 'var(--accent-primary)' }}>derrick.design</span></p>
                </footer>
            </motion.div>
        </section>
    );
};

export default Contact;
