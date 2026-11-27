'use client';

import { useState } from 'react';
import { ScrollReveal, StaggeredReveal } from './ui/ScrollReveal';

const repertoireData = {
  sertanejo: {
    label: 'Sertanejo',
    icon: '🎵',
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-500/10 border-amber-500/20',
    songs: [
      'Evidências - Chitãozinho & Xororó',
      'Fio de Cabelo - Chitãozinho & Xororó',
      'É o Amor - Zezé Di Camargo & Luciano',
      'Boate Azul - Milionário & José Rico',
      'Página de Amigos - Gilberto & Gilmar',
    ],
  },
  pagode: {
    label: 'Pagode',
    icon: '🥁',
    color: 'from-rose-500 to-pink-500',
    bgColor: 'bg-rose-500/10 border-rose-500/20',
    songs: [
      'Deixa a Vida Me Levar - Zeca Pagodinho',
      'Maneiras - Zeca Pagodinho',
      'Camarão Que Dorme a Onda Leva - Zeca Pagodinho',
      'Me Liga - Exaltasamba',
      'Tá Vendo Aquela Lua - Exaltasamba',
    ],
  },
  samba: {
    label: 'Samba',
    icon: '🎶',
    color: 'from-red-500 to-rose-500',
    bgColor: 'bg-red-500/10 border-red-500/20',
    songs: [
      'Não Deixe o Samba Morrer - Alcione',
      'Você Me Vira a Cabeça - Alcione',
      'O Show Tem Que Continuar - Fundo de Quintal',
      'Vou Festejar - Beth Carvalho',
      'Aquarela do Brasil - Ary Barroso',
    ],
  },
  mpb: {
    label: 'MPB',
    icon: '🎸',
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-500/10 border-emerald-500/20',
    songs: [
      'Garota de Ipanema - Tom Jobim / Vinicius',
      'Chega de Saudade - João Gilberto',
      'Águas de Março - Elis Regina / Tom Jobim',
      'Construção - Chico Buarque',
      'Sampa - Caetano Veloso',
    ],
  },
};

type GenreKey = keyof typeof repertoireData;

export default function Repertoire() {
  const [activeGenre, setActiveGenre] = useState<GenreKey>('sertanejo');
  const [searchTerm, setSearchTerm] = useState('');

  const genres = Object.keys(repertoireData) as GenreKey[];
  const currentGenre = repertoireData[activeGenre];
  const filteredSongs = currentGenre.songs.filter(song =>
    song.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section
      id="repertorio"
      className="relative py-24 lg:py-32 overflow-hidden"
      aria-labelledby="repertoire-title"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal delay={0}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-sm font-medium mb-4">
              Repertório Ecletico
            </span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 id="repertoire-title" className="section-title">Meu Repertório</h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="section-subtitle">
              20 músicas selecionadas para animar qualquer tipo de evento
            </p>
          </ScrollReveal>
        </div>

        {/* Genre Tabs */}
        <ScrollReveal delay={100}>
          <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Estilos musicais">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setActiveGenre(genre)}
                role="tab"
                aria-selected={activeGenre === genre}
                aria-controls={`panel-${genre}`}
                id={`tab-${genre}`}
                className={`relative px-4 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 whitespace-nowrap ${
                  activeGenre === genre
                    ? 'bg-gold-gradient text-stage-950 shadow-gold-glow'
                    : 'bg-stage-900/50 text-stage-400 border border-stage-700/50 hover:border-gold-500/30 hover:text-stage-50'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <span aria-hidden="true">{repertoireData[genre].icon}</span>
                  {repertoireData[genre].label}
                </span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Search */}
        <ScrollReveal delay={200}>
          <div className="max-w-xl mx-auto mb-12 relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stage-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="search"
              placeholder="Buscar música..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-12 pr-4"
              aria-label="Buscar no repertório"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stage-500 hover:text-gold-500 transition-colors"
                aria-label="Limpar busca"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </ScrollReveal>

        {/* Songs List */}
        <ScrollReveal delay={300}>
          <div
            id={`panel-${activeGenre}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeGenre}`}
            className={`card-stage ${currentGenre.bgColor} overflow-hidden`}
          >
            <div className="p-4 lg:p-6 border-b border-stage-700/50">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 lg:w-10 lg:h-10 rounded-xl flex items-center justify-center text-lg lg:text-xl bg-gradient-to-br ${currentGenre.color}`} aria-hidden="true">
                  {currentGenre.icon}
                </div>
                <div>
                  <h3 className="font-display text-lg lg:text-xl font-bold text-stage-50">{currentGenre.label}</h3>
                  <p className="text-xs lg:text-sm text-stage-500">{filteredSongs.length} músicas disponíveis</p>
                </div>
              </div>
            </div>

            <div className="divide-y divide-stage-700/30 max-h-[500px] overflow-y-auto">
              {filteredSongs.length === 0 ? (
                <div className="p-8 lg:p-12 text-center">
                  <svg className="w-10 h-10 lg:w-12 lg:h-12 mx-auto text-stage-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-stage-500">Nenhuma música encontrada</p>
                  <p className="text-stage-600 text-sm mt-1">Tente outro termo de busca</p>
                </div>
              ) : (
                <StaggeredReveal staggerDelay={30}>
                  {filteredSongs.map((song, index) => (
                    <div
                      key={`${activeGenre}-${index}`}
                      className="flex items-center justify-between px-4 lg:px-6 py-3 lg:py-4 hover:bg-gold-500/5 transition-colors duration-300 group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex-shrink-0 w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-stage-900/50 border border-stage-700 flex items-center justify-center text-xs font-bold text-gold-500">
                          {index + 1}
                        </span>
                        <span className="text-sm lg:text-base text-stage-300 truncate">{song}</span>
                      </div>
                      <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          className="p-1.5 lg:p-2 rounded-lg bg-stage-900/50 text-stage-500 hover:text-gold-500 hover:bg-gold-500/10 transition-colors"
                          aria-label={`Adicionar ${song} aos favoritos`}
                        >
                          <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </button>
                        <button
                          className="p-1.5 lg:p-2 rounded-lg bg-stage-900/50 text-stage-500 hover:text-green-500 hover:bg-green-500/10 transition-colors"
                          aria-label={`Tocar ${song}`}
                        >
                          <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </StaggeredReveal>
              )}
            </div>

            {searchTerm && filteredSongs.length < currentGenre.songs.length && (
              <div className="p-3 lg:p-4 text-center border-t border-stage-700/30">
                <p className="text-xs lg:text-sm text-stage-500">
                  Mostrando {filteredSongs.length} de {currentGenre.songs.length} músicas
                </p>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal delay={400} className="mt-12 text-center">
          <div className="card-stage bg-gold-500/5 border-gold-500/20 max-w-2xl mx-auto">
            <div className="p-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <svg className="w-8 h-8 text-gold-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                </svg>
                <h3 className="font-display text-2xl font-bold text-stage-50">Não encontrou sua música?</h3>
              </div>
              <p className="text-stage-400 mb-6">
                Aceito pedidos especiais! Se tiver uma música que não está no repertório,
                avise com antecedência e eu preparo com carinho para o seu evento.
              </p>
              <button
                onClick={() => {
                  const event = new CustomEvent('open-whatsapp', {
                    detail: { message: 'Gostaria de pedir uma música especial para meu evento...' }
                  });
                  window.dispatchEvent(event);
                }}
                className="btn-primary"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a22.52 22.52 0 0 1-4.897-.43 50.023 50.023 0 0 1-4.766-3.718c-.597-.781-.845-1.685-.841-1.778a15.4 15.4 0 0 1 .337-2.036 46.53 46.53 0 0 1 2.34-5.526c.597-1.134 1.18-2.252 1.666-3.18.14-.252.207-.51.14-.74-.08-.295-.944-1.275-1.148-1.44-.204-.166-.447-.293-.686-.352-.238-.058-.477-.092-.716-.112-.35-.03-.696-.043-1.042-.063-.733-.04-1.395-.25-1.955-.673-1.045-.783-1.646-2.203-1.646-2.852 0-.667.606-1.22 1.842-1.844.465-.235.987-.41 1.45-.54.46-.13.92-.24 1.38-.31.75-.11 1.277-.18 1.557-.21.42-.04.84-.047 1.26-.047.347 0 .694.023 1.042.067.346.044.702.124 1.028.25.56.213.96.623 1.14 1.067.257.635.163 1.293-.07 1.784-.42.895-1.39 2.27-2.226 3.25-.58.678-.974 1.225-1.198 1.527-.14.195-.257.37-.36.535-.076.11-.138.208-.18.292-.06.12-.046.163.04.253.15.16.41.38.613.456.603.21 1.307.374 1.842.374.16 0 .332-.02.497-.044.194-.03.36-.06.53-.105.33-.07.64-.158.93-.28.546-.22 1.03-.44 1.44-.718.52-.354.84-.81.84-1.067 0-.25-.278-.512-.667-.82-.39-.308-.89-.518-1.39-.674-.5-.156-1.07-.24-1.58-.274-.48-.03-.96-.035-1.38-.035-.81 0-1.42.09-1.97.138-.74.06-1.28.225-1.56.39-.29.165-.5.39-.66.632-.17.25-.303.58-.34.996-.056.617.19 1.127.544 1.47.466.453.897.83 1.297 1.23.396.397.722.807.97 1.234.25.425.32.87.32 1.316 0 .458-.077.91-.227 1.36-.202.597-.57 1.1-1.09 1.49-.41.31-.89.54-1.38.72-.36.14-.78.27-1.1.38-.53.18-1.016.28-1.2.28h-.043c-.84 0-2.01-.147-3.842-.706-2.73-.832-4.392-2.682-4.506-2.84-.175-.23-.173-.456.025-.707.26-.326.82-.807 1.113-1.047.3-.24.58-.46.93-.66.36-.2.7-.39 1.04-.58.48-.27.92-.5.1.36-.81.86-1.16 1.46-1.176 1.67-.244.17-.53.34-.784.492-.384.24-.74.465-1.05.67-.31.2-.57.38-.79.52-.43.26-.82.5-.945.5-.13 0-.25-.02-.36-.06a3.17 3.17 0 0 1-.66-.312 2.53 2.53 0 0 1-.52-.45 1.38 1.38 0 0 1-.37-.45c-.18-.23-.3-.48-.36-.73-.05-.25-.02-.5.04-.74.07-.23.2-.46.4-.66.48-.44 1.24-.87 1.94-1.37 1.34-.94 2.27-1.92 2.94-2.83.44-.6.8-.8 1.34-.98.78-.25 1.58-.27 2.22-.17.77.13 1.29.52 1.57 1.02.24.43.24.88.13 1.29-.12.42-.5.71-.95.83-.6.15-1.19.19-1.61.19-.88 0-1.92-.19-3.07-.54-1.14-.35-2.19-.87-3.14-1.56-.54-.4-1.03-.85-1.43-1.37l-.05-.055H4.559v.588c0 1.107.858 2.007 1.915 2.007.43 0 .83-.08 1.21-.22l.48-.18c.26-.1.5-.2.72-.28.54-.19 1.05-.44 1.52-.76.31-.22.58-.47.8-.75.43-.54.64-1.17.64-1.88 0-.46-.12-.89-.35-1.28-.25-.42-.63-.73-1.1-.9-.37-.14-.74-.27-1.1-.39-.63-.2-.88-.25-.88-.25" />
                </svg>
                Pedir Música Especial
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}