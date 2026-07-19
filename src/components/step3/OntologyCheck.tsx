import React from 'react';
import {
  Scale,
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  Sparkles,
  Layers,
  Activity
} from 'lucide-react';
import type { StrataChangeInput } from '../../types/geoContract';
import { legalCheckRules } from '../../data/mockGeoData';

interface OntologyCheckProps {
  params: StrataChangeInput;
  onNextStep: () => void;
}

export const OntologyCheck: React.FC<OntologyCheckProps> = ({
  onNextStep,
}) => {
  return (
    <div className="p-4 space-y-4 max-w-[1800px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold bg-indigo-600 text-white px-2 py-0.5 rounded uppercase font-mono">
              STEP 3
            </span>
            <h2 className="text-base font-bold text-slate-900">
              계약적 / 기술적 타당성 검토 (Civil Geotechnical Ontology Trace & Legal Cross-Check)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            토목 지반 온톨로지 추론 엔진으로 하위 연관 공종을 자동 추적하고, 국토교통부 계약조건 및 시방 조항과 크로스 체크합니다.
          </p>
        </div>

        <button
          onClick={onNextStep}
          className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2 rounded shadow-sm flex items-center space-x-1.5 transition-colors"
        >
          <span>Step 4. 비교 내역서 & 사유서 발행으로 이동</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Score Card 1 */}
        <div className="bg-slate-900 text-white rounded-lg p-3.5 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>AI 설계변경 종합 승인 예측율</span>
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div className="font-mono-num text-2xl font-bold text-emerald-400">
              99.4 %
            </div>
            <span className="text-xs font-semibold text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40">
              승인 고확률
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1.5">
            과거 공공 토목공사 판례 및 발주처 심의 승인 패턴 1,420건 학습 기반
          </p>
        </div>

        {/* Score Card 2 */}
        <div className="bg-white rounded-lg border border-slate-200 p-3.5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>지반 온톨로지 수량 추적 검증</span>
            <Activity className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div className="font-bold text-xl text-slate-900">
              4개 연관공종 자동 감지
            </div>
            <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              100% Trace
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1.5">
            발파암 굴착 ➔ 록볼트, 숏크리트, 사토 운반, 산마루 측구 자동 파생
          </p>
        </div>

        {/* Score Card 3 */}
        <div className="bg-white rounded-lg border border-slate-200 p-3.5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>계약 조항 크로스 체크결과</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div className="font-bold text-xl text-slate-900">
              법적 하자 0건 (Pass)
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              위험요소 無
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1.5">
            국토교통부 표준계약조건 제20조 제1항, 제4항 완전 충족
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left Column: Civil Geotechnical Ontology Graph Visualization */}
        <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
            <div className="flex items-center space-x-2">
              <Layers className="w-4 h-4 text-indigo-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                토목 지반 온톨로지 상호 의존성 그래프 (Ontology Dependency Graph)
              </h3>
            </div>
            <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-mono font-semibold">
              KNOWLEARN Graph Engine
            </span>
          </div>

          <p className="text-xs text-slate-500 mb-3">
            상위 토공량(토사 80,000m³ 감소) 변경 시 배타적 총량 법칙에 따라 하위 암반 굴착 및 사면보강/배수 공종이 트리거되는 온톨로지 관계망입니다.
          </p>

          {/* Interactive Node Graph Flow Box */}
          <div className="bg-slate-900 text-white rounded-lg p-4 space-y-3 font-sans relative overflow-hidden border border-slate-800">
            {/* Root Node */}
            <div className="bg-blue-600/90 border border-blue-400/50 p-2.5 rounded text-xs flex justify-between items-center shadow-md">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                <span className="font-bold">Primary Trigger: STA 2+400~2+650 절토사면 지질 변동</span>
              </div>
              <span className="font-mono text-[10px] bg-blue-800 px-1.5 py-0.5 rounded">절토구간</span>
            </div>

            {/* Downstream Arrow */}
            <div className="flex justify-center">
              <div className="h-4 w-0.5 bg-indigo-500"></div>
            </div>

            {/* Total Volume Conservation Split Box */}
            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <div className="bg-slate-800 border border-blue-500/50 p-2 rounded text-center">
                <span className="text-slate-400 block text-[10px]">토사 굴착 (Soil)</span>
                <span className="font-bold text-blue-400 font-mono-num text-xs">100,000 m³</span>
                <span className="text-[10px] text-blue-300 block font-mono">(-80,000 m³)</span>
              </div>

              <div className="bg-slate-800 border border-amber-500/50 p-2 rounded text-center">
                <span className="text-slate-400 block text-[10px]">리핑암 굴착 (Ripping)</span>
                <span className="font-bold text-amber-400 font-mono-num text-xs">70,000 m³</span>
                <span className="text-[10px] text-amber-300 block font-mono">(+30,000 m³)</span>
              </div>

              <div className="bg-slate-800 border border-red-500/50 p-2 rounded text-center">
                <span className="text-slate-400 block text-[10px]">발파암 굴착 (Blasting)</span>
                <span className="font-bold text-red-400 font-mono-num text-xs">70,000 m³</span>
                <span className="text-[10px] text-red-300 block font-mono">(+50,000 m³)</span>
              </div>
            </div>

            {/* Downstream Arrow */}
            <div className="flex justify-center">
              <div className="h-4 w-0.5 bg-indigo-500"></div>
            </div>

            {/* Derived Sub-items */}
            <div className="bg-slate-800/90 border border-slate-700 p-3 rounded space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Derived Sub-items (하위 의존 공종 트리거 결과)
              </span>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center bg-slate-900/80 p-1.5 rounded border border-slate-700/60">
                  <span className="text-slate-300">① 사토장 운반거리 변경 (L=8.5km ➔ L=12.0km)</span>
                  <span className="text-purple-400 font-bold text-[10px] font-mono">신규 단가 적용</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/80 p-1.5 rounded border border-slate-700/60">
                  <span className="text-slate-300">② 암사면 록볼트 보강 (800공 ➔ 2,200공)</span>
                  <span className="text-emerald-400 font-bold text-[10px] font-mono">+1,400공 (+1.89억원)</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/80 p-1.5 rounded border border-slate-700/60">
                  <span className="text-slate-300">③ 강섬유 숏크리트 타설 (1,200m² ➔ 4,500m²)</span>
                  <span className="text-emerald-400 font-bold text-[10px] font-mono">+3,300m² (+1.58억원)</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/80 p-1.5 rounded border border-slate-700/60">
                  <span className="text-slate-300">④ 산마루 콘크리트 배수측구 (1,500m ➔ 2,100m)</span>
                  <span className="text-emerald-400 font-bold text-[10px] font-mono">+600m (+3.3천만원)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Legal & Specification Cross-Check Rules */}
        <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
              <div className="flex items-center space-x-2">
                <Scale className="w-4 h-4 text-emerald-600" />
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  계약서 & 시방서 법적 타당성 검토 (Legal Cross-Check Rules)
                </h3>
              </div>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-mono font-semibold">
                AI Legal Engine
              </span>
            </div>

            <div className="space-y-2.5">
              {legalCheckRules.map((rule) => (
                <div
                  key={rule.id}
                  className="bg-slate-50 border border-slate-200 rounded p-3 hover:border-slate-300 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">{rule.clause}</span>
                    <div className="flex items-center space-x-1">
                      <span className="font-mono text-[10px] text-slate-500">매칭도 {rule.relevanceScore}%</span>
                      <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                        rule.status === 'Pass' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {rule.status}
                      </span>
                    </div>
                  </div>

                  <h4 className="text-xs font-semibold text-blue-900">{rule.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{rule.summary}</p>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {rule.matchedKeywords.map((kw, idx) => (
                      <span key={idx} className="bg-white border border-slate-300 text-slate-600 text-[10px] px-1.5 py-0.2 rounded font-mono">
                        #{kw}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
            <button
              onClick={onNextStep}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded shadow-xs transition-colors flex items-center space-x-1.5"
            >
              <FileCheck2 className="w-4 h-4" />
              <span>최종 변경 내역서 및 사유서 생성 (Step 4)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
