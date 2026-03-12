import { motion } from 'framer-motion';
import {
    Code2,
    Database,
    Layout,
    Server,
    Smartphone,
    Terminal
} from 'lucide-react';
import './About.css';

const About = () => {
    const skills = [
        { name: 'Frontend Development', icon: <Layout size={24} />, desc: 'React.js, Vue, HTML/CSS, Vanilla JS' },
        { name: 'Backend Development', icon: <Server size={24} />, desc: 'Node.js, Express, Python, Django' },
        { name: 'Database Management', icon: <Database size={24} />, desc: 'MongoDB, PostgreSQL, Redis' },
        { name: 'API Design', icon: <Code2 size={24} />, desc: 'RESTful APIs, GraphQL, WebSockets' },
        { name: 'DevOps & Tools', icon: <Terminal size={24} />, desc: 'Git, Docker, AWS, CI/CD' },
        { name: 'Mobile Development', icon: <Smartphone size={24} />, desc: 'React Native, Flutter' },
    ];

    return (
        <section id="about" className="about section-padding">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="section-title">
                        <span className="text-gradient">01.</span> About Me
                    </h2>
                    <div className="section-line"></div>
                </motion.div>

                <div className="about-content">
                    <motion.div
                        className="about-text"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <p>
                            Hello! My name is Vishwa and I enjoy creating things that live on the internet.
                            My interest in web development started back in 2018 when I decided to try editing
                            custom Tumblr themes — turns out hacking together HTML & CSS taught me a lot about
                            the web!
                        </p>
                        <p>
                            Fast-forward to today, and I've had the privilege of working at an advertising agency,
                            a start-up, a huge corporation, and a student-led design studio. My main focus these
                            days is building accessible, inclusive products and digital experiences for a variety of
                            clients.
                        </p>
                        <p>
                            I here to convert your ideas into a real product.
                        </p>
                    </motion.div>

                    <div className="skills-grid">
                        {skills.map((skill, index) => (
                            <motion.div
                                key={skill.name}
                                className="skill-card glass-panel"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.4, delay: 0.1 * index }}
                                whileHover={{ y: -5, scale: 1.02 }}
                            >
                                <div className="skill-icon">
                                    {skill.icon}
                                </div>
                                <h3>{skill.name}</h3>
                                <p>{skill.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
