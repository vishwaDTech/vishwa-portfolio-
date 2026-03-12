import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            {/* Background Glow Effects */}
            <div className="glow glow-1"></div>
            <div className="glow glow-2"></div>

            <div className="container hero-container">
                <div className="hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="hero-subtitle"
                    >
                        Hi, my name is
                    </motion.div>

                    <motion.h1
                        className="hero-title"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <span className="text-gradient">Vishwa.</span>
                        <br />
                        I build things for the web.
                    </motion.h1>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        I'm a software engineer specializing in building (and occasionally designing)
                        exceptional digital experiences. Currently, I'm focused on building accessible,
                        human-centered products using modern web technologies.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <a href="#projects" className="btn btn-primary">
                            View My Work <ArrowRight size={18} />
                        </a>
                        <a href="/resume.pdf" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                            Resume <Download size={18} />
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
