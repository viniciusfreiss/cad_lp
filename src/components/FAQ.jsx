import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: 'O MBA é reconhecido pelo MEC?',
        answer: 'Sim! O MBA em Liderança e Gestão 4.0 é oferecido pela PUCRS, instituição credenciada pelo MEC, e o certificado tem validade nacional.'
    },
    {
        question: 'Qual a duração do programa?',
        answer: 'O programa tem duração de 12 meses, com aulas online ao vivo e gravadas, permitindo que você estude no seu ritmo.'
    },
    {
        question: 'Preciso ter formação específica?',
        answer: 'É necessário ter diploma de graduação em qualquer área. O MBA é voltado para profissionais que desejam desenvolver competências de liderança.'
    },
    {
        question: 'Como funcionam as mentorias?',
        answer: 'Você terá acesso a sessões mensais de mentoria em grupo com executivos de grandes empresas, além de networking exclusivo com a turma.'
    },
    {
        question: 'Posso parcelar o investimento?',
        answer: 'Sim! Oferecemos parcelamento em até 12x no cartão de crédito, além de condições especiais para pagamento à vista.'
    },
    {
        question: 'Há garantia de devolução?',
        answer: 'Sim! Você tem 7 dias de garantia incondicional. Se não ficar satisfeito, devolvemos 100% do seu investimento.'
    }
];

export default function FAQ() {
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
                        PERGUNTAS <span className="gradient-text">FREQUENTES</span>
                    </h2>
                    <p className="text-xl text-gray-400">Tire suas dúvidas sobre o programa</p>
                </motion.div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="border border-gray-800 rounded-xl overflow-hidden bg-pucrs-dark/50"
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-pucrs-gold/5 transition-colors"
                                >
                                    <h3 className="text-lg font-bold pr-4">{faq.question}</h3>
                                    {isOpen ? (
                                        <Minus className="text-pucrs-gold flex-shrink-0" size={24} />
                                    ) : (
                                        <Plus className="text-pucrs-gold flex-shrink-0" size={24} />
                                    )}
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
                                            <div className="px-6 pb-6 border-t border-gray-800">
                                                <p className="text-gray-300 pt-4">{faq.answer}</p>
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
