import React from 'react';
import {
  LayoutDashboard,
  FileText,
  Mountain,
  Scale,
  FileSpreadsheet,
  Database,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles
} from 'lucide-react';
import type { StepType } from '../../types/geoContract';

interface SidebarProps {
  currentStep: StepType;
  onSelectStep: (step: StepType) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentStep,
  onSelectStep,
  collapsed,
  onToggleCollapse,
}) => {
  const menuItems = [
    {
      id: 'dashboard' as StepType,
      label: '대시보드 (Overview)',
      badge: 'MAIN',
      icon: LayoutDashboard,
    },
    {
      id: 'step1' as StepType,
      label: 'Step 1. 기초 문서 & RAG',
      badge: 'RAG',
      icon: FileText,
    },
    {
      id: 'step2' as StepType,
      label: 'Step 2. 현장 지반 변동 입력',
      badge: 'TRIGGER',
      icon: Mountain,
    },
    {
      id: 'step3' as StepType,
      label: 'Step 3. 온톨로지 & 타당성',
      badge: 'ONTOLOGY',
      icon: Scale,
    },
    {
      id: 'step4' as StepType,
      label: 'Step 4. 산출서 & 사유서 발행',
      badge: 'AUTO-DOC',
      icon: FileSpreadsheet,
    },
    {
      id: 'database' as StepType,
      label: 'DB 스키마 & 벡터 스토어',
      badge: 'RDBMS',
      icon: Database,
    },
  ];

  return (
    <aside
      className={`bg-[#111827] text-gray-300 flex flex-col justify-between transition-all duration-300 border-r border-gray-800 relative z-20 dark-scroll ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Brand & Header */}
      <div>
        <div className="h-14 flex items-center justify-between px-3 border-b border-gray-800/80 bg-[#0d131f]">
          <div className="flex items-center space-[#111827] space-x-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-md bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            {!collapsed && (
              <div className="truncate">
                <div className="flex items-center space-x-1.5">
                  <span className="font-bold text-white tracking-tight text-sm">Geo-Contract</span>
                  <span className="text-[10px] font-semibold bg-blue-500/20 text-blue-400 px-1.5 py-0.2 rounded border border-blue-500/30">
                    AI MVP
                  </span>
                </div>
                <div className="text-[10px] text-gray-400 truncate">토목 설계변경 & 계약관리</div>
              </div>
            )}
          </div>

          <button
            onClick={onToggleCollapse}
            className="p-1 rounded text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
            title={collapsed ? '사이드바 펼치기' : '사이드바 접기'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Section Header */}
        {!collapsed && (
          <div className="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-gray-500 flex items-center justify-between">
            <span>Core Navigation</span>
            <Sparkles className="w-3 h-3 text-amber-400" />
          </div>
        )}

        {/* Menu Items */}
        <nav className="p-2 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentStep === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectStep(item.id)}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-md transition-all duration-150 text-xs font-medium group ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-semibold'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
                title={collapsed ? item.label : undefined}
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-white' : 'text-gray-400 group-hover:text-blue-400'
                    }`}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </div>

                {!collapsed && item.badge && (
                  <span
                    className={`text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-800 text-gray-400 group-hover:bg-gray-700 group-hover:text-gray-200'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer System Status */}
      <div className="p-3 border-t border-gray-800/80 bg-[#0d131f]">
        {!collapsed ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <div className="flex items-center space-x-1.5 text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-subtle"></span>
                <span>Private LLM Nodes</span>
              </div>
              <ShieldCheck className="w-3.5 h-3.5 text-gray-400" />
            </div>

            <div className="bg-gray-900/90 rounded p-2 border border-gray-800 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] text-gray-400">
                <span className="flex items-center space-x-1">
                  <Cpu className="w-3 h-3 text-blue-400" />
                  <span>KNOWLEARN RAG</span>
                </span>
                <span className="text-emerald-400 font-mono">ACTIVE</span>
              </div>
              <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-[88%]"></div>
              </div>
              <div className="text-[9px] text-gray-400 flex justify-between font-mono">
                <span>Vector Index: 12,480</span>
                <span>Latency: 24ms</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-2 py-1">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" title="System Normal"></div>
            <Cpu className="w-4 h-4 text-gray-400" />
          </div>
        )}
      </div>
    </aside>
  );
};
