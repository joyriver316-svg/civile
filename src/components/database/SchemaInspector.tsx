import React, { useState } from 'react';
import {
  Database,
  Table
} from 'lucide-react';
import type { ProjectMaster, BoqItem } from '../../types/geoContract';
import { mockRagDocs, historyChangeOrders } from '../../data/mockGeoData';

interface SchemaInspectorProps {
  project: ProjectMaster;
  boqItems: BoqItem[];
}

export const SchemaInspector: React.FC<SchemaInspectorProps> = ({
  project,
  boqItems,
}) => {
  const [selectedTable, setSelectedTable] = useState<
    'projects' | 'documents' | 'boq_items_original' | 'change_orders' | 'boq_items_changed'
  >('boq_items_changed');

  const tables = [
    {
      id: 'projects' as const,
      name: 'projects',
      label: '프로젝트 마스터',
      desc: '프로젝트 기본 정보 및 예산 변동 추적 마스터',
      count: 1,
    },
    {
      id: 'documents' as const,
      name: 'documents',
      label: '시방서/계약서 Vector DB',
      desc: '건설 텍스트 데이터 및 pgvector 1536dim 임베딩 맵핑',
      count: mockRagDocs.length,
    },
    {
      id: 'boq_items_original' as const,
      name: 'boq_items_original',
      label: '원설계 BOQ 마스터',
      desc: '최초 계약 BOQ 내역 항목 (계약 단가 보호 및 불변성 보장)',
      count: boqItems.length,
    },
    {
      id: 'change_orders' as const,
      name: 'change_orders',
      label: '설계변경 이력 (Change Orders)',
      desc: '차수별 설계변경 헤더 및 AI 종합 분석 요약',
      count: historyChangeOrders.length,
    },
    {
      id: 'boq_items_changed' as const,
      name: 'boq_items_changed',
      label: '설계변경 BOQ Delta',
      desc: '설계변경 수량/단가 변동 및 신규/협의단가 갱신 내역',
      count: boqItems.length,
    },
  ];

  return (
    <div className="p-4 space-y-4 max-w-[1800px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold bg-slate-900 text-white px-2 py-0.5 rounded uppercase font-mono">
              RDBMS + VECTOR
            </span>
            <h2 className="text-base font-bold text-slate-900">
              데이터베이스 스키마 및 벡터 스토어 인스펙터 (Database & Vector Inspector)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            과업지시서 3.1항 규정에 따른 5개 하이브리드 데이터 모델(PostgreSQL + pgvector)의 구조 및 실시간 적재 데이터입니다.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Left Column: Tables Navigation */}
        <div className="bg-white rounded-lg border border-slate-200 p-3 shadow-xs space-y-2">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider px-2 py-1 flex items-center space-x-1.5 border-b border-slate-100 pb-2">
            <Database className="w-3.5 h-3.5 text-blue-600" />
            <span>Database Tables ({tables.length})</span>
          </h3>

          <div className="space-y-1">
            {tables.map((t) => {
              const isActive = selectedTable === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedTable(t.id)}
                  className={`w-full text-left p-2 rounded text-xs transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-slate-900 text-white font-bold shadow-xs'
                      : 'hover:bg-slate-100 text-slate-700 font-medium'
                  }`}
                >
                  <div className="truncate">
                    <div className="font-mono text-[11px] truncate">{t.name}</div>
                    <div className={`text-[10px] truncate ${isActive ? 'text-slate-300' : 'text-slate-400'}`}>
                      {t.label}
                    </div>
                  </div>
                  <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded ${
                    isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {t.count} rows
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column (3 cols): Selected Table Detail & Data Preview */}
        <div className="lg:col-span-3 space-y-4">
          {/* Table Banner info */}
          <div className="bg-slate-900 text-white rounded-lg p-3.5 border border-slate-800 flex items-center justify-between shadow-md">
            <div>
              <div className="flex items-center space-x-2">
                <Table className="w-4 h-4 text-blue-400" />
                <span className="font-mono font-bold text-sm text-blue-300">{selectedTable}</span>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.2 rounded border border-blue-500/30">
                  POSTGRESQL + PGVECTOR
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                {tables.find((t) => t.id === selectedTable)?.desc}
              </p>
            </div>
          </div>

          {/* Table Data View */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center text-xs">
              <span className="font-bold text-slate-800 font-mono">SELECT * FROM {selectedTable} LIMIT 50;</span>
              <span className="text-slate-500 font-mono text-[10px]">Indexed & Foreign Keys Active</span>
            </div>

            <div className="overflow-x-auto max-h-96">
              {selectedTable === 'projects' && (
                <table className="w-full text-left table-dense">
                  <thead>
                    <tr>
                      <th>id (PK)</th>
                      <th>code</th>
                      <th>name</th>
                      <th>contract_amount</th>
                      <th>current_estimate</th>
                      <th>delta_amount</th>
                      <th>status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-mono text-blue-600 font-bold">{project.id}</td>
                      <td className="font-mono text-slate-600">{project.code}</td>
                      <td className="font-bold text-slate-900">{project.name}</td>
                      <td className="font-mono-num text-right">{project.contractAmount.toLocaleString()}원</td>
                      <td className="font-mono-num text-right text-red-600 font-bold">{project.currentEstimate.toLocaleString()}원</td>
                      <td className="font-mono-num text-right text-red-600 font-bold">+{project.deltaAmount.toLocaleString()}원</td>
                      <td>
                        <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded">
                          {project.status}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              )}

              {selectedTable === 'documents' && (
                <table className="w-full text-left table-dense">
                  <thead>
                    <tr>
                      <th>id (PK)</th>
                      <th>doc_name</th>
                      <th>doc_type</th>
                      <th>embedding_1536dim</th>
                      <th>page_ref</th>
                      <th>chunk_content</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockRagDocs.map((doc) => (
                      <tr key={doc.id}>
                        <td className="font-mono text-blue-600 font-bold">{doc.id}</td>
                        <td className="font-semibold text-slate-900">{doc.docName}</td>
                        <td className="text-slate-600">{doc.docType}</td>
                        <td className="font-mono text-[10px] text-purple-600">[0.0241, -0.1158, 0.0892, ...]</td>
                        <td className="font-mono text-slate-500">{doc.pageRef}</td>
                        <td className="text-slate-600 truncate max-w-[300px]">{doc.chunkContent}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {selectedTable === 'boq_items_original' && (
                <table className="w-full text-left table-dense">
                  <thead>
                    <tr>
                      <th>id (PK)</th>
                      <th>item_code</th>
                      <th>category</th>
                      <th>name</th>
                      <th>unit</th>
                      <th className="text-right">original_qty</th>
                      <th className="text-right">original_unit_price</th>
                      <th className="text-right">original_amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {boqItems.map((item) => (
                      <tr key={item.id}>
                        <td className="font-mono text-blue-600 font-bold">{item.id}</td>
                        <td className="font-mono text-slate-600">{item.itemCode}</td>
                        <td className="text-slate-600">{item.category}</td>
                        <td className="font-semibold text-slate-900">{item.name}</td>
                        <td className="text-slate-500">{item.unit}</td>
                        <td className="text-right font-mono-num">{item.originalQty.toLocaleString()}</td>
                        <td className="text-right font-mono-num">{item.originalUnitPrice.toLocaleString()}</td>
                        <td className="text-right font-mono-num font-bold">{item.originalAmount.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {selectedTable === 'change_orders' && (
                <table className="w-full text-left table-dense">
                  <thead>
                    <tr>
                      <th>id (PK)</th>
                      <th>change_order_no</th>
                      <th>title</th>
                      <th>triggered_by</th>
                      <th className="text-right">delta_total_amount</th>
                      <th>legal_risk_score</th>
                      <th>status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historyChangeOrders.map((co) => (
                      <tr key={co.id}>
                        <td className="font-mono text-blue-600 font-bold">{co.id}</td>
                        <td className="font-mono text-slate-900 font-bold">#{co.changeOrderNo}</td>
                        <td className="font-semibold text-slate-900">{co.title}</td>
                        <td className="text-slate-600">{co.triggeredBy}</td>
                        <td className="text-right font-mono-num font-bold text-red-600">+{co.deltaTotalAmount.toLocaleString()}원</td>
                        <td className="font-mono font-bold text-emerald-600">{co.legalRiskScore}/100</td>
                        <td>
                          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded">
                            {co.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {selectedTable === 'boq_items_changed' && (
                <table className="w-full text-left table-dense">
                  <thead>
                    <tr>
                      <th>id (PK)</th>
                      <th>item_code</th>
                      <th>changed_qty</th>
                      <th>changed_unit_price</th>
                      <th>changed_amount</th>
                      <th className="text-right">delta_qty</th>
                      <th className="text-right">delta_amount</th>
                      <th>unit_price_type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {boqItems.map((item) => (
                      <tr key={item.id}>
                        <td className="font-mono text-blue-600 font-bold">{item.id}</td>
                        <td className="font-mono text-slate-600">{item.itemCode}</td>
                        <td className="font-mono-num font-bold text-blue-900">{item.changedQty.toLocaleString()}</td>
                        <td className="font-mono-num text-slate-900">{item.changedUnitPrice.toLocaleString()}</td>
                        <td className="font-mono-num font-bold text-blue-900">{item.changedAmount.toLocaleString()}</td>
                        <td className={`text-right font-mono-num font-bold ${item.deltaQty > 0 ? 'text-red-600' : item.deltaQty < 0 ? 'text-blue-600' : 'text-slate-500'}`}>
                          {item.deltaQty > 0 ? `+${item.deltaQty.toLocaleString()}` : item.deltaQty.toLocaleString()}
                        </td>
                        <td className={`text-right font-mono-num font-bold ${item.deltaAmount > 0 ? 'text-red-600' : item.deltaAmount < 0 ? 'text-blue-600' : 'text-slate-500'}`}>
                          {item.deltaAmount > 0 ? `+${item.deltaAmount.toLocaleString()}` : item.deltaAmount.toLocaleString()}
                        </td>
                        <td>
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
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
