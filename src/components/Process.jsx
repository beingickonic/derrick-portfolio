import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Code, Rocket } from 'lucide-react';

const Process = () => {
    const steps = [
        {
            icon: <Search size={32} />,
            title: "Discovery",
            desc: "I dive deep into your goals, audience, and competitors to build a strategy that wins."
        },
        {
            icon: <PenTool size={32} />,
            title: "Design",
            desc: "I craft intuitive, high-fidelity prototypes that align with your brand identity."
        },
        {
            icon: <Code size={32} />,
            title: "Development",
            desc: "I turn designs into pixel-perfect, responsive code using the latest tech stacks."
        },
        {
            icon: <Rocket size={32} />,
            title: "Launch & Support",
            desc: "I ensure a smooth deployment and provide ongoing support to keep you growing."
        }
    ];

    return (
        <section className="process" id="process">
            <div className="section-header">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    THE WORKFLOW
                </motion.h2>
                <p className="section-subtitle">How I take your project from concept to completion.</p>
            </div>

            <div className="process-grid">
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        className="process-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="process-icon">
                            {step.icon}
                            {index < steps.length - 1 && <div className="connector mobile-hide"></div>}
                        </div>
                        <h3>0{index + 1}. {step.title}</h3>
                        <p>{step.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Process;
