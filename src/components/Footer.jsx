import { Github, Instagram, Facebook, Mail } from 'lucide-react';
import { socialLinks } from '../data/projects';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: 'var(--bg-secondary)',
            padding: '3rem 0',
            borderTop: '1px solid var(--border-color)',
            marginTop: 'auto'
        }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' }}>
                    <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}>
                        <Github size={24} />
                    </a>
                    <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}>
                        <Instagram size={24} />
                    </a>
                    <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}>
                        <Facebook size={24} />
                    </a>
                    <a href={`mailto:${socialLinks.email}`} style={{ color: 'var(--text-secondary)' }}>
                        <Mail size={24} />
                    </a>
                </div>
                <p style={{ color: 'var(--text-secondary)' }}>
                    &copy; {new Date().getFullYear()} Abdelhamid Merghemi. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
