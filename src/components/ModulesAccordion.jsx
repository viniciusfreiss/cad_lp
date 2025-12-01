import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, BookOpen, Users, TrendingUp, Brain, DollarSign, Target } from 'lucide-react';

const modules = [
    {
        icon: Brain,
        title: 'Liderança Exponencial',
        duration: '4 semanas',
        topics: [
            'Liderança em cenários de incerteza',
            'Gestão de mudanças organizacionais',
            'Tomada de decisão estratégica',
            'Desenvolvimento de visão sistêmica'
        ]
    },
    {
        icon: Users,
        title: 'Gestão de Pessoas 4.0',
        duration: '4 semanas',
        topics: [
            'Engajamento de times remotos e híbridos',
            'Cultura organizacional e valores',
            'Feedback e desenvolvimento contínuo',
            'Gestão de conflitos e mediação'
        ]
    },
    {
        icon: TrendingUp,
        title: 'Inovação e Transformação Digital',
        duration: '3 semanas',
        topics: [
            'Design Thinking e metodologias ágeis',
            'Intraempreendedorismo corporativo',
            'Gestão de projetos de inovação',
            'Cultura de experimentação'
        ]
    },
    {
        icon: Target,
        title: 'Estratégia e Execução',
        duration: '4 semanas',
        topics: [
            'Planejamento estratégico',
            'OKRs e métricas de performance',
            'Análise de mercado e competitividade',
            'Execução e gestão de resultados'
        ]
    },
    {
        icon: DollarSign,
        title: 'Finanças para Líderes',
        duration: '3 semanas',
        topics: [
            'Leitura e análise de demonstrativos',
            'Gestão de P&L e orçamento',
            'ROI e análise de investimentos',
            'Valuation e criação de valor'
        ]
    },
    {
        icon: BookOpen,
        title: 'Marketing e Comunicação Estratégica',
        duration: '3 semanas',
        topics: [
            'Posicionamento de marca pessoal',
            'Storytelling e narrativa corporativa',
            'Marketing digital para líderes',
            'Comunicação não-violenta'
        ]
    }
];

export default function ModulesAccordion() {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <section className="py-20 bg-[#1a2d42]">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl lg:text-5xl font-black mb-4">
                        O QUE VOCÊ VAI <span className="gradient-text">DOMINAR</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        6 módulos intensivos ao longo de 12 meses, com conteúdo prático e aplicável imediatamente na sua carreira
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto space-y-4">
                    {modules.map((module, index) => {
                        const Icon = module.icon;
                        const isOpen = openIndex === index;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="border-2 border-pucrs-gold/30 rounded-xl overflow-hidden bg-pucrs-primary/80 backdrop-blur-sm hover:border-pucrs-gold hover:shadow-lg hover:shadow-pucrs-gold/30 transition-all duration-300 hover:scale-[1.02]"
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-pucrs-gold/5 transition-colors"
                                >
                                    <div className="flex items-center gap-4 flex-1">
                                        <div className="bg-gradient-to-br from-pucrs-gold/20 to-pucrs-blue/20 p-3 rounded-lg glow-effect">
                                            <Icon className="text-pucrs-gold" size={24} />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold mb-1">{module.title}</h3>
                                            <p className="text-sm text-gray-500">{module.duration}</p>
                                        </div>
                                    </div>
                                    <ChevronDown
                                        className={`text-pucrs-gold transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                                            }`}
                                        size={24}
                                    />
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-6 pb-6 pt-2 border-t border-gray-800">
                                                <ul className="space-y-3">
                                                    {module.topics.map((topic, idx) => (
                                                        <motion.li
                                                            key={idx}
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: idx * 0.05 }}
                                                            className="flex items-start gap-3"
                                                        >
                                                            <div className="w-1.5 h-1.5 rounded-full bg-pucrs-gold mt-2 flex-shrink-0" />
                                                            <span className="text-gray-300">{topic}</span>
                                                        </motion.li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
