import React, { useState } from 'react';
import type { TechEvent } from './types';
import { TECH_EVENTS } from './wanadataService';

const TYPE_COLORS: Record<TechEvent['type'], string> = {
  conferência: 'text-violet-400 bg-violet-500/15 border-violet-500/30',
  workshop: 'text-blue-400 bg-blue-500/15 border-blue-500/30',
  hackathon: 'text-orange-400 bg-orange-500/15 border-orange-500/30',
  meetup: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
  webinar: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/30',
};

const TYPE_ICONS: Record<TechEvent['type'], string> = {
  conferência: '🏟️',
  workshop: '🛠️',
  hackathon: '⚡',
  meetup: '🤝',
  webinar: '💻',
};

export default function Events() {
  const [filter, setFilter] = useState<'todos' | TechEvent['type']>('todos');
  const [selected, setSelected] = useState<TechEvent | null>(null);

  const filtered = filter === 'todos'
    ? TECH_EVENTS
    : TECH_EVENTS.filter(e => e.type === filter);

  const types: (TechEvent['type'])[] = ['conferência', 'workshop', 'hackathon', 'meetup', 'webinar'];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-white/5">
        <h2 className="font-display font-bold text-white text-lg flex items-center gap-2">
          📡 Eventos de Tecnologia em Angola
        </h2>
        <p className="text-sm text-slate-400 mt-0.5">Eventos TI, conferências e hackathons em Angola</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Filter chips */}
        <div className="flex gap-2 flex-wrap mb-5">
          <button
            onClick={() => setFilter('todos')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              filter === 'todos'
                ? 'bg-indigo-500/30 border-indigo-500/50 text-indigo-300'
                : 'glass-light border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            Todos ({TECH_EVENTS.length})
          </button>
          {types.map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all capitalize ${
                filter === t
                  ? TYPE_COLORS[t]
                  : 'glass-light border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {TYPE_ICONS[t]} {t}
            </button>
          ))}
        </div>

        {/* Stats banner */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: 'Eventos activos', value: TECH_EVENTS.filter(e => e.registrationOpen).length, icon: '✅' },
            { label: 'Gratuitos', value: TECH_EVENTS.filter(e => e.free).length, icon: '🆓' },
            { label: 'Em Luanda', value: TECH_EVENTS.filter(e => e.location.includes('Luanda')).length, icon: '📍' },
          ].map(s => (
            <div key={s.label} className="glass-light rounded-xl p-3 text-center border border-white/5">
              <div className="text-2xl font-display font-bold gradient-text">{s.value}</div>
              <div className="text-xs text-slate-400 mt-0.5">{s.icon} {s.label}</div>
            </div>
          ))}
        </div>

        {/* Events grid */}
        <div className="space-y-3">
          {filtered.map(event => (
            <div
              key={event.id}
              className="event-card rounded-2xl p-4 cursor-pointer"
              onClick={() => setSelected(event)}
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl mt-0.5 shrink-0">{TYPE_ICONS[event.type]}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <h3 className="font-semibold text-white text-sm leading-snug">{event.title}</h3>
                    <div className="flex gap-1.5 shrink-0">
                      <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${TYPE_COLORS[event.type]}`}>
                        {event.type}
                      </span>
                      {event.free && (
                        <span className="text-xs px-2 py-0.5 rounded-full border text-emerald-400 bg-emerald-500/10 border-emerald-500/30">
                          Grátis
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">{event.description}</p>
                  <div className="flex flex-wrap gap-3 mt-2.5 text-xs text-slate-500">
                    <span className="flex items-center gap-1">📅 {event.date}</span>
                    <span className="flex items-center gap-1">📍 {event.location}</span>
                    <span className="flex items-center gap-1">🏢 {event.organizer}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                <span className={`text-xs font-medium flex items-center gap-1 ${
                  event.registrationOpen ? 'text-emerald-400' : 'text-slate-500'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${event.registrationOpen ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
                  {event.registrationOpen ? 'Inscrições abertas' : 'Inscrições fechadas'}
                </span>
                <div className="flex gap-2">
                  {event.url && event.registrationOpen && (
                    <a
                      href={event.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="glow-btn text-xs px-3 py-1.5 rounded-lg text-white font-medium"
                    >
                      Inscrever →
                    </a>
                  )}
                  <button className="text-xs px-3 py-1.5 rounded-lg glass-light border border-white/10 text-slate-300 hover:text-white transition-colors">
                    Ver mais
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tip */}
        <div className="mt-5 glass-light rounded-xl p-4 border border-indigo-500/20">
          <p className="text-sm text-indigo-300 font-medium">💡 Dica da Wana</p>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
            Participar em eventos de TI em Angola é uma das melhores formas de fazer networking, encontrar emprego e aprender com profissionais da área. Os hackathons são especialmente bons para mostrar o teu talento!
          </p>
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="glass rounded-3xl p-6 max-w-lg w-full border border-white/10"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-3xl">{TYPE_ICONS[selected.type]}</div>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-white text-xl">✕</button>
            </div>
            <h3 className="font-display font-bold text-white text-lg mb-1">{selected.title}</h3>
            <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${TYPE_COLORS[selected.type]}`}>
              {selected.type}
            </span>
            <p className="text-sm text-slate-300 mt-4 leading-relaxed">{selected.description}</p>
            <div className="space-y-2 mt-4 text-sm text-slate-400">
              <div className="flex gap-2"><span>📅</span><span>{selected.date}</span></div>
              <div className="flex gap-2"><span>📍</span><span>{selected.location}</span></div>
              <div className="flex gap-2"><span>🏢</span><span>{selected.organizer}</span></div>
              <div className="flex gap-2">
                <span>💰</span>
                <span className={selected.free ? 'text-emerald-400' : 'text-slate-300'}>
                  {selected.free ? 'Evento gratuito' : 'Evento pago (ver site)'}
                </span>
              </div>
            </div>
            {selected.url && selected.registrationOpen && (
              <a
                href={selected.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-btn mt-5 w-full py-3 rounded-xl text-white font-semibold text-center block text-sm"
              >
                Inscrever-me neste evento →
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}