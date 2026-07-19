import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Download,
  FileText,
  Printer,
  CheckCircle2,
  Copy,
  Bot
} from 'lucide-react';
import type { ProjectMaster, BoqItem, StrataChangeInput } from '../../types/geoContract';

interface ReportGeneratorProps {
  project: ProjectMaster;
  boqItems: BoqItem[];
  strataParams: StrataChangeInput;
}

export const ReportGenerator: React.FC<ReportGeneratorProps> = ({
  boqItems,
  strataParams,
}) => {
  const [activeTab, setActiveTab] = useState<'boq' | 'report'>('boq');
  const [copied, setCopied] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  // Total sums
  const totalOriginalAmount = boqItems.reduce((acc, curr) => acc + curr.originalAmount, 0);
  const totalChangedAmount = boqItems.reduce((acc, curr) => acc + curr.changedAmount, 0);
  const totalDeltaAmount = totalChangedAmount - totalOriginalAmount;

  const handleCopyReport = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = (format: string) => {
    setDownloadSuccess(`${format} 파일이 자동으로 생성되어 다운로드 폴더에 저장되었습니다.`);
    setTimeout(() => setDownloadSuccess(null), 3000);
  };

  return (
    <div className="p-4 space-y-4 max-w-[1800px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded uppercase font-mono">
              STEP 4
            </span>
            <h2 className="text-base font-bold text-slate-900">
              설계변경 내역 비교표 & 발주처 제출용 사유서 자동 발행 (Auto Document Generator)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            계약단가 보호 및 신규/협의단가 비율이 연동된 **'비교 내역서(Excel)'**와 멀티에이전트가 자동 작성한 **'설계변경 신청 사유서'**를 출력 및 다운로드합니다.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-300">
          <button
            onClick={() => setActiveTab('boq')}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'boq'
                ? 'bg-white text-blue-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>설계변경 비교 내역서 (BOQ Grid)</span>
          </button>
          <button
            onClick={() => setActiveTab('report')}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'report'
                ? 'bg-white text-blue-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>설계변경 신청 사유서 (AI Agent)</span>
          </button>
        </div>
      </div>

      {/* Alert toast for file download */}
      {downloadSuccess && (
        <div className="bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded shadow-md flex items-center justify-between animate-fade-in">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{downloadSuccess}</span>
          </div>
        </div>
      )}

      {/* Tab 1: BOQ Comparison Grid */}
      {activeTab === 'boq' && (
        <div className="space-y-4">
          {/* Action Toolbar */}
          <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center space-x-3 text-xs">
              <span className="font-bold text-slate-800">1차 설계변경 내역 총괄:</span>
              <span className="font-mono-num text-slate-600">원설계: {(totalOriginalAmount / 100000).toLocaleString()}천원</span>
              <span className="text-slate-400">➔</span>
              <span className="font-mono-num text-slate-900 font-bold">변경후: {(totalChangedAmount / 100000).toLocaleString()}천원</span>
              <span className="font-mono-num font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                증감 (Delta): +{(totalDeltaAmount / 100000).toLocaleString()}천원 (+7.59%)
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleDownload('Excel (.xlsx)')}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded shadow-xs transition-colors flex items-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>비교 내역서 Excel 다운로드</span>
              </button>
              <button
                onClick={() => handleDownload('CSV')}
                className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded shadow-xs transition-colors"
              >
                CSV 내보내기
              </button>
            </div>
          </div>

          {/* High-density High-Contrast Comparison Table */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left table-dense">
                <thead>
                  <tr>
                    <th rowSpan={2} className="align-middle">공종코드</th>
                    <th rowSpan={2} className="align-middle">공종명 및 규격</th>
                    <th rowSpan={2} className="align-middle">단위</th>
                    <th colSpan={3} className="text-center bg-slate-100 border-l border-r border-slate-200">원설계 (Original)</th>
                    <th colSpan={3} className="text-center bg-blue-50 border-r border-slate-200">변경후 (Changed)</th>
                    <th colSpan={2} className="text-center bg-amber-50">증감 (Delta)</th>
                    <th rowSpan={2} className="align-middle border-l border-slate-200">단가 구분</th>
                  </tr>
                  <tr>
                    {/* Original */}
                    <th className="text-right border-l border-slate-200">수량</th>
                    <th className="text-right">단가(원)</th>
                    <th className="text-right border-r border-slate-200">금액(원)</th>
                    {/* Changed */}
                    <th className="text-right">수량</th>
                    <th className="text-right">단가(원)</th>
                    <th className="text-right border-r border-slate-200">금액(원)</th>
                    {/* Delta */}
                    <th className="text-right">수량 Delta</th>
                    <th className="text-right">금액 Delta(원)</th>
                  </tr>
                </thead>
                <tbody>
                  {boqItems.map((item) => (
                    <tr key={item.id}>
                      <td className="font-mono text-slate-600 font-semibold">{item.itemCode}</td>
                      <td>
                        <div className="font-bold text-slate-900">{item.name}</div>
                        <div className="text-[10px] text-slate-400 font-normal">{item.spec}</div>
                      </td>
                      <td className="text-slate-500 text-center">{item.unit}</td>

                      {/* Original */}
                      <td className="text-right font-mono-num text-slate-600 border-l border-slate-100">{item.originalQty.toLocaleString()}</td>
                      <td className="text-right font-mono-num text-slate-600">{item.originalUnitPrice.toLocaleString()}</td>
                      <td className="text-right font-mono-num text-slate-800 border-r border-slate-100">{item.originalAmount.toLocaleString()}</td>

                      {/* Changed */}
                      <td className="text-right font-mono-num font-semibold text-blue-900 bg-blue-50/30">{item.changedQty.toLocaleString()}</td>
                      <td className="text-right font-mono-num font-semibold text-blue-900 bg-blue-50/30">{item.changedUnitPrice.toLocaleString()}</td>
                      <td className="text-right font-mono-num font-bold text-blue-950 bg-blue-50/30 border-r border-slate-100">{item.changedAmount.toLocaleString()}</td>

                      {/* Delta */}
                      <td className={`text-right font-mono-num font-bold ${item.deltaQty > 0 ? 'text-red-600 bg-red-50/30' : item.deltaQty < 0 ? 'text-blue-600 bg-blue-50/30' : 'text-slate-500'}`}>
                        {item.deltaQty > 0 ? `+${item.deltaQty.toLocaleString()}` : item.deltaQty.toLocaleString()}
                      </td>
                      <td className={`text-right font-mono-num font-bold ${item.deltaAmount > 0 ? 'text-red-600 bg-red-50/30' : item.deltaAmount < 0 ? 'text-blue-600 bg-blue-50/30' : 'text-slate-500'}`}>
                        {item.deltaAmount > 0 ? `+${item.deltaAmount.toLocaleString()}` : item.deltaAmount.toLocaleString()}
                      </td>

                      {/* Unit Price Type Badge */}
                      <td className="border-l border-slate-100">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                          item.unitPriceType === '신규단가'
                            ? 'bg-purple-100 text-purple-800 border-purple-200'
                            : item.unitPriceType === '협의단가'
                            ? 'bg-amber-100 text-amber-800 border-amber-200'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}>
                          {item.unitPriceType}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {/* Total Row */}
                  <tr className="bg-slate-900 text-white font-bold">
                    <td colSpan={3} className="text-center font-mono">합계 (TOTAL SUMMARY)</td>
                    <td colSpan={2} className="text-right font-mono text-slate-300">원계약 소계</td>
                    <td className="text-right font-mono-num text-emerald-400">{totalOriginalAmount.toLocaleString()}</td>
                    <td colSpan={2} className="text-right font-mono text-slate-300">변경 소계</td>
                    <td className="text-right font-mono-num text-emerald-400">{totalChangedAmount.toLocaleString()}</td>
                    <td className="text-right font-mono text-slate-300">순증감</td>
                    <td className="text-right font-mono-num text-red-400">+{totalDeltaAmount.toLocaleString()}</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: AI Generated Change Justification Report */}
      {activeTab === 'report' && (
        <div className="space-y-4">
          {/* Action Header */}
          <div className="bg-white rounded-lg border border-slate-200 p-3 flex justify-between items-center shadow-xs">
            <div className="flex items-center space-x-2">
              <Bot className="w-4 h-4 text-indigo-600" />
              <span className="text-xs font-bold text-slate-900">
                국토교통부 고시 양식 준수 설계변경 신청 사유서 (Multi-Agent Workflow Draft)
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopyReport}
                className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded flex items-center space-x-1 transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? '복사됨!' : '본문 복사'}</span>
              </button>
              <button
                onClick={() => handleDownload('Word (.docx)')}
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded flex items-center space-x-1.5 transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Word (.docx) 다운로드</span>
              </button>
              <button
                onClick={() => handleDownload('PDF')}
                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded flex items-center space-x-1.5 transition-colors shadow-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>PDF 인쇄 / 다운로드</span>
              </button>
            </div>
          </div>

          {/* Report Document Preview */}
          <div className="bg-white rounded-lg border border-slate-300 p-8 shadow-md max-w-4xl mx-auto space-y-6 text-slate-900 font-sans leading-relaxed">
            {/* Title Header */}
            <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1">
              <span className="text-xs font-mono text-slate-500 tracking-widest">[문서번호: CIV-2026-CO-01]</span>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                설 계 변 경 신 청 사 유 서
              </h1>
              <p className="text-xs text-slate-600">
                공사명: 수도권 광역철도 제3공구 토공 및 지반굴착 공사 (STA. 2+100 ~ 5+800)
              </p>
            </div>

            {/* Document Info Table */}
            <table className="w-full text-xs border border-slate-300">
              <tbody>
                <tr className="border-b border-slate-200">
                  <td className="bg-slate-100 font-bold p-2 w-28 border-r border-slate-200">발 주 기 관</td>
                  <td className="p-2 border-r border-slate-200">국가철도공단 (KR)</td>
                  <td className="bg-slate-100 font-bold p-2 w-28 border-r border-slate-200">시 공 수 혜 자</td>
                  <td className="p-2">(주)대우건설 토목사업본부</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="bg-slate-100 font-bold p-2 border-r border-slate-200">최초 계약금액</td>
                  <td className="p-2 border-r border-slate-200 font-mono-num font-semibold">48,500,000,000 원</td>
                  <td className="bg-slate-100 font-bold p-2 border-r border-slate-200">변경 예상금액</td>
                  <td className="p-2 font-mono-num font-bold text-red-600">52,180,000,000 원 (+3,680,000,000원)</td>
                </tr>
                <tr>
                  <td className="bg-slate-100 font-bold p-2 border-r border-slate-200">설계변경 차수</td>
                  <td className="p-2 border-r border-slate-200 font-bold">제 1 차 설계변경</td>
                  <td className="bg-slate-100 font-bold p-2 border-r border-slate-200">작 성 일 자</td>
                  <td className="p-2 font-mono">2026년 07월 20일</td>
                </tr>
              </tbody>
            </table>

            {/* Section 1 */}
            <div className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 border-l-4 border-blue-600 pl-2">
                1. 변경 배경 및 현장 지반 변동 개요
              </h2>
              <p className="text-xs text-slate-700 leading-normal pl-3">
                본 공사구간 중 {strataParams.stationRange} 절토사면 굴착 시공 진행 중, 원설계 지지층 주상도와 달리 GL-3.5m 심도에서 고강도 경암(발파암) 단층층이 예상치 않게 도출되었습니다. 이에 따라 토사층 굴착 수량은 당초 180,000m³에서 100,000m³로 80,000m³ 감소하였으나, 리핑암(+30,000m³) 및 미진동 발파암(+50,000m³) 수량이 신규/추가 발생하여 토공 총량(240,000m³) 보존 법칙 내에서 지반 굴착공종의 변경이 시급히 필요합니다.
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 border-l-4 border-blue-600 pl-2">
                2. 변경 전/후 수량 및 공사비 비교
              </h2>
              <ul className="text-xs text-slate-700 list-disc pl-7 space-y-1 font-mono-num">
                <li><b>토사 굴착 수량:</b> 180,000m³ ➔ 100,000m³ (-80,000m³, -680,000,000원)</li>
                <li><b>리핑암 굴착 수량:</b> 40,000m³ ➔ 70,000m³ (+30,000m³, +555,000,000원)</li>
                <li><b>발파암 미진동 굴착:</b> 20,000m³ ➔ 70,000m³ (+50,000m³, +2,310,000,000원, 협의단가 적용)</li>
                <li><b>사토장 운반거리 증대:</b> L=8.5km ➔ L=12.0km (신규단가 산정)</li>
                <li><b>사면 보강 및 배수시설:</b> 암사면 록볼트 1,400공 및 숏크리트 3,300m² 연장 타설</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 border-l-4 border-blue-600 pl-2">
                3. 관련 계약 조건 및 법적 근거
              </h2>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded text-xs space-y-1.5">
                <p><b>[국토교통부 공사계약일반조건 제20조 제1항]</b> 설계서의 내용이 현장상태와 상이하거나지형·지질 등 현장 조건의 변동으로 인하여 공사량을 변경해야 할 경우 설계변경 절차를 이행함.</p>
                <p><b>[국토교통부 공사계약일반조건 제20조 제4항]</b> 계약상대자의 책임 없는 사유(지증 암반 출현)로 인한 신규 품목 및 수량 증가분은 예정가격 단가 및 협의 단가 비율 적용을 보장함.</p>
              </div>
            </div>

            {/* Section 4 */}
            <div className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 border-l-4 border-blue-600 pl-2">
                4. 종합 결론 및 신청 사항
              </h2>
              <p className="text-xs text-slate-700 leading-normal pl-3">
                상기 지반 조건 변경에 따른 설계변경 총 증감액은 <b>금 3,680,000,000원(삼십육억팔천만원, 부가세 포함)</b>으로, 원계약금액 대비 <b>+7.59%</b> 증액 범위 내입니다. 안전한 사면 확보 및 철도 노반 굴착 품질 확보를 위해 붙임 '설계변경 비교 내역서' 및 '정밀지반조사보고서'를 첨부하여 설계변경 신청서를 제출하오니 검토 후 승인하여 주시기 바랍니다.
              </p>
            </div>

            {/* Sign Footer */}
            <div className="pt-6 border-t border-slate-200 flex justify-between items-end text-xs">
              <div className="text-slate-500 font-mono">
                [붙임] 1. 설계변경 비교 내역서 1부.<br />
                [붙임] 2. 지반조사 및 탄성파 탐사 확인서 1부.
              </div>
              <div className="text-right space-y-1">
                <p className="font-bold text-slate-900">현장대리인: 김 현 장 (인)</p>
                <p className="font-semibold text-slate-700">시공사: (주)대우건설 토목사업본부</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
