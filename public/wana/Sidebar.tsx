import React from 'react';
import type { ActiveView } from './types';

interface NavItem {
  id: ActiveView;
  label: string;
  icon: string;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'chat', label: 'Chat Wana', icon: '✦' },
  { id: 'courses', label: 'Cursos', icon: '🎓', badge: '8' },
  { id: 'bolsas', label: 'Bolsas', icon: '🏆', badge: '6' },
  { id: 'empregos', label: 'Empregos', icon: '💼' },
  { id: 'events', label: 'Eventos TI', icon: '📡', badge: 'NOVO' },
  { id: 'pdf', label: 'Analisar PDF', icon: '📄' },
  { id: 'carreira', label: 'Carreira', icon: '🚀' },
];

interface SidebarProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ activeView, onViewChange, collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={`glass flex flex-col transition-all duration-300 ease-in-out ${
        collapsed ? 'w-16' : 'w-60'
      } shrink-0 h-full relative z-10 rounded-r-2xl`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 p-4 border-b border-white/5">
        <div className="wana-orb w-9 h-9 rounded-xl flex items-center justify-center shrink-0 animate-glow">
          <span className="text-white font-bold text-sm font-display">K</span>
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <div className="font-display font-bold text-white text-base leading-none">Kiwana</div>
            <div className="text-xs text-indigo-300 mt-0.5">Plataforma Educacional</div>
          </div>
        )}
        <button
          onClick={onToggle}
          className={`ml-auto p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors ${collapsed ? 'mx-auto' : ''}`}
          title={collapsed ? 'Expandir' : 'Recolher'}
        >
          {collapsed ? '›' : '‹'}
        </button>
      </div>

      {/* Wana Avatar */}
      {!collapsed && (
        <div className="mx-4 mt-4 p-3 rounded-xl glass-light flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 wana-orb rounded-full flex items-center justify-center animate-float">
              <span className="text-lg">✦</span>
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-surface-800" />
          </div>
          <div>
            <div className="font-semibold text-white text-sm">Wana</div>
            <div className="text-xs text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              Activa e pronta
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-2 mt-4 space-y-1 overflow-y-auto">
        {!collapsed && (
          <p className="text-xs text-slate-500 uppercase tracking-widest px-2 mb-2 font-medium">Menu</p>
        )}
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`sidebar-item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left border border-transparent ${
              activeView === item.id
                ? 'active text-white'
                : 'text-slate-400 hover:text-white'
            } ${collapsed ? 'justify-center' : ''}`}
            title={collapsed ? item.label : undefined}
          >
            <span className="text-lg shrink-0">{item.icon}</span>
            {!collapsed && (
              <>
                <span className="text-sm font-medium flex-1">{item.label}</span>
                {item.badge && (
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
                    item.badge === 'NOVO'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-indigo-500/20 text-indigo-300'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-white/5 mt-auto">
        {!collapsed ? (
          <div className="glass-light rounded-xl p-3 text-center">
            <p className="text-xs text-slate-400">Versão Beta 1.0</p>
            <p className="text-xs text-indigo-400 mt-0.5">🇦🇴 Feito em Angola</p>
          </div>
        ) : (
          <div className="text-center text-slate-500 text-lg">🇦🇴</div>
        )}
      </div>
    </aside>
  );
}