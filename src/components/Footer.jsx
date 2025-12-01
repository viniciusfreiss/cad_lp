import { motion } from 'framer-motion';

export default function Footer() {
    return (
        <footer className="bg-black py-12 border-t border-gray-900">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <div className="mb-6">
                        <h3 className="text-2xl font-black gradient-text mb-2">PUCRS ONLINE</h3>
                        <p className="text-gray-500 text-sm">Educação de excelência para líderes do futuro</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm text-gray-400">
                        <a href="#" className="hover:text-pucrs-gold transition-colors">Política de Privacidade</a>
                        <a href="#" className="hover:text-pucrs-gold transition-colors">Termos de Uso</a>
                        <a href="#" className="hover:text-pucrs-gold transition-colors">Contato</a>
                    </div>

                    <div className="text-gray-600 text-sm">
                        <p>&copy; 2025 PUCRS Online. Todos os direitos reservados.</p>
                        <p className="mt-2 text-xs">
                            CNPJ: 00.000.000/0001-00 | Credenciamento MEC
                        </p>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
