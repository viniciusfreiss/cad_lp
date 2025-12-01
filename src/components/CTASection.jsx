import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
    return (
        <section className="py-20 bg-gradient-to-br from-pucrs-primary via-[#1a2d42] to-pucrs-primary relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-pucrs-gold rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pucrs-gold rounded-full blur-3xl"></div>
            </div>

            <div className="section-container relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-4xl mx-auto"
                >
                    <h2 className="text-4xl lg:text-5xl font-black mb-6">
                        SUA CARREIRA EM <span className="gradient-text">OUTRO NÍVEL</span>
                    </h2>
                    <p className="text-xl text-gray-300 mb-8">
                        Garanta sua vaga na Pós-Graduação Online mais valorizada do mercado.
                        <br />
                        <span className="text-pucrs-gold font-bold">Condição exclusiva por tempo limitado.</span>
                    </p>

                    <div className="mb-10 bg-pucrs-primary/50 backdrop-blur-sm p-8 rounded-2xl border border-pucrs-gold/30 inline-block glow-effect">
                        <div className="text-gray-400 text-lg mb-2">Investimento Total</div>
                        <div className="flex items-center justify-center gap-3 mb-2">
                            <span className="text-2xl text-gray-500 line-through">R$ 599,00/mês</span>
                            <span className="bg-pucrs-gold text-black px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                                33% OFF
                            </span>
                        </div>
                        <div className="text-5xl lg:text-6xl font-black gradient-text mb-2">
                            12x de R$ 399,00
                        </div>
                        <div className="text-gray-400">ou R$ 4.290,00 à vista</div>
                    </div>

                    <div className="flex flex-col items-center gap-4">
                        <a
                            href="#hero"
                            className="btn-primary inline-flex items-center gap-2 text-xl font-bold px-12"
                        >
                            QUERO GARANTIR MINHA VAGA
                            <ArrowRight size={24} />
                        </a>
                        <p className="text-sm text-gray-500 mt-4 max-w-2xl mx-auto">
                            ✓ Garantia incondicional de 7 dias • ✓ Certificado Oficial PUCRS • ✓ Acesso vitalício ao material • ✓ Networking com grandes líderes
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
