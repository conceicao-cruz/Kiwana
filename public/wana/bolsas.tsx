import React, { useState } from 'react';
import { BOLSAS } from './wanadataService';

export default function Bolsas() {
  const [search, setSearch] = useState('');

  const filtered = BOLSAS.filter(b =>
    !search ||
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.country.toLowerCase().includes(search.toLowerCase()) ||
    b.area.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-4 border-b border-white/5">
        <h2 className="font-display font-bold text-white text-lg">🏆 Bolsas de Estudo</h2>
        <p className="text-sm text-slate-400 mt-0.5">Nacionais e internacionais para angolanos</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="glass-light rounded-xl px-3 py-2.5 flex items-center gap-2 mb-5 border border-white/5 focus-within:border-indigo-500/30 transition-colors">
          <span className="text-slate-500">🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Pesquisar bolsas por país, área..."
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
        </div>

        {/* Alert banner */}
        <div className="glass-light rounded-xl p-3 border border-amber-500/20 mb-5 flex items-start gap-2">
          <span className="text-amber-400 shrink-0 mt-0.5">⚠️</span>
          <p className="text-xs text-amber-300/80 leading-relaxed">
            Verifica sempre os prazos e requisitos nos sites oficiais. A Wana pode ajudar-te a preparar a candidatura!
          </p>
        </div>

        <div className="space-y-3">
          {filtered.map(bolsa => (
            <div key={bolsa.id} className="event-card rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <div className="text-2xl shrink-0">🎓</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white text-sm">{bolsa.title}</h3>
                  <p className="text-xs text-indigo-400 font-medium mt-0.5">{bolsa.institution}</p>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{bolsa.description}</p>

                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="text-xs px-2 py-0.5 rounded-full glass-light border border-white/10 text-slate-300">
                      🌍 {bolsa.country}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full glass-light border border-white/10 text-slate-300">
                      📚 {bolsa.level}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full glass-light border border-white/10 text-slate-300">
                      🔬 {bolsa.area}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                    <span className="text-xs text-red-400 font-medium flex items-center gap-1">
                      ⏰ Prazo: {bolsa.deadline}
                    </span>
                    <div className="flex gap-2">
                      {bolsa.url && (
                        <a
                          href={bolsa.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glow-btn text-xs px-3 py-1.5 rounded-lg text-white font-medium"
                        >
                          Candidatar →
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}