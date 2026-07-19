import React from 'react';
import {
  TrendingUp,
  FileCheck,
  ShieldCheck,
  ArrowUpRight,
  Layers,
  Sparkles,
  ChevronRight,
  CheckCircle2,
  FileText
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import type { ProjectMaster, BoqItem, StepType } from '../../types/geoContract';

interface OverviewDashboardProps {
  project: ProjectMaster;
  boqItems: BoqItem[];
  onNavigateStep: (step: StepType) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  project,
  boqItems,
  onNavigateStep,
}) => {
  // Volume comparison chart data
  const volumeChartData = [
    {
      name: '토사 굴착',
      원설계: 180000,
      변경후: 100000,
      증감: -80000,
    },
    {
      name: '리핑암 굴착',
      원설계: 40000,
      변경후: 70000,
      증감: 30000,
    },
    {
      name: '발파암 굴착',
      원설계: 20000,
      변경후: 70000,
      증감: 50000,
    },
  ];

  const pieData = [
    { name: '토사층', value: 100000, color: '#94a3b8' },
    { name: '리핑암', value: 70000, color: '#f59e0b' },
    { name: '발파암', value: 70000, color: '#ef4444' },
  ];

  return (
    <div className="p-4 space-y-4 max-w-[1800px] mx-auto">
      {/* Top Banner / Welcome Alert */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-lg p-3.5 border border-indigo-800 shadow-md flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-500/20 rounded-md border border-blue-400/30 text-blue-400">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-sm text-white">{project.name}</span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-mono px-1.5 py-0.5 rounded border border-emerald-500/40">
                AI GEO-RISK TRIGGER ACTIVE
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              STA 2+400~2+650 지반 굴착 중 대량 발파암 출현 요인을 감지하여 온톨로지 수량 재산출 및 1차 설계변경안을 도출했습니다.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigateStep('step2')}
          className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded transition-all shadow-sm flex items-center space-x-1.5 shrink-0"
        >
          <span>현장 변경 이슈 입력</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* KPI Metrics Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Metric 1: Contract Amount Delta */}
        <div className="bg-white rounded-lg border border-slate-200 p-3.5 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>계약금액 변동 (Delta)</span>
            <TrendingUp className="w-4 h-4 text-red-500" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div className="font-mono-num font-bold text-xl text-slate-900">
              +{(project.deltaAmount / 100000000).toFixed(1)}억원
            </div>
            <span className="text-xs font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-200 flex items-center">
              <ArrowUpRight className="w-3 h-3 mr-0.5" />+{project.deltaPercentage}%
            </span>
          </div>
          <div className="mt-2 pt-2 border-t border-slate-100 flex justify-between text-[11px] text-slate-500">
            <span>최초: {(project.contractAmount / 100000000).toFixed(1)}억원</span>
            <span className="font-semibold text-slate-800">예상: {(project.currentEstimate / 100000000).toFixed(1)}억원</span>
          </div>
        </div>

        {/* Metric 2: Soil Volume Conservation */}
        <div className="bg-white rounded-lg border border-slate-200 p-3.5 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>총 굴착 수량 (총량 보존)</span>
            <Layers className="w-4 h-4 text-blue-500" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div className="font-mono-num font-bold text-xl text-slate-900">
              {project.totalSoilVolume.toLocaleString()} m³
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 flex items-center">
              <CheckCircle2 className="w-3 h-3 mr-0.5" />100% 보존
            </span>
          </div>
          <div className="mt-2 pt-2 border-t border-slate-100 flex justify-between text-[11px] text-slate-500">
            <span>토사: -8만m³</span>
            <span className="font-semibold text-amber-600">암반: +8만m³ (리핑3만+발파5만)</span>
          </div>
        </div>

        {/* Metric 3: Legal & Contract Score */}
        <div className="bg-white rounded-lg border border-slate-200 p-3.5 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>계약 타당성 검토 스코어</span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div className="font-mono-num font-bold text-xl text-slate-900">
              98 / 100 <span className="text-xs font-normal text-slate-500">점</span>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
              승인 고위험 0건
            </span>
          </div>
          <div className="mt-2 pt-2 border-t border-slate-100 flex justify-between text-[11px] text-slate-500">
            <span>국토부 계약조건 제20조 부합</span>
            <span className="font-semibold text-blue-600">근거 4개 조항 100% 매칭</span>
          </div>
        </div>

        {/* Metric 4: Multi-Agent Report Ready */}
        <div className="bg-white rounded-lg border border-slate-200 p-3.5 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>설계변경 신청 사유서</span>
            <FileCheck className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div className="font-bold text-lg text-slate-900">
              자동 생성 완료
            </div>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-200">
              Word/PDF READY
            </span>
          </div>
          <div className="mt-2 pt-2 border-t border-slate-100 flex justify-between text-[11px] text-slate-500">
            <span>산출서 비교내역 포함</span>
            <button
              onClick={() => onNavigateStep('step4')}
              className="text-blue-600 hover:underline font-semibold"
            >
              사유서 보기 ➔
            </button>
          </div>
        </div>
      </div>

      {/* Main Charts & Table Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Chart 1: Volume Strata Breakdown (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
            <div>
              <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-1.5">
                <span>지반 굴착 공종별 수량 비교 (원설계 vs 변경후)</span>
                <span className="text-[10px] text-slate-400 font-mono">(단위: m³)</span>
              </h3>
              <p className="text-xs text-slate-500">지반 변동에 따른 토사 감소 및 암반(리핑암, 발파암) 증분 시각화</p>
            </div>
            <button
              onClick={() => onNavigateStep('step3')}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium hover:underline"
            >
              온톨로지 추적 ➔
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volumeChartData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip
                  formatter={(val: any) => [`${Number(val).toLocaleString()} m³`, '수량']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <Bar dataKey="원설계" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="변경후" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Changed Strata Ratio */}
        <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2 border-b border-slate-100 pb-2">
              <h3 className="text-sm font-bold text-slate-800">지질층 구성 비율 (변경후)</h3>
              <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">240,000 m³</span>
            </div>

            <div className="h-44 w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val: any) => `${Number(val).toLocaleString()} m³`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute text-center pointer-events-none">
                <span className="text-[10px] text-slate-400 font-medium block">토공량</span>
                <span className="text-sm font-bold text-slate-800 font-mono-num">24만m³</span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            {pieData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span className="text-slate-600 font-medium">{item.name}</span>
                </div>
                <span className="font-mono-num font-semibold text-slate-800">{item.value.toLocaleString()} m³</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* High-Density Data Table Preview */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              설계변경 내역 항목 주요 변동 리스트 (BOQ Delta Preview)
            </h3>
          </div>
          <button
            onClick={() => onNavigateStep('step4')}
            className="text-xs text-blue-600 font-semibold hover:underline flex items-center space-x-1"
          >
            <span>전체 내역 비교표 보기 (Step 4)</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left table-dense">
            <thead>
              <tr>
                <th>공종코드</th>
                <th>공종명</th>
                <th>단위</th>
                <th className="text-right">원설계 수량</th>
                <th className="text-right">변경 수량</th>
                <th className="text-right">수량 Delta</th>
                <th>단가 구분</th>
                <th className="text-right">금액 Delta (원)</th>
                <th>변동 사유</th>
              </tr>
            </thead>
            <tbody>
              {boqItems.slice(0, 5).map((item) => (
                <tr key={item.id}>
                  <td className="font-mono text-slate-600 font-semibold">{item.itemCode}</td>
                  <td className="font-semibold text-slate-800">{item.name}</td>
                  <td className="text-slate-500">{item.unit}</td>
                  <td className="text-right font-mono-num text-slate-600">{item.originalQty.toLocaleString()}</td>
                  <td className="text-right font-mono-num text-slate-900 font-semibold">{item.changedQty.toLocaleString()}</td>
                  <td className={`text-right font-mono-num font-bold ${item.deltaQty > 0 ? 'text-red-600' : item.deltaQty < 0 ? 'text-blue-600' : 'text-slate-500'}`}>
                    {item.deltaQty > 0 ? `+${item.deltaQty.toLocaleString()}` : item.deltaQty.toLocaleString()}
                  </td>
                  <td>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold border ${
                      item.unitPriceType === '신규단가'
                        ? 'bg-purple-50 text-purple-700 border-purple-200'
                        : item.unitPriceType === '협의단가'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}>
                      {item.unitPriceType}
                    </span>
                  </td>
                  <td className={`text-right font-mono-num font-bold ${item.deltaAmount > 0 ? 'text-red-600' : item.deltaAmount < 0 ? 'text-blue-600' : 'text-slate-500'}`}>
                    {item.deltaAmount > 0 ? `+${(item.deltaAmount).toLocaleString()}` : item.deltaAmount.toLocaleString()}
                  </td>
                  <td className="text-slate-500 truncate max-w-[200px]" title={item.reason}>{item.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
