import { motion } from 'framer-motion';
import { Award, Users, Globe, TrendingUp } from 'lucide-react';

const stats = [
    { icon: Award, value: '98%', label: 'Taxa de Satisfação' },
    { icon: Users, value: '5.000+', label: 'Alunos Formados' },
    { icon: Globe, value: '150+', label: 'Empresas Parceiras' },
    { icon: TrendingUp, value: '40%', label: 'Aumento Salarial Médio' }
];

const companies = [
    'Google', 'Amazon', 'Nubank', 'XP Investimentos',
    'Mercado Livre', 'iFood', 'Stone', 'Banco Inter'
];

export default function SocialProof() {
    return (
        <section className="py-20 bg-pucrs-primary">
            <div className="section-container">
                {/* Stats Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
                >
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="bg-gradient-to-br from-pucrs-gold/20 to-pucrs-blue/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 glow-effect animate-float">
                                    <Icon className="text-pucrs-gold" size={40} />
                                </div>
                                <div className="text-4xl font-black gradient-text mb-2">{stat.value}</div>
                                <div className="text-gray-400">{stat.label}</div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Authority Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h3 className="text-2xl font-bold mb-8 text-gray-400">
                        NOSSOS ALUNOS TRABALHAM NAS MAIORES EMPRESAS DO BRASIL
                    </h3>
                    <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
                        {companies.map((company, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="text-xl font-bold text-gray-600 hover:text-pucrs-gold transition-colors"
                            >
                                {company}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
