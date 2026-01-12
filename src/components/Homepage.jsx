import React from 'react';
import { motion } from 'framer-motion';

const projects = [
    {
        id: 1,
        title: "Event Photography",
        category: "Photography & Video",
        desc: "Professional coverage for corporate events, weddings, and commercial shoots.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Brand Identity",
        category: "Graphic Design",
        desc: "Complete visual identity packages including logos, flyers, and company profiles.",
        image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "IT Infrastructure",
        category: "IT Support & Management",
        desc: "Network setup, hardware maintenance, and system administration for businesses.",
        image: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Web Interfaces",
        category: "Front-End Development",
        desc: "Responsive, high-performance websites built with React and modern CSS.",
        image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=800&q=80"
    },
];

const Homepage = () => {
    return (
        <section className="projects" id="work">
            <div className="project-grid">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        className="project-card interactive"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                    >
                        <div className="card-inner">
                            <div
                                className="project-visual"
                                style={{
                                    backgroundImage: `url(${project.image})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            ></div>
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <span className="category">{project.category}</span>
                                <p>{project.desc}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Homepage;
