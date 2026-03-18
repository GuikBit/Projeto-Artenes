import React from 'react';
import Image from 'next/image';
import CountUp from '../CountUp';
import { PhoneCall, Plus, UserPlus } from 'lucide-react';

interface HeroInfoProps {
    title?: string;
    subtitle?: string;
    description?: string;
}

export const HeroInfo: React.FC<HeroInfoProps> = ({}) => {
    return (
        <section className="w-full h-full flex items-center justify-center">
            <div className="flex flex-col md:grid md:grid-cols-3 gap-4 w-full h-full">
                {/* Métricas - mobile: grid 2 colunas (2+1 centralizada) | desktop: coluna vertical à esquerda */}
                {/*
                    Mobile: grid 2 cols → linha 1: Clientes + Conversões | linha 2: Ligações (centralizada)
                    Desktop: grid 1 col → Clientes, Ligações, Conversões (coluna vertical)
                */}
                <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-16 col-span-1 py-6 md:my-16 px-4 md:px-5 items-start md:items-center justify-items-center">
                    {/* 1. Clientes ativos — mobile: linha 1 esquerda | desktop: primeiro */}
                    <div className='border-b border-accent w-full max-w-[160px] md:max-w-none md:w-70 px-3 md:px-5 pb-3 order-1 md:order-1'>
                        <div className='w-full h-full flex flex-col gap-2 md:gap-5'>
                            <div className='flex items-center justify-start gap-2 md:gap-4'>
                                <UserPlus className="w-6 h-6 md:w-10 md:h-10 shrink-0" />
                                <CountUp
                                    from={0}
                                    to={100}
                                    separator=","
                                    direction="up"
                                    duration={1}
                                    className="text-2xl md:text-6xl font-bold text-white"
                                />
                            </div>
                            <span className="text-xs md:text-lg text-muted-foreground">Clientes ativos</span>
                        </div>
                    </div>
                    {/* 2. Aumento de conversões — mobile: linha 1 direita | desktop: terceiro */}
                    <div className='border-b border-accent w-full max-w-[160px] md:max-w-none md:w-70 px-3 md:px-5 pb-3 order-2 md:order-3'>
                        <div className='w-full h-full flex flex-col gap-2 md:gap-5'>
                            <div className='flex items-center justify-start gap-2 md:gap-4'>
                                <Plus className="w-6 h-6 md:w-10 md:h-10 shrink-0" />
                                <CountUp
                                    from={0}
                                    to={35}
                                    separator=","
                                    direction="up"
                                    duration={1}
                                    className="text-2xl md:text-6xl font-bold text-white"
                                />
                                <span className="text-2xl md:text-6xl font-bold text-white">%</span>
                            </div>
                            <span className="text-xs md:text-lg text-muted-foreground">Aumento de conversões</span>
                        </div>
                    </div>
                    {/* 3. Ligações produtivas — mobile: linha 2 centralizada | desktop: segundo */}
                    <div className='border-b border-accent col-span-2 md:col-span-1 w-full max-w-[200px] md:max-w-none md:w-70 px-3 md:px-5 pb-3 justify-self-center order-3 md:order-2'>
                        <div className='w-full h-full flex flex-col gap-2 md:gap-5'>
                            <div className='flex items-center justify-start gap-2 md:gap-4'>
                                <PhoneCall className="w-6 h-6 md:w-10 md:h-10 shrink-0" />
                                <CountUp
                                    from={0}
                                    to={500000}
                                    separator=","
                                    direction="up"
                                    duration={1}
                                    className="text-2xl md:text-6xl font-bold text-white"
                                />
                            </div>
                            <span className="text-xs md:text-lg text-muted-foreground">Ligações produtivas por semana</span>
                        </div>
                    </div>
                </div>

                {/* Print do sistema - abaixo no mobile, direita no desktop */}
                <div className="relative col-span-1 md:col-span-2 min-h-[250px] sm:min-h-[350px] md:min-h-0 overflow-hidden">
                    {/* Gradiente horizontal (desktop) */}
                    <div className="hidden md:block absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-surface-dark via-surface-dark/60 to-transparent w-100" />
                    {/* Gradiente vertical (mobile) */}
                    <div className="block md:hidden absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-surface-dark via-surface-dark/40 to-transparent h-24" />
                    <Image
                        src="/Agenda_dark.png"
                        alt="Print do sistema Omnia - Agenda"
                        fill
                        className="object-cover object-left-top"
                        sizes="(max-width: 768px) 100vw, 66vw"
                        priority
                    />
                </div>
            </div>
        </section>
    );
};

export default HeroInfo;