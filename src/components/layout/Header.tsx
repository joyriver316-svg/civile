import React from 'react';
import {
  Search,
  Building2,
  AlertTriangle,
  Bell,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import type { ProjectMaster } from '../../types/geoContract';

interface HeaderProps {
  project: ProjectMaster;
  onRefreshData?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ project, onRefreshData }) => {
  return (
    <header className="h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between shrink-0 shadow-xs z-10">
      {/* Left: Project Selector & Status Pill */}
      <div className="flex items-center space-x-3 min-w-0">
        <div className="flex items-center space-x-2 bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1.5 rounded border border-slate-300 text-xs font-semibold text-slate-800 transition-colors cursor-pointer">
          <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
          <span className="truncate max-w-[280px] font-bold">{project.name}</span>
          <span className="text-[10px] bg-slate-200 px-1.5 py-0.5 rounded text-slate-600 font-mono font-medium">
            {project.code}
          </span>
        </div>

        <div className="h-4 w-px bg-slate-200"></div>

        {/* Change Order Indicator */}
        <div className="hidden md:flex items-center space-x-2 text-xs">
          <span className="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-300 rounded font-semibold text-[11px] flex items-center space-x-1">
            <AlertTriangle className="w-3 h-3 text-amber-600" />
            <span>{project.currentChangeOrder}차 설계변경 진행중</span>
          </span>

          <div className="flex items-center space-x-1 font-mono-num text-[12px]">
            <span className="text-slate-500">원계약:</span>
            <span className="font-semibold text-slate-700">{(project.contractAmount / 100000000).toFixed(1)}억원</span>
            <span className="text-slate-400">➔</span>
            <span className="text-slate-500">변경예계:</span>
            <span className="font-bold text-red-600">{(project.currentEstimate / 100000000).toFixed(1)}억원</span>
            <span className="text-xs text-red-600 font-semibold bg-red-50 px-1.5 py-0.5 rounded border border-red-200">
              (+{(project.deltaAmount / 100000000).toFixed(1)}억, +{project.deltaPercentage}%)
            </span>
          </div>
        </div>
      </div>

      {/* Right: Global Search & Actions */}
      <div className="flex items-center space-x-2.5">
        {/* Global Search Bar */}
        <div className="relative hidden lg:block w-72">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="공종코드, 조항, RAG 문서 검색... (Ctrl+K)"
            className="w-full bg-slate-50 border border-slate-300 pl-8 pr-3 py-1 rounded text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all"
          />
        </div>

        {/* Refresh button */}
        {onRefreshData && (
          <button
            onClick={onRefreshData}
            className="p-1.5 rounded text-slate-600 hover:text-blue-600 hover:bg-slate-100 border border-slate-200 transition-colors"
            title="데이터 새로고침"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}

        {/* Status notification */}
        <button className="relative p-1.5 rounded text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500"></span>
        </button>

        {/* Active Client Badge */}
        <div className="flex items-center space-x-1.5 bg-slate-900 text-white px-2.5 py-1 rounded text-xs font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-[11px]">DP Lab 프라이빗 검수</span>
        </div>
      </div>
    </header>
  );
};
