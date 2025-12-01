import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap } from 'lucide-react';

const mentors = [
    {
        name: 'Dr. Carlos Silva',
        role: 'VP de Inovação - Google Brasil',
        image: '/mentor-1.png',
        expertise: ['Transformação Digital', 'Liderança Ágil', 'Inovação']
    },
    {
        name: 'Dra. Ana Rodrigues',
        role: 'Chief Strategy Officer - Amazon',
        image: '/mentor-2.png',
        expertise: ['Estratégia Corporativa', 'Gestão de Pessoas', 'Scaling']
    }
];

export default function MentorShowcase() {
    return (
        <section className="py-20 bg-pucrs-primary relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 right-0 w-96 h-96 bg-pucrs-gold rounded-full blur-3xl"></div>
            </div>

            <div className="section-container relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl lg:text-5xl font-black mb-4">
                        APRENDA COM OS <span className="gradient-text">MELHORES</span>
                    </h2>
                    <p className="text-xl text-pucrs-text-dark max-w-3xl mx-auto">
                        Professores que são executivos de grandes empresas globais
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {mentors.map((mentor, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-pucrs-primary/90 rounded-2xl overflow-hidden border-2 border-pucrs-gold/40 hover:border-pucrs-gold hover:shadow-2xl hover:shadow-pucrs-gold/50 transition-all duration-300 hover:scale-105 glow-effect"
                        >
                            <div className="aspect-square overflow-hidden">
                                <img
                                    src={mentor.image}
                                    alt={mentor.name}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-bold mb-2">{mentor.name}</h3>
                                <p className="text-pucrs-gold mb-4 font-semibold">{mentor.role}</p>
                                <div className="flex flex-wrap gap-2">
                                    {mentor.expertise.map((skill, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-gradient-to-r from-pucrs-gold/20 to-pucrs-blue/20 text-pucrs-gold text-sm rounded-full border-2 border-pucrs-gold/50 hover:border-pucrs-gold transition-all"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
                >
                    {[
                        { icon: GraduationCap, value: '20+', label: 'Professores' },
                        { icon: Briefcase, value: '15+', label: 'Anos de Experiência Média' },
                        { icon: Award, value: '100%', label: 'Executivos Ativos' }
                    ].map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={index} className="text-center">
                                <Icon className="text-pucrs-gold mx-auto mb-3" size={32} />
                                <div className="text-3xl font-black gradient-text mb-1">{stat.value}</div>
                                <div className="text-sm text-pucrs-text-dark">{stat.label}</div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
