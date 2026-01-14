import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Smartphone, Layout, Server, MapPin, Globe } from 'lucide-react';
import { personalInfo, projects } from '../data/projects';
import './Home.css';

const Home = () => {
    const navigate = useNavigate();

    const getPatternClass = (id) => {
        if (id.includes('da-mall')) return 'pattern-da-mall';
        if (id.includes('farya')) return 'pattern-farya';

        return 'pattern-med';
    };

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero-new">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="status-badge"
                >
                    <span className="pulsing-dot"></span>
                    Available for new opportunities
                </motion.div>

                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    Building Digital <span className="gradient-text">Experiences</span><br />
                    That Matter.
                </motion.h1>

                <motion.p
                    className="hero-sub"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    {personalInfo.about}
                </motion.p>

                <motion.div
                    className="skills-container"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    {personalInfo.skills.map((skill, index) => (
                        <div key={index} className="skill-pill">
                            {skill}
                        </div>
                    ))}
                </motion.div>

                <motion.div
                    style={{ display: 'flex', gap: '1rem' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                >
                    <a href="#projects" className="btn-primary">
                        View My Work <ArrowRight size={18} />
                    </a>
                    <a href="#contact" className="btn-secondary">
                        Contact Me
                    </a>
                </motion.div>
            </section>

            {/* Projects Section - Bento Grid */}
            <section id="projects" className="container section">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3rem' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Selected Works</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>A collection of mobile and web applications.</p>
                    </div>
                </div>

                <div className="grid-bento">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className="bento-card"
                            onClick={() => navigate(`/project/${project.id}`)}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div
                                className={`card-bg ${!project.image ? getPatternClass(project.id) : ''}`}
                                style={project.image ? { backgroundImage: `url(${project.image})` } : {}}
                            ></div>
                            <div className="card-overlay">
                                <span className="badge" style={{ alignSelf: 'flex-start', marginBottom: 'auto', background: 'rgba(0,0,0,0.5)', borderColor: 'transparent' }}>
                                    {project.category}
                                </span>
                                <h3 className="card-title">{project.title}</h3>
                                <p className="card-desc">{project.shortDescription}</p>
                                <div className="card-tags">
                                    {project.tags.slice(0, 3).map(tag => (
                                        <span key={tag} className="mini-tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="container section" style={{ marginBottom: '4rem' }}>
                <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', borderRadius: '24px' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Let's Build Something Amazing</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '600px', marginInline: 'auto' }}>
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'm just an email away.
                    </p>
                    <a href={`mailto:${personalInfo.email}`} className="btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 3rem' }}>
                        Get in Touch
                    </a>
                </div>
            </section>
        </div>
    );
};

export default Home;
