import React, { useState } from 'react';
import {
  UploadCloud,
  FileSpreadsheet,
  FileText,
  Search,
  Database,
  Sparkles,
  ArrowRight,
  Cpu
} from 'lucide-react';
import type { BoqItem, DocumentRAGItem } from '../../types/geoContract';
import { mockRagDocs } from '../../data/mockGeoData';

interface DocumentIntakeProps {
  originalBoq: BoqItem[];
  onNextStep: () => void;
}

export const DocumentIntake: React.FC<DocumentIntakeProps> = ({
  originalBoq,
  onNextStep,
}) => {
  const [uploadedFiles] = useState<
    Array<{ name: string; size: string; type: string; status: string }>
  >([
    { name: '원설계_내역서(BOQ)_제3공구.xlsx', size: '4.2 MB', type: 'BOQ Excel', status: 'Parsed & Ingested' },
    { name: '공사계약특수조건_제3공구.pdf', size: '1.8 MB', type: 'Contract PDF', status: 'RAG Indexed' },
    { name: '토공사_표준시방서_2025.pdf', size: '12.5 MB', type: 'Specification PDF', status: 'RAG Indexed' },
    { name: '원지반_정밀지반조사보고서.pdf', size: '8.4 MB', type: 'Geotechnical Report', status: 'RAG Indexed' },
  ]);

  const [ragQuery, setRagQuery] = useState('지반 굴착 중 암반 출현 단가 및 사토장 운반거리 변경');
  const [searchResults, setSearchResults] = useState<DocumentRAGItem[]>(mockRagDocs);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setSearchResults(mockRagDocs);
    }, 400);
  };

  return (
    <div className="p-4 space-y-4 max-w-[1800px] mx-auto">
      {/* Header Title */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded uppercase font-mono">
              STEP 1
            </span>
            <h2 className="text-base font-bold text-slate-900">
              기초 문서 등록 및 AI RAG 임베딩 스튜디오 (Document Intake & AI Indexing)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            원설계 내역서(BOQ), 시방서, 계약조건 PDF/Excel을 파싱하여 RDBMS(`boq_items_original`) 및 KNOWLEARN 하이브리드 RAG 임베딩에 적재합니다.
          </p>
        </div>

        <button
          onClick={onNextStep}
          className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2 rounded shadow-sm flex items-center space-x-1.5 transition-colors"
        >
          <span>Step 2. 현장 변경 입력으로 이동</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column: Drag & Drop Uploader + Uploaded Items */}
        <div className="space-y-4">
          {/* Uploader Card */}
          <div className="bg-white rounded-lg border-2 border-dashed border-slate-300 p-4 text-center hover:border-blue-500 transition-colors bg-slate-50/50">
            <UploadCloud className="w-8 h-8 mx-auto text-blue-600 mb-2" />
            <h3 className="text-xs font-bold text-slate-800">건설 복합 문서 파싱 파이프라인</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              BOQ Excel(.xlsx), 시방서/계약서 PDF, Word 파일 드롭
            </p>
            <button className="mt-3 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded transition-colors shadow-xs">
              문서 파일 선택
            </button>
          </div>

          {/* Ingested Documents List */}
          <div className="bg-white rounded-lg border border-slate-200 p-3 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
              <h4 className="text-xs font-bold text-slate-800 flex items-center space-x-1">
                <Database className="w-3.5 h-3.5 text-blue-600" />
                <span>적재 완료된 기초 문서 ({uploadedFiles.length}건)</span>
              </h4>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-mono font-semibold border border-emerald-200">
                100% PARSED
              </span>
            </div>

            <div className="space-y-1.5">
              {uploadedFiles.map((file, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-200/80 hover:bg-slate-100 transition-colors text-xs"
                >
                  <div className="flex items-center space-x-2 min-w-0">
                    {file.type.includes('BOQ') ? (
                      <FileSpreadsheet className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                    )}
                    <div className="truncate">
                      <div className="font-semibold text-slate-800 truncate">{file.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        {file.type} • {file.size}
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-medium px-1.5 py-0.5 rounded shrink-0">
                    {file.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (2 cols): Hybrid RAG Query Studio + Original BOQ Grid */}
        <div className="lg:col-span-2 space-y-4">
          {/* Hybrid RAG Search Interface */}
          <div className="bg-slate-900 text-white rounded-lg p-4 shadow-md border border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-blue-500/20 rounded text-blue-400 border border-blue-500/30">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white flex items-center space-x-1.5">
                    <span>KNOWLEARN 온톨로지 하이브리드 RAG 검색 엔진</span>
                    <span className="text-[9px] bg-indigo-500/30 text-indigo-300 px-1.5 py-0.2 rounded font-mono">
                      Vector + Semantic Indexing
                    </span>
                  </h3>
                </div>
              </div>
            </div>

            {/* RAG Search Form */}
            <form onSubmit={handleSearch} className="flex space-x-2 mb-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={ragQuery}
                  onChange={(e) => setRagQuery(e.target.value)}
                  placeholder="계약 조항 또는 시방서 검색어 입력..."
                  className="w-full bg-slate-800 border border-slate-700 pl-9 pr-3 py-1.5 rounded text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching}
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-1.5 rounded transition-colors flex items-center space-x-1"
              >
                {isSearching ? (
                  <span>검색중...</span>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>의미 검색</span>
                  </>
                )}
              </button>
            </form>

            {/* RAG Search Results */}
            <div className="space-y-2 max-h-48 overflow-y-auto dark-scroll pr-1">
              {searchResults.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-slate-800/80 border border-slate-700/80 rounded p-2.5 hover:border-blue-500/60 transition-colors"
                >
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-blue-300">{doc.docName}</span>
                      <span className="text-slate-400 font-mono text-[10px]">{doc.pageRef}</span>
                    </div>
                    <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-mono px-1.5 py-0.2 rounded border border-emerald-500/30">
                      유사도 {(doc.similarityScore * 100).toFixed(1)}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">{doc.chunkContent}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Original BOQ Items Table */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  원설계 내역서 (Original BOQ Master Table)
                </h3>
              </div>
              <span className="text-xs text-slate-500 font-mono font-medium">
                총 {originalBoq.length}개 공종 항목
              </span>
            </div>

            <div className="overflow-x-auto max-h-72">
              <table className="w-full text-left table-dense">
                <thead>
                  <tr>
                    <th>공종코드</th>
                    <th>공종 구분</th>
                    <th>공종명</th>
                    <th>규격</th>
                    <th>단위</th>
                    <th className="text-right">원설계 수량</th>
                    <th className="text-right">원설계 단가</th>
                    <th className="text-right">원설계 금액 (원)</th>
                  </tr>
                </thead>
                <tbody>
                  {originalBoq.map((item) => (
                    <tr key={item.id}>
                      <td className="font-mono text-slate-600 font-semibold">{item.itemCode}</td>
                      <td className="text-slate-600 font-medium">{item.category}</td>
                      <td className="font-semibold text-slate-900">{item.name}</td>
                      <td className="text-slate-500 text-[11px]">{item.spec}</td>
                      <td className="text-slate-500">{item.unit}</td>
                      <td className="text-right font-mono-num text-slate-700">{item.originalQty.toLocaleString()}</td>
                      <td className="text-right font-mono-num text-slate-700">{item.originalUnitPrice.toLocaleString()}</td>
                      <td className="text-right font-mono-num font-bold text-slate-900">
                        {item.originalAmount.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
