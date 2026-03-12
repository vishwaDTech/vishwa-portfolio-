import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: 'E-Commerce Platform',
            description: 'A full-featured e-commerce platform built with React, Node.js, and MongoDB. Includes user authentication, product search, cart functionality, and Stripe payment integration.',
            image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop',
            tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            github: '#',
            demo: '#'
        },
        {
            id: 2,
            title: 'Task Management App',
            description: 'A collaborative task management application with real-time updates using WebSockets. Features Kanban boards, task assignments, and progress tracking.',
            image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=1000&auto=format&fit=crop',
            tags: ['Vue.js', 'Firebase', 'Tailwind CSS'],
            github: '#',
            demo: '#'
        },
        {
            id: 3,
            title: 'AI Image Generator',
            description: 'A web application that interfaces with OpenAI\'s DALL-E API to generate custom images based on text prompts. Includes user galleries and image downloading.',
            image: 'https://images.unsplash.com/photo-1675271591211-126ad94e495b?q=80&w=1000&auto=format&fit=crop',
            tags: ['React', 'Python', 'FastAPI', 'OpenAI API'],
            github: '#',
            demo: '#'
        }
    ];

    return (
        <section id="projects" className="projects section-padding">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="section-title">
                        <span className="text-gradient">03.</span> Some Things I've Built
                    </h2>
                    <div className="section-line"></div>
                </motion.div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className="project-card glass-panel"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: 0.1 * index }}
                        >
                            <div className="project-image">
                                <img src={project.image} alt={project.title} loading="lazy" />
                                <div className="project-overlay">
                                    <div className="project-links">
                                        <a href={project.github} aria-label="Github Repo"><Github size={24} /></a>
                                        <a href={project.demo} aria-label="Live Demo"><ExternalLink size={24} /></a>
                                    </div>
                                </div>
                            </div>

                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                                <ul className="project-tags">
                                    {project.tags.map(tag => (
                                        <li key={tag}>{tag}</li>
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

export default Projects;
