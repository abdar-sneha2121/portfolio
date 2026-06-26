import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const Portfolio = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const filters = ['All', 'AI/ML', 'Analytics', 'Web Development'];

    const projects = [
        {
            id: 1,
            title: 'ResearchPilot - AI-Powered Research Assistant',
            category: 'AI/ML',
            image: '🧠',
            description: 'Developed an AI-powered research assistant to automate literature review, research gap identification, and scientific document analysis. Implemented Retrieval-Augmented Generation (RAG) using FAISS vector database for semantic search across uploaded research papers. Built a multi-agent pipeline to extract models, datasets, evaluation metrics, and generate corpus-grounded research summaries. Integrated SQLite for persistent storage and REST APIs for efficient communication between frontend and backend modules.',
            tech: ['Python', 'Flask', 'React.js', 'LLM', 'RAG', 'FAISS', 'SQLite', 'REST APIs'],
            liveUrl: 'https://snehaabdar.in',
            githubUrl: '#',
        },
        {
            id: 2,
            title: 'Insightify - AI-Powered YouTube Comment Analytics Platform',
            category: 'Analytics',
            image: '📊',
            description: 'Developed a full-stack analytics platform with a React.js web dashboard and Flask backend for YouTube comment analysis. Integrated the YouTube Data API to fetch video comments and implemented sentiment analysis using NLTK, TextBlob, and Transformer-based machine learning models. Built interactive dashboards with charts to visualize audience sentiment, engagement trends, keyword frequency, and comment insights. Designed REST APIs for seamless communication between the React.js frontend and Flask backend, with MySQL for efficient data storage and management.',
            tech: ['React.js', 'Flask', 'Python', 'REST APIs', 'YouTube Data API', 'MySQL', 'NLTK', 'TextBlob', 'PyTorch', 'Transformers', 'Tailwind CSS'],
            liveUrl: 'https://snehaabdar.in',
            githubUrl: '#',
        },
        {
            id: 3,
            title: 'LandSecure - Digital Land Ownership & Verification System',
            category: 'Web Development',
            image: '🛡️',
            description: 'Developed a secure web-based platform for transparent access to land ownership records and property verification. Implemented user authentication, role-based access control, and REST APIs for secure data exchange. Integrated MySQL database for efficient storage and management of land records. Reduced manual verification efforts by providing a centralized digital record management system.',
            tech: ['React.js', 'Flask', 'MySQL', 'REST APIs', 'HTML5', 'CSS3', 'JavaScript'],
            liveUrl: 'https://snehaabdar.in',
            githubUrl: '#',
        },
    ];

    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter(project => project.category === activeFilter);

    return (
        <section id="portfolio" className="section-padding bg-gray-900/30">
            <div className="container-custom">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
                        Recent <span className="gradient-text">Works</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Projects built using full-stack, AI, analytics, and secure web technologies
                    </p>
                </motion.div>

                {/* Filter Buttons */}
                <motion.div
                    className="flex flex-wrap justify-center gap-4 mb-12"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    {filters.map((filter) => (
                        <motion.button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeFilter === filter
                                ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white'
                                : 'glass glass-hover text-gray-300'
                                }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {filter}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    layout
                >
                    <AnimatePresence>
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                className="card group cursor-pointer overflow-hidden"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                layout
                            >
                                {/* Project Image/Icon */}
                                <div className="relative w-full h-48 bg-gradient-to-br from-primary-900/30 to-purple-900/30 rounded-xl mb-4 flex items-center justify-center text-6xl overflow-hidden">
                                    {project.image}

                                    {/* Overlay on Hover */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary-600/90 to-purple-600/90 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                                        <motion.a
                                            href={project.liveUrl}
                                            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            <FaExternalLinkAlt className="text-white" />
                                        </motion.a>
                                        <motion.a
                                            href={project.githubUrl}
                                            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            <FaGithub className="text-white" />
                                        </motion.a>
                                    </div>
                                </div>

                                {/* Project Info */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-xl font-bold group-hover:gradient-text transition-all duration-300">
                                            {project.title}
                                        </h3>
                                        <span className="text-xs px-3 py-1 bg-primary-600/20 text-primary-400 rounded-full">
                                            {project.category}
                                        </span>
                                    </div>

                                    <p className="text-gray-400 text-sm">
                                        {project.description}
                                    </p>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="text-xs px-2 py-1 glass rounded-md text-gray-300"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* View More */}
                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <a href="#" className="btn-secondary inline-block">
                        View All Projects
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Portfolio;
