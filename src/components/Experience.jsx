import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import './Experience.css';

const Experience = () => {
    const experiences = [
        {
            id: 1,
            role: 'Senior Software Engineer',
            company: 'Tech Innovators Inc.',
            period: '2021 - Present',
            description: [
                'Led the development of a microservices architecture that improved system scalability by 40%.',
                'Mentored junior engineers and conducted code reviews to maintain high code quality standards.',
                'Collaborated with cross-functional teams to deliver enterprise-level applications on time.',
            ]
        },
        {
            id: 2,
            role: 'Software Engineer',
            company: 'Digital Solutions LLC',
            period: '2019 - 2021',
            description: [
                'Developed and maintained multiple React-based web applications for various clients.',
                'Implemented responsive designs and ensured cross-browser compatibility.',
                'Integrated third-party APIs and optimized database queries to improve application performance by 25%.',
            ]
        },
        {
            id: 3,
            role: 'Frontend Developer',
            company: 'Creative Web Agency',
            period: '2018 - 2019',
            description: [
                'Built interactive user interfaces using HTML, CSS, and vanilla JavaScript.',
                'Collaborated with designers to translate wireframes into pixel-perfect web pages.',
                'Participated in agile ceremonies and contributed to continuous improvement initiatives.',
            ]
        }
    ];

    return (
        <section id="experience" className="experience section-padding">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="section-title">
                        <span className="text-gradient">02.</span> Experience
                    </h2>
                    <div className="section-line"></div>
                </motion.div>

                <div className="timeline">
                    <div className="timeline-line"></div>

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            className="timeline-item"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <div className="timeline-dot">
                                <Briefcase size={16} />
                            </div>

                            <div className="timeline-content glass-panel">
                                <div className="timeline-header">
                                    <h3>{exp.role}</h3>
                                    <span className="timeline-period">{exp.period}</span>
                                </div>
                                <h4 className="timeline-company">{exp.company}</h4>
                                <ul className="timeline-desc">
                                    {exp.description.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
