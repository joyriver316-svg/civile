import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Calculator,
  Layers,
  Bot,
  Sliders
} from 'lucide-react';
import type { StrataChangeInput } from '../../types/geoContract';

interface GeoRiskInputProps {
  onNextStep: () => void;
  onUpdateStrataParams: (params: StrataChangeInput) => void;
}

export const GeoRiskInput: React.FC<GeoRiskInputProps> = ({
  onNextStep,
  onUpdateStrataParams,
}) => {
  const [naturalText, setNaturalText] = useState(
    'STA. 2+400 ~ 2+650 절토사면 굴착 진행 중, 설계도서와 달리 심도 3.5m 부근에서 전면 고강도 암반층(경암)이 출현함. 토사 굴착 수량 80,000m³ 감소하고, 리핑암 30,000m³ 및 발파암 50,000m³ 추가 발생함. 지정 사토장 변경으로 운반거리 3.5km 증가 및 암사면 록볼트 1,400공 추가 보강 필요.'
  );

  // Form State
  const [stationRange, setStationRange] = useState('STA. 2+400 ~ 2+650');
  const [soilQty, setSoilQty] = useState(100000);
  const [rippingQty, setRippingQty] = useState(70000);
  const [blastingQty, setBlastingQty] = useState(70000);
  const [haulDist, setHaulDist] = useState(12.0);
  const [slopeProt, setSlopeProt] = useState(true);

  // Volumetric sanity check
  const originalTotalSoil = 180000 + 40000 + 20000;
  const currentTotalSoil = soilQty + rippingQty + blastingQty;
  const totalDelta = currentTotalSoil - originalTotalSoil;
  const isVolumeConserved = Math.abs(totalDelta) === 0;

  const handleApplyParams = () => {
    onUpdateStrataParams({
      stationRange,
      originalSoilVolume: 180000,
      newSoilVolume: soilQty,
      newRippingRockVolume: rippingQty,
      newBlastingRockVolume: blastingQty,
      haulDistanceKm: haulDist,
      slopeProtectionReq: slopeProt,
      groundwaterLevelDelta: -2.5,
      userNote: naturalText,
    });
  };

  return (
    <div className="p-4 space-y-4 max-w-[1800px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold bg-amber-600 text-white px-2 py-0.5 rounded uppercase font-mono">
              STEP 2
            </span>
            <h2 className="text-base font-bold text-slate-900">
              현장 변경 이슈 입력 및 지반 변동 트리거 (Geo-Risk & Change Trigger)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            현장 지질 변동(토사 ➔ 리핑암/발파암) 및 발주처 변경 지시사항을 대화형 자연어 또는 파라메트릭 폼으로 입력합니다.
          </p>
        </div>

        <button
          onClick={() => {
            handleApplyParams();
            onNextStep();
          }}
          className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2 rounded shadow-sm flex items-center space-x-1.5 transition-colors"
        >
          <span>Step 3. 온톨로지 타당성 검토로 이동</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column: Natural Language AI Parsing Interface */}
        <div className="space-y-4">
          {/* AI Natural Language Box */}
          <div className="bg-slate-900 text-white rounded-lg p-4 shadow-md border border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
              <div className="flex items-center space-x-2">
                <Bot className="w-4 h-4 text-amber-400" />
                <h3 className="text-xs font-bold text-white">현장 자연어 음성/메모 AI 파싱 에이전트</h3>
              </div>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 font-mono px-1.5 py-0.2 rounded border border-amber-500/30">
                LLM Natural Parser
              </span>
            </div>

            <label className="text-[11px] text-slate-400 font-medium block mb-1.5">
              엔지니어 현장 관측 기록 / 발주처 공문 입력:
            </label>
            <textarea
              value={naturalText}
              onChange={(e) => setNaturalText(e.target.value)}
              rows={6}
              className="w-full bg-slate-800 border border-slate-700 rounded p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed resize-none"
            />

            <button
              onClick={() => {
                setSoilQty(100000);
                setRippingQty(70000);
                setBlastingQty(70000);
                setHaulDist(12.0);
              }}
              className="mt-3 w-full bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-bold py-2 rounded transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI 지반 변동 매개변수 실시간 추출</span>
            </button>
          </div>

          {/* Real-time Volumetric Total Conservation Indicator */}
          <div className={`rounded-lg border p-3.5 shadow-xs ${
            isVolumeConserved ? 'bg-emerald-50 border-emerald-300' : 'bg-red-50 border-red-300'
          }`}>
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="flex items-center space-x-1 text-slate-800">
                <Layers className="w-4 h-4 text-blue-600" />
                <span>토공 총량 보존 법칙 (Volumetric Rule)</span>
              </span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                isVolumeConserved ? 'bg-emerald-200 text-emerald-900' : 'bg-red-200 text-red-900'
              }`}>
                {isVolumeConserved ? 'CONSERVED' : 'MISMATCH'}
              </span>
            </div>

            <div className="mt-2 text-xs space-y-1">
              <div className="flex justify-between text-slate-600">
                <span>원설계 총 굴착량:</span>
                <span className="font-mono-num font-semibold">{originalTotalSoil.toLocaleString()} m³</span>
              </div>
              <div className="flex justify-between text-slate-800 font-bold">
                <span>변경후 총 굴착량 Sum:</span>
                <span className="font-mono-num">{currentTotalSoil.toLocaleString()} m³</span>
              </div>
              <div className="pt-1.5 border-t border-emerald-200/60 text-[11px] text-emerald-800 flex justify-between">
                <span>토사 감소: -80,000 m³</span>
                <span className="font-semibold">암반 증가: +80,000 m³ (합계 0m³)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (2 cols): Parametric Sliders & Form Fields */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-xs font-bold text-slate-900 flex items-center space-x-1.5 uppercase tracking-wider">
                <Sliders className="w-4 h-4 text-blue-600" />
                <span>지반 굴착 및 시공 변동 파라미터 제어반</span>
              </h3>
              <span className="text-xs text-slate-500 font-mono">CHANGE ORDER #1</span>
            </div>

            <div className="space-y-4">
              {/* Station range */}
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  측점 위치 (Station Range)
                </label>
                <input
                  type="text"
                  value={stationRange}
                  onChange={(e) => setStationRange(e.target.value)}
                  className="w-full max-w-sm bg-slate-50 border border-slate-300 rounded px-3 py-1.5 text-xs font-mono font-semibold text-slate-900"
                />
              </div>

              {/* Slider 1: Soil Qty */}
              <div className="bg-slate-50 p-3 rounded border border-slate-200 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-700">토사 굴착 수량 (Soil Excavation)</span>
                  <div className="space-x-2 font-mono-num">
                    <span className="text-slate-500">원설계: 180,000m³ ➔</span>
                    <span className="font-bold text-blue-600">{soilQty.toLocaleString()} m³</span>
                    <span className="text-blue-600 font-bold bg-blue-50 px-1 py-0.5 rounded border border-blue-200">
                      ({soilQty - 180000 >= 0 ? `+${soilQty - 180000}` : soilQty - 180000} m³)
                    </span>
                  </div>
                </div>
                <input
                  type="range"
                  min={50000}
                  max={200000}
                  step={5000}
                  value={soilQty}
                  onChange={(e) => setSoilQty(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              {/* Slider 2: Ripping Rock Qty */}
              <div className="bg-slate-50 p-3 rounded border border-slate-200 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-700">리핑암 굴착 수량 (Ripping Rock)</span>
                  <div className="space-x-2 font-mono-num">
                    <span className="text-slate-500">원설계: 40,000m³ ➔</span>
                    <span className="font-bold text-amber-600">{rippingQty.toLocaleString()} m³</span>
                    <span className="text-amber-600 font-bold bg-amber-50 px-1 py-0.5 rounded border border-amber-200">
                      (+{rippingQty - 40000} m³)
                    </span>
                  </div>
                </div>
                <input
                  type="range"
                  min={20000}
                  max={120000}
                  step={5000}
                  value={rippingQty}
                  onChange={(e) => setRippingQty(Number(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

              {/* Slider 3: Blasting Rock Qty */}
              <div className="bg-slate-50 p-3 rounded border border-slate-200 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-700">발파암 굴착 수량 (Blasting Rock - 경암)</span>
                  <div className="space-x-2 font-mono-num">
                    <span className="text-slate-500">원설계: 20,000m³ ➔</span>
                    <span className="font-bold text-red-600">{blastingQty.toLocaleString()} m³</span>
                    <span className="text-red-600 font-bold bg-red-50 px-1 py-0.5 rounded border border-red-200">
                      (+{blastingQty - 20000} m³)
                    </span>
                  </div>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={100000}
                  step={5000}
                  value={blastingQty}
                  onChange={(e) => setBlastingQty(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
              </div>

              {/* Extra Parameters: Haul distance & Slope protection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <div className="bg-slate-50 p-3 rounded border border-slate-200">
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    사토장 운반거리 (Haul Distance)
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      step={0.5}
                      value={haulDist}
                      onChange={(e) => setHaulDist(Number(e.target.value))}
                      className="w-24 bg-white border border-slate-300 rounded px-2.5 py-1 text-xs font-mono font-bold text-slate-900"
                    />
                    <span className="text-xs text-slate-500">km (기존 L=8.5km ➔ +3.5km 증대)</span>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded border border-slate-200 flex items-center justify-between">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block">
                      암사면 보강공 (록볼트/숏크리트)
                    </label>
                    <span className="text-[11px] text-slate-500">암반 절토 사면 신규 보강 트리거</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={slopeProt}
                    onChange={(e) => setSlopeProt(e.target.checked)}
                    className="w-4 h-4 accent-blue-600 rounded cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => {
                  handleApplyParams();
                  onNextStep();
                }}
                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-2 rounded shadow-xs transition-colors flex items-center space-x-1.5"
              >
                <Calculator className="w-4 h-4 text-emerald-400" />
                <span>변경 수량 확정 및 온톨로지 타당성 검토</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
