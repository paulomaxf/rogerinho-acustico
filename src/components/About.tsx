'use client';

import { ScrollReveal, StaggeredReveal } from './ui/ScrollReveal';

export default function About() {
  const highlights = [
    { icon: '🎤', title: 'Versatilidade', desc: 'Domínio de cinco estilos: MPB, Pop Rock, Samba, Reggae e Sertanejo' },
    { icon: '🎭', title: 'Presença de Palco', desc: 'Carisma e energia que envolvem o público do início ao fim' },
    { icon: '🎵', title: 'Repertório Atualizado', desc: 'Clássicos atemporais e sucessos contemporâneos sempre em dia' },
    { icon: '🤝', title: 'Profissionalismo', desc: 'Pontualidade, estrutura própria e adaptabilidade a qualquer evento' },
  ];

  const journey = [
    { year: '2009', title: 'Início da Carreira', desc: 'Primeiras apresentações em bares e festas de Nova Fátima - PR' },
    { year: '2013', title: 'Primeiros Shows Regionais', desc: 'Apresentações no Aguativa Resort, Tayayá Resort, Morro dos Anjos Resort e Dom Joaquim' },
    { year: '2017', title: 'Consolidação no Paraná', desc: 'Referência em eventos: casamentos, formaturas, festas de 15 anos, bodas, confraternizações e corporativos' },
    { year: '2021', title: 'Estrutura Própria', desc: 'Aquisição de som, iluminação e equipamentos para atendimento completo' },
    { year: '2024', title: 'Atualmente', desc: '30+ anos de carreira, 500+ shows, agenda lotada em todo Norte do Paraná' },
  ];

  return (
    <section
      id="sobre"
      className="relative py-24 lg:py-32 overflow-hidden"
      aria-labelledby="about-title"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <ScrollReveal delay={0}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-sm font-medium mb-4">
              Conheça minha história
            </span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 id="about-title" className="section-title">Sobre Mim</h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="section-subtitle">
              Mais de 30 anos levando emoção através da música para os mais variados palcos do Paraná
            </p>
          </ScrollReveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left - Bio */}
          <div className="space-y-6">
            <ScrollReveal delay={100}>
              <div className="card-stage relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 via-transparent to-crimson-500/5" aria-hidden="true" />
                <div className="relative p-6 lg:p-8">
                  <h3 className="font-display text-xl lg:text-2xl font-bold text-stage-50 mb-4">
                    Uma vida dedicada à música
                  </h3>
                  <div className="prose prose-invert max-w-none text-stage-300 leading-relaxed space-y-3 text-sm sm:text-base">
                    <p>
                      Natural de <span className="font-semibold text-gold-500">Nova Fátima - Paraná</span>, Rogerinho Acústico cresceu ouvindo os grandes mestres da música brasileira.
                      Desde criança, a música foi sua maior paixão e, aos 14 anos, pegou seu primeiro violão
                      e nunca mais largou.
                    </p>
                    <p>
                      Com <span className="font-semibold text-gold-500">mais de 30 anos de carreira</span>, sua trajetória inclui passagens marcantes:
                      <strong>ex-cantor principal da Banda New Sound</strong> e <strong>líder da Banda Via Brasil nos anos 90</strong>
                      (com passagem de <strong>Hugo Pena</strong> e técnicos de som <strong>PA</strong>),
                      consolidando experiência em grandes palcos e estúdios.
                    </p>
                    <p>
                      Atualmente em <strong>carreira solo em voz e violão</strong>, Rogerinho se apresentou nos principais palcos e casas da região:
                      <span className="font-semibold text-gold-500">Aguativa Resort, Tayayá Resort, Morro dos Anjos Resort, Dom Joaquim, Cachaçaria Água Doce, Dom Bistrô (Bandeirantes), Brasear Espetaria (Cornélio Procópio)</span>,
                      além de inúmeros <strong>Eventos Gerais</strong> como casamentos, aniversários de 15 anos, bodas, confraternizações e festas privadas.
                    </p>
                    <p>
                      Com mais de <span className="font-semibold text-gold-500">500 shows realizados</span>,
                      Rogerinho leva para cada palco não apenas técnica vocal apurada, mas principalmente
                      <span className="font-semibold text-gold-500">alma e verdade</span>. Cada apresentação
                      é pensada exclusivamente para o momento, criando uma conexão genuína com o público.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <StaggeredReveal staggerDelay={100} delay={200}>
              {highlights.map((item, index) => (
                <ScrollReveal key={item.title} delay={index * 50}>
                  <div className="card-stage group hover:border-gold-500/50 transition-all duration-500">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold-gradient/20 flex items-center justify-center text-xl group-hover:scale-110 group-hover:bg-gold-gradient/30 transition-all duration-300" aria-hidden="true">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-display text-base font-bold text-stage-50 mb-0.5">{item.title}</h4>
                        <p className="text-stage-400 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </StaggeredReveal>
          </div>

          {/* Right - Timeline */}
          <div className="relative">
            <ScrollReveal delay={150}>
              <h3 className="font-display text-xl lg:text-2xl font-bold text-stage-50 mb-6 text-center lg:text-left">
                Minha Jornada
              </h3>
            </ScrollReveal>

            {/* Timeline line */}
            <div className="hidden lg:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-500/30 via-gold-500/50 to-gold-500/30" aria-hidden="true" />

            <StaggeredReveal staggerDelay={150} delay={200}>
              {journey.map((item, index) => (
                <ScrollReveal key={item.year} delay={index * 50}>
                  <div className="relative lg:pl-20 pb-10 last:pb-0">
                    <div className="absolute left-0 top-1 lg:left-[calc(8rem_-_12px)] lg:top-2 z-10 flex items-center justify-center w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-gold-500 border-4 border-stage-950 shadow-gold-glow" aria-hidden="true">
                      <span className="text-stage-950 text-xs lg:text-sm font-bold">{index + 1}</span>
                    </div>
                    <div className="card-stage group relative">
                      <div className="p-4 lg:p-6">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-display text-lg font-bold text-gold-500 whitespace-nowrap">{item.year}</span>
                          <span className="w-10 h-px bg-gradient-to-r from-gold-500 to-transparent" aria-hidden="true" />
                        </div>
                        <h4 className="font-display text-base lg:text-lg font-bold text-stage-50 mb-1">{item.title}</h4>
                        <p className="text-stage-400 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </StaggeredReveal>
          </div>
        </div>
      </div>
    </section>
  );
}