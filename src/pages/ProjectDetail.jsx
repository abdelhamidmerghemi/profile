import { useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Calendar, Tag, Layers } from 'lucide-react';
import { projects } from '../data/projects';
import './ProjectDetail.css';

const ProjectDetail = () => {
    const { id } = useParams();
    const project = projects.find(p => p.id === id);
    const carouselRef = useRef(null);

    if (!project) {
        return (
            <div className="container section" style={{ textAlign: 'center', paddingTop: '10rem' }}>
                <h2>Project not found</h2>
                <Link to="/" className="btn-primary">Go Home</Link>
            </div>
        );
    }

    return (
        <div className="project-detail-container">
            {/* Background Blur Effect */}
            <div className="project-header-hero">
                <div
                    className="hero-bg"
                    style={{ backgroundImage: `url(${project.image})` }}
                ></div>
                <div className="hero-content container">
                    <Link to="/#projects" className="btn-secondary" style={{ position: 'absolute', top: '2rem', left: '2rem' }}>
                        <ArrowLeft size={16} /> Back
                    </Link>

                    <motion.div
                        className="hero-thumb-wrapper"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <img src={project.image} alt={project.title} className="hero-thumb" />
                    </motion.div>
                </div>
            </div>

            <div className="container">
                <div className="detail-grid">
                    {/* Left Column: Description */}
                    <div className="detail-info">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="status-badge" style={{ marginBottom: '1rem', width: 'fit-content' }}>
                                {project.category}
                            </div>
                            <h1>{project.title}</h1>
                            <p className="detail-desc">{project.description}</p>

                            {project.link && (
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-primary">
                                    View Live Project <ExternalLink size={18} />
                                </a>
                            )}
                        </motion.div>
                    </div>

                    {/* Right Column: Meta Info */}
                    <div className="meta-panel">
                        <div className="meta-item">
                            <span className="meta-label"><Layers size={14} style={{ display: 'inline', marginRight: '5px' }} /> Tech Stack</span>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                                {project.tags.map(tag => (
                                    <span key={tag} className="mini-tag" style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)' }}>{tag}</span>
                                ))}
                            </div>
                        </div>

                        <div className="meta-item">
                            <span className="meta-label">Platform</span>
                            <div className="meta-value">{project.platform}</div>
                        </div>
                    </div>
                </div>

                {/* Gallery Section */}
                {project.images && project.images.length > 0 && (
                    <div className="gallery-section">
                        <h2 style={{ marginBottom: '2rem' }}>App Interface</h2>
                        <motion.div
                            className="gallery-carousel"
                            ref={carouselRef}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            {project.images.map((img, index) => (
                                <div key={index} className={`gallery-item ${project.isWeb ? 'gallery-item-web' : ''}`}>
                                    <img src={img} alt={`${project.title} screen ${index + 1}`} className="gallery-img" />
                                </div>
                            ))}
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectDetail;
