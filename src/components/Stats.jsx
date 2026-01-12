import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    { value: "3+", label: "Years Experience" },
    { value: "50+", label: "Projects Completed" },
    { value: "20+", label: "Happy Clients" },
    { value: "100%", label: "Satisfaction Rate" }
];

const Stats = () => {
    return (
        <section className="stats-section">
            <div className="stats-container">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        className="stat-item"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                    >
                        <div className="stat-value">{stat.value}</div>
                        <div className="stat-label">{stat.label}</div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Stats;
