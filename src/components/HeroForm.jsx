import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function HeroForm() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [submitted, setSubmitted] = useState(false);

    const onSubmit = (data) => {
        console.log('Form data:', data);
        setSubmitted(true);
    };

    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-pucrs-primary via-blue-900 to-pucrs-primary" style={{ backgroundImage: 'url(/hero-bg.png)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundBlendMode: 'overlay' }}>
            {/* Animated Background Elements */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-20 left-20 w-96 h-96 bg-pucrs-gold rounded-full blur-3xl animate-pulse-slow"></div>
                <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-pucrs-blue rounded-full blur-3xl animate-pulse-slow"></div>
                <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pucrs-accent rounded-full blur-3xl animate-float"></div>
            </div>

            <div className="section-container py-12 lg:py-20 relative z-10 flex flex-col h-full justify-center">
                {/* Header/Logo Area */}
                <div className="w-full mb-12 lg:mb-20 flex justify-start">
                    <img src="/pucrs-logo.svg" alt="PUCRS Online" className="h-10 lg:h-14 w-auto object-contain" />
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left: Value Proposition */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="mb-8 inline-block">
                            <span className="text-pucrs-gold text-xs lg:text-sm font-bold tracking-widest uppercase bg-pucrs-gold/10 px-4 py-2 rounded-full border border-pucrs-gold/30 backdrop-blur-sm">
                                Pós-Graduação 100% Online
                            </span>
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-black mb-6 leading-tight text-white">
                            MBA EM LIDERANÇA E{' '}
                            <span className="gradient-text block mt-2">GESTÃO 4.0</span>
                        </h1>
                        <p className="text-lg lg:text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
                            Acelere sua carreira com a certificação mais respeitada do mercado. Aprenda com grandes líderes e domine as competências do futuro.
                        </p>

                        <div className="space-y-5">
                            {[
                                'Certificação PUCRS: Excelência acadêmica reconhecida',
                                'Aulas com experts de Google, Amazon e Nubank',
                                'Networking qualificado com executivos de todo o país',
                                'Flexibilidade total: Estude onde e quando quiser'
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + idx * 0.1 }}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle2 className="text-pucrs-gold flex-shrink-0 mt-1" size={20} />
                                    <span className="text-gray-200 font-medium leading-tight">{item}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Lead Capture Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="bg-pucrs-primary/90 backdrop-blur-xl p-8 rounded-2xl border-2 border-pucrs-gold shadow-2xl shadow-pucrs-gold/30 glow-effect">
                            {!submitted ? (
                                <>
                                    <h3 className="text-2xl font-bold mb-2 text-white">Inscreva-se e garanta sua vaga</h3>
                                    <p className="text-gray-300 mb-6">Receba o programa completo e condições especiais da nova turma.</p>

                                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                        <div>
                                            <input
                                                {...register('name', { required: 'Nome é obrigatório' })}
                                                type="text"
                                                placeholder="Nome completo"
                                                className="w-full px-4 py-3 bg-pucrs-primary/70 border border-pucrs-gold/30 rounded-lg focus:border-pucrs-gold focus:outline-none focus:ring-2 focus:ring-pucrs-gold/50 transition-all text-white placeholder-gray-400"
                                            />
                                            {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>}
                                        </div>

                                        <div>
                                            <input
                                                {...register('email', {
                                                    required: 'Email é obrigatório',
                                                    pattern: {
                                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                        message: 'Email inválido'
                                                    }
                                                })}
                                                type="email"
                                                placeholder="Seu melhor e-mail profissional"
                                                className="w-full px-4 py-3 bg-pucrs-primary/70 border border-pucrs-gold/30 rounded-lg focus:border-pucrs-gold focus:outline-none focus:ring-2 focus:ring-pucrs-gold/50 transition-all text-white placeholder-gray-400"
                                            />
                                            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
                                        </div>

                                        <div>
                                            <input
                                                {...register('phone', { required: 'Telefone é obrigatório' })}
                                                type="tel"
                                                placeholder="WhatsApp (com DDD)"
                                                className="w-full px-4 py-3 bg-pucrs-primary/70 border border-pucrs-gold/30 rounded-lg focus:border-pucrs-gold focus:outline-none focus:ring-2 focus:ring-pucrs-gold/50 transition-all text-white placeholder-gray-400"
                                            />
                                            {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>}
                                        </div>

                                        <div>
                                            <select
                                                {...register('role', { required: 'Selecione sua situação' })}
                                                className="w-full px-4 py-3 bg-pucrs-primary/70 border border-pucrs-gold/30 rounded-lg focus:border-pucrs-gold focus:outline-none focus:ring-2 focus:ring-pucrs-gold/50 transition-all text-white"
                                            >
                                                <option value="" className="bg-pucrs-primary text-gray-400">Qual seu momento profissional?</option>
                                                <option value="gestor" className="bg-pucrs-primary">Já atuo como Gestor/Líder</option>
                                                <option value="empreendedor" className="bg-pucrs-primary">Sou Empreendedor</option>
                                                <option value="profissional" className="bg-pucrs-primary">Busco assumir liderança</option>
                                                <option value="estudante" className="bg-pucrs-primary">Estudante/Início de carreira</option>
                                            </select>
                                            {errors.role && <p className="text-red-400 text-sm mt-1">{errors.role.message}</p>}
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn-primary w-full flex items-center justify-center gap-2 text-lg font-bold"
                                        >
                                            QUERO GARANTIR MINHA VAGA
                                            <ArrowRight size={20} />
                                        </button>

                                        <p className="text-xs text-gray-400 text-center">
                                            Seus dados estão seguros. Ao se inscrever, você concorda com nossa Política de Privacidade.
                                        </p>
                                    </form>
                                </>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <CheckCircle2 className="text-pucrs-gold mx-auto mb-4" size={64} />
                                    <h3 className="text-2xl font-bold mb-2 text-white">Inscrição Recebida!</h3>
                                    <p className="text-gray-300">
                                        Você deu o primeiro passo para transformar sua carreira. Verifique seu e-mail para os próximos passos.
                                    </p>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
