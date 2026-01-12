import React from 'react';
import { motion } from 'framer-motion';
import { Code, PenTool } from 'lucide-react';


const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-container">
                <motion.div
                    className="hero-text"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="hero-heading">
                        Hello, my name is <br />
                        <span className="highlight-text">Derrick Muriithi</span>
                    </h1>
                    <p className="hero-bio">
                        I am a multidisciplinary creative blending technical expertise with artistic vision.
                        As a Front-End Developer and Graphic Designer, I build digital experiences that are not just functional,
                        but visually stunning and intuitive.
                    </p>
                    <div className="cta-buttons">
                        <a href="#about" className="btn-primary">View Services</a>
                        <a href="/resume.pdf" download className="btn-outline">Download CV</a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {/* Placeholder for user image - using a stylized abstract shape for now */}
                    <div className="blob-shape">
                        <div className="image-placeholder"></div>
                    </div>

                    {/* Floating Elements */}
                    <motion.div
                        className="floating-badge"
                        style={{ top: '20%', left: '-10%' }}
                        animate={{ y: [0, 15, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <div style={{ color: '#61DAFB' }}><Code size={24} /></div>
                        <span>React Developer</span>
                    </motion.div>

                    <motion.div
                        className="floating-badge"
                        style={{ bottom: '20%', right: '-5%' }}
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                    >
                        <div style={{ color: '#ff0055' }}><PenTool size={24} /></div>
                        <span>UI/UX Designer</span>
                    </motion.div>

                    <motion.div
                        className="floating-badge"
                        style={{ top: '10%', right: '10%' }}
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                    >
                        <span style={{ fontSize: '2rem' }}>⚡</span>
                    </motion.div>
                </motion.div>
            </div>

            {/* Retaining the floating skills as background ambience if desired, or removing for cleaner look. Removed for now to match specific request. */}
        </section>
    );
};

export default Hero;
