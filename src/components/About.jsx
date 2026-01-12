import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Zap, Layers } from 'lucide-react';

const Services = () => {
    const cards = [
        {
            icon: <Palette size={32} />,
            title: "Visual Design",
            desc: "Crafting pixel-perfect UIs, vector illustrations, and brand identities that leave a lasting impression."
        },
        {
            icon: <Code size={32} />,
            title: "Frontend Dev",
            desc: "Building scalable, performant web applications using modern stacks like React, Vite, and Tailwind."
        },
        {
            icon: <Zap size={32} />,
            title: "Motion & Interaction",
            desc: "Breathing life into static interfaces with smooth micro-interactions and physics-based animations."
        },
        {
            icon: <Layers size={32} />,
            title: "Product Strategy",
            desc: "Bridging the gap between engineering and design to deliver cohesive, user-centric products."
        }
    ];

    return (
        <section className="about" id="about">
            <div className="about-content">
                <motion.div
                    className="about-text"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">THE HYBRID <br /><span style={{ color: 'var(--accent-secondary)' }}>ADVANTAGE</span></h2>
                    <p className="main-desc">
                        I don't just design, and I don't just code. I translate <strong>concepts into reality</strong>.
                        As a multidisciplinary creative, I operate at the intersection of logic and imagination.
                    </p>
                    <p className="sub-desc">
                        With a background in both Graphic Design and Full-Stack Development, I speak the language of designers and engineers alike,
                        eliminating the friction between "what it looks like" and "how it works."
                    </p>
                </motion.div>

                <div className="services-grid">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            className="service-card interactive"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5, borderColor: 'var(--accent-primary)' }}
                        >
                            <div className="icon-box">{card.icon}</div>
                            <h3>{card.title}</h3>
                            <p>{card.desc}</p>
                        </motion.div>
                    ))}
                </div>


            </div>
        </section>
    );
};

export default Services;
