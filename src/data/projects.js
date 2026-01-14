import daMallImg from '../assets/projects/da-mall.png';
import faryaImg from '../assets/projects/farya.png';
import medSeleraImg from '../assets/projects/med-selera.png';

// DA-Mall Gallery Images
import daMall1 from '../assets/projects/da-mall/1.jpg';
import daMall2 from '../assets/projects/da-mall/2.jpg';
import daMall3 from '../assets/projects/da-mall/3.jpg';
import daMall4 from '../assets/projects/da-mall/4.jpg';
import daMall5 from '../assets/projects/da-mall/5.jpg';

// Farya Gallery Images
import farya1 from '../assets/projects/farya/1.png';
import farya2 from '../assets/projects/farya/2.png';
import farya3 from '../assets/projects/farya/3.png';
import farya4 from '../assets/projects/farya/4.png';
import farya5 from '../assets/projects/farya/5.png';

// Med Selera Gallery Images
import medSelera1 from '../assets/projects/med-selera/1.png';
import medSelera2 from '../assets/projects/med-selera/2.png';
import medSelera3 from '../assets/projects/med-selera/3.png';
import medSelera4 from '../assets/projects/med-selera/4.png';

export const projects = [
    {
        id: 'da-mall',
        title: 'DA-Mall Seller',
        category: 'E-commerce',
        shortDescription: 'A powerful seller dashboard for managing digital stores.',
        description: 'A comprehensive mobile solution designed for sellers to manage their entire e-commerce lifecycle. From creating custom store themes to managing product inventory and tracking sales, DA-Mall Seller empowers entrepreneurs to build their digital presence from their phone.',
        tags: ['Flutter', 'Dart', 'State Management', 'Android', 'iOS'],
        link: 'https://play.google.com/store/apps/details?id=dz.damall.seller',
        image: daMallImg,
        images: [daMall1, daMall2, daMall3, daMall4, daMall5],
        isWeb: false,
        platform: 'Mobile (Android/iOS)'
    },
    {
        id: 'farya',
        title: 'Farya Delivery',
        category: 'Logistics',
        shortDescription: 'Real-time delivery logistics with Google Maps integration.',
        description: 'An intelligent delivery marketplace connecting clients with couriers. Features include real-time location tracking via Google Maps, automated offer negotiation, and a seamless status update system for safer, faster deliveries.',
        tags: ['Flutter', 'Google Maps API', 'Geolocation', 'Real-time Database'],
        link: '',
        image: faryaImg,
        images: [farya1, farya2, farya3, farya4, farya5],
        isWeb: false,
        platform: 'Mobile (Android/iOS)'
    },
    {
        id: 'med-selera',
        title: 'Med SELERA',
        category: 'EdTech',
        shortDescription: 'Interactive medical residency exam prep platform.',
        description: 'A web-based educational platform helping medical students prepare for residency exams. Features interactive sessions, archived clinical cases, and a structured learning path covering clinical and biological modules.',
        tags: ['React', 'Web Platform', 'Education', 'Interactive UI'],
        link: 'https://medselera.com/',
        image: medSeleraImg,
        images: [medSelera1, medSelera2, medSelera3, medSelera4],
        isWeb: true,
        platform: 'Web Platform'
    }
];

export const socialLinks = {
    email: 'abdelhamidmerghemi@gmail.com',
    github: 'https://github.com/abdelhamidmerghemi',
    instagram: 'https://www.instagram.com/abdelhamid_m_dev/',
    facebook: 'https://www.facebook.com/www.abdomerghemi.co/'
};

export const personalInfo = {
    name: 'Abdelhamid Merghemi',
    title: 'Senior Mobile & Cross-Platform Developer',
    location: 'Constantine, Algeria',
    university: 'University Constantine 2',
    headline: 'Crafting High-Performance Mobile Experiences',
    about: 'I am a dedicated Mobile Developer specializing in Flutter and Cross-Platform solutions. With a strong foundation from University Constantine 2, I bridge the gap between complex logic and beautiful, fluid user interfaces. My passion lies in building scalable Android & iOS applications that not only look stunning but perform flawlessly. Whether it\'s e-commerce, logistics, or ed-tech, I turn ideas into deployable, high-quality products.',
    skills: [
        'Flutter', 'Dart', 'Android', 'iOS', 'GetX/Provider',
        'React.js', 'Firebase', 'Google Maps API', 'REST APIs',
        'UI/UX Design', 'Git', 'Clean Architecture'
    ]
};
