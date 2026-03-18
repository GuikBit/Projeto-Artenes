"use client";

import React, { useRef } from 'react';
import { LaserFlow } from '../LaserFlow';
import { Hero } from './hero';
import { Button } from '../ui/button';
import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';
import { HeroInfo } from './HeroInfo';
import { useIsMobile } from '../ui/use-mobile';


function LaserFlowBoxExample() {
  const revealImgRef = useRef(null);

  const isMobile = useIsMobile();

  return (
    // <div
    //   className="min-h-[1500px] md:min-h-[1200px] relative overflow-hidden bg-surface-dark"
    //   onMouseMove={(e) => {
    //     const rect = e.currentTarget.getBoundingClientRect();
    //     const x = e.clientX - rect.left;
    //     const y = e.clientY - rect.top;
    //     const el = revealImgRef.current;
    //     if (el) {
    //       el.style.setProperty('--mx', `${x}px`);
    //       el.style.setProperty('--my', `${y + rect.height * 0.5}px`);
    //     }
    //   }}
    //   onMouseLeave={() => {
    //     const el = revealImgRef.current;
    //     if (el) {
    //       el.style.setProperty('--mx', '-9999px');
    //       el.style.setProperty('--my', '-9999px');
    //     }
    //   }}
    // >
      <div 
      style={{ 
        height: isMobile?'1500px':'1200px', 
        position: 'relative', 
        overflow: 'hidden',
        backgroundColor: '#060010'
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const el = revealImgRef.current;
        if (el) {
          el.style.setProperty('--mx', `${x}px`);
          el.style.setProperty('--my', `${y + rect.height * 0.5}px`);
        }
      }}
      onMouseLeave={() => {
        const el = revealImgRef.current;
        if (el) {
          el.style.setProperty('--mx', '-9999px');
          el.style.setProperty('--my', '-9999px');
        }
      }}
    >
      <LaserFlow
        horizontalBeamOffset={0.1}
        verticalBeamOffset={0.0}
        color="#365bd1"
      />

      <div className='absolute top-30 left-1/2 -translate-x-1/2 z-10  backdrop-blur-md py-3 rounded-3xl w-[96%] md:w-[80%]'>
        <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
            <div className="absolute top-1/4 right-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[100px]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
                {/* Badge */}
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5">
                    <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">
                    Plataforma líder em automação com IA
                    </span>
                </div>

                {/* Headline */}
                <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                    A plataforma completa para{" "}
                    <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
                    comunicação inteligente
                    </span>
                </h1>

                {/* Subheadline */}
                <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
                    <span className='text-muted-foreground'>Discador</span> automático com IA, <span className='text-muted-foreground'>URA</span> inteligente e atendimento <span className='text-muted-foreground'>omnichannel</span>.
                    Automatize seu atendimento com o nosso <span className='text-muted-foreground'>Agente de IA</span> e aumente suas vendas em até <span className='text-muted-foreground'>80%</span> comprovadamente testado e aprovador por nossos clientes.
                </p>

                {/* CTA Buttons */}
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Button size="lg" className="w-full sm:w-auto" asChild>
                    <Link href="#cta">
                        Começar Grátis
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
                    <Link href="#demo">
                        <Play className="mr-2 h-4 w-4" />
                        Ver Demonstração
                    </Link>
                    </Button>
                </div>

            
            </div>
        </div>
      </div>
      
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translateX(-50%)',
        borderRadius: '20px',
        border: '2px solid var(--accent)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '2rem',
        zIndex: 6,
        overflow: 'hidden'

      }}
      className="w-[96%] md:w-[86%] h-[29%] md:h-[55%] bg-surface-dark">
        <HeroInfo />
      </div>

      <img
        ref={revealImgRef}
        src="/path/to/image.jpg"
        alt="Reveal effect"
        style={{
          position: 'absolute',
          width: '100%',
          top: '-50%',
          zIndex: 5,
          mixBlendMode: 'lighten',
          opacity: 0.3,
          pointerEvents: 'none',
          '--mx': '-9999px',
          '--my': '-9999px',
          WebkitMaskImage: 'radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)',
          maskImage: 'radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat'
        }}
        horizontalSizing={0.89}
        verticalSizing={5}
        wispDensity={2.4}
        wispSpeed={15}
        wispIntensity={5}
        flowSpeed={0.35}
        flowStrength={0.25}
        fogIntensity={0.45}
        fogScale={0.3}
        fogFallSpeed={0.6}
        decay={1.1}
        falloffStart={1.2}
        />
    </div>
  );
}

export default LaserFlowBoxExample;