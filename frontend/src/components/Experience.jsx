import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';

const Experience = () => {
    const experiences = [
        {
            type: 'work',
            title: 'Full Stack Developer Intern - Websight Works',
            company: 'Websight Works',
            period: 'Dec 2025 - Feb 2026',
            description: 'Full Stack Developer Internship experience focused on frontend and backend web application delivery.',
            achievements: [
                'Developed responsive web applications using Flask, MySQL, HTML, CSS, JavaScript, and Bootstrap.',
                'Implemented backend APIs and integrated databases for dynamic functionality.',
                'Collaborated with team members to deliver project requirements efficiently.',
                'Improved application usability through responsive user interface design.',
            ],
        },
        {
            type: 'work',
            title: 'IoT Intern - RIT Robotics Pvt. Ltd.',
            company: 'RIT Robotics Pvt. Ltd.',
            period: 'Jun 2023 - Jul 2023',
            description: 'IoT Internship focused on home automation systems and hardware interfacing.',
            achievements: [
                'Developed a Smart Home Appliance Control System using Arduino, HC-05 Bluetooth module, relay module, and sensors.',
                'Built a Bluetooth-based mobile application to remotely switch ON/OFF home appliances such as lights and fans.',
                'Integrated Bluetooth communication and sensor interfacing for real-time home automation.',
                'Gained hands-on experience in embedded systems, IoT application development, and hardware interfacing.',
            ],
        },
    ];

    const education = [
        {
            type: 'education',
            title: 'B.E. Computer Science & Engineering (Data Science)',
            company: 'D. Y. Patil College of Engineering & Technology, Kolhapur',
            period: '2023 - 2027',
            description: 'Score: 82.47%',
            achievements: [
                'Pursuing B.E. in Computer Science & Engineering (Data Science).',
            ],
        },
        {
            type: 'education',
            title: 'Diploma in Computer Engineering',
            company: 'Institute of Civil and Rural Engineering, Gargoti',
            period: '2021 - 2024',
            description: 'Score: 86.46%',
            achievements: [
                'Completed diploma focused on computer engineering fundamentals.',
            ],
        },
        {
            type: 'education',
            title: 'SSC',
            company: 'Shri Shahu Kumar Bhavan & H.B. Patil Jr. College, Majare Kasarwada',
            period: '2021',
            description: 'Score: 96.80%',
            achievements: [
                'Completed secondary education with distinction.',
            ],
        },
        {
            type: 'education',
            title: 'Certifications',
            company: 'Professional Certifications',
            period: '2023 - 2026',
            description: 'Resume-listed certifications and achievements',
            achievements: [
                'AI-ML Virtual Internship (EduSkills)',
                'Python Full Stack Developer (EduSkills)',
                'TCS iON Career Edge - Young Professional (TCS iON)',
            ],
        },
    ];

    const TimelineItem = ({ item, index, isLeft }) => (
        <motion.div
            className={`flex items-center gap-6 mb-12 ${isLeft ? 'md:flex-row-reverse' : ''}`}
            initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
        >
            {/* Content */}
            <div className={`flex-1 ${isLeft ? 'md:text-right' : ''}`}>
                <motion.div
                    className="card card-hover"
                    whileHover={{ scale: 1.02 }}
                >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                        <div className={isLeft ? 'md:order-2' : ''}>
                            <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                            <p className="text-primary-400 font-semibold">{item.company}</p>
                        </div>
                        <span className="text-sm px-3 py-1 glass rounded-full text-gray-400">
                            {item.period}
                        </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 mb-4 text-sm">{item.description}</p>

                    {/* Achievements */}
                    <ul className={`space-y-2 ${isLeft ? 'md:items-end md:flex md:flex-col' : ''}`}>
                        {item.achievements.map((achievement, idx) => (
                            <li key={idx} className="text-gray-500 text-sm flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full"></span>
                                {achievement}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>

            {/* Timeline Icon */}
            <div className="relative flex-shrink-0">
                <motion.div
                    className="w-12 h-12 bg-gradient-to-br from-primary-600 to-purple-600 rounded-full flex items-center justify-center text-xl glow-effect z-10 relative"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                >
                    {item.type === 'work' ? <FaBriefcase /> : <FaGraduationCap />}
                </motion.div>

                {/* Vertical Line */}
                {index < experiences.length - 1 && (
                    <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-0.5 h-24 bg-gradient-to-b from-primary-600 to-transparent"></div>
                )}
            </div>

            {/* Spacer for desktop */}
            <div className="hidden md:block flex-1"></div>
        </motion.div>
    );

    return (
        <section id="experience" className="section-padding">
            <div className="container-custom">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
                        Experience & <span className="gradient-text">Education</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Internship experience, education, certifications, and activities
                    </p>
                </motion.div>

                {/* Work Experience */}
                <div className="mb-16">
                    <motion.h3
                        className="text-2xl font-bold mb-8 flex items-center gap-3"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <FaBriefcase className="text-primary-500" />
                        Internship Experience
                    </motion.h3>

                    <div className="relative">
                        {experiences.map((item, index) => (
                            <TimelineItem
                                key={index}
                                item={item}
                                index={index}
                                isLeft={index % 2 === 0}
                            />
                        ))}
                    </div>
                </div>

                {/* Education */}
                <div>
                    <motion.h3
                        className="text-2xl font-bold mb-8 flex items-center gap-3"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <FaGraduationCap className="text-primary-500" />
                        Education, Certifications, and Activities
                    </motion.h3>

                    <div className="relative">
                        {education.map((item, index) => (
                            <TimelineItem
                                key={index}
                                item={item}
                                index={index}
                                isLeft={index % 2 === 0}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
