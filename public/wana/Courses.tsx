import React, { useState } from 'react';
import type { CourseCard } from './types';
import { COURSES } from './wanadataService';

const CATEGORIES = ['Todos', 'Tecnologia', 'Dados', 'Design', 'Gestão', 'Negócios', 'Idiomas', 'Finanças'];
const LEVEL_COLORS = {
  Iniciante: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  Intermédio: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  Avançado: 'text-red-400 bg-red-500/10 border-red-500/30',
};

interface CoursesProps { isBolsas?: boolean }

export default function Courses({ isBolsas }: CoursesProps) {
  const [cat, setCat] = useState('Todos');
  const [search, setSearch] = useState('');

  const filtered = COURSES.filter(c => {
    const matchCat = cat === 'Todos' || c.category === cat;
    const matchSearch = !search || c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-4 border-b border-white/5">
        <h2 className="font-display font-bold text-white text-lg">🎓 Cursos disponíveis</h2>
        <p className="text-sm text-slate-400 mt-0.5">Online e em Angola</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Search */}
        <div className="glass-light rounded-xl px-3 py-2.5 flex items-center gap-2 mb-4 border border-white/5 focus-within:border-indigo-500/30 transition-colors">
          <span className="text-slate-500">🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Pesquisar cursos..."
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 flex-wrap mb-5">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                cat === c
                  ? 'bg-indigo-500/30 border-indigo-500/50 text-indigo-300'
                  : 'glass-light border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-500 mb-3">{filtered.length} cursos encontrados</p>

        {/* Courses */}
        <div className="space-y-3">
          {filtered.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CourseCard({ course }: { course: CourseCard }) {
  return (
    <div className="event-card rounded-2xl p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="font-semibold text-white text-sm">{course.title}</h3>
            {course.free && (
              <span className="text-xs px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                Grátis
              </span>
            )}
          </div>
          <p className="text-xs text-indigo-400 font-medium">{course.provider}</p>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{course.description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
        <div className="flex gap-2 flex-wrap">
          <span className={`text-xs px-2 py-0.5 rounded-full border ${LEVEL_COLORS[course.level]}`}>
            {course.level}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full border glass-light border-white/10 text-slate-400">
            ⏱ {course.duration}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full border glass-light border-white/10 text-slate-400">
            {course.category}
          </span>
        </div>
        {course.url && (
          <a
            href={course.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
          >
            Ver curso →
          </a>
        )}
      </div>
    </div>
  );
}