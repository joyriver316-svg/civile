export type StepType = 'dashboard' | 'step1' | 'step2' | 'step3' | 'step4' | 'database';

export interface ProjectMaster {
  id: string;
  code: string;
  name: string;
  location: string;
  contractor: string; // 시공사
  client: string; // 발주처 (예: 한국도로공사 / 국토교통부)
  contractAmount: number; // 최초 계약금액 (원)
  currentEstimate: number; // 변경 예상금액 (원)
  deltaAmount: number; // 증감액 (원)
  deltaPercentage: number; // 증감율 (%)
  totalSoilVolume: number; // 총 토공량 (m3)
  currentChangeOrder: number; // 현재 설계변경 차수 (예: 1차)
  status: 'In Progress' | 'Under Review' | 'Approved' | 'Draft';
  lastUpdated: string;
}

export interface BoqItem {
  id: string;
  itemCode: string; // 공종 코드 (예: CE-SOIL-010)
  category: string; // 공종 구분 (토공사, 구조물공사, 배수공사, 지반보강공)
  name: string; // 공종명
  spec: string; // 규격
  unit: string; // 단위 (m3, m2, m, ton, 개소)
  originalQty: number; // 원설계 수량
  originalUnitPrice: number; // 원설계 단가 (원)
  originalAmount: number; // 원설계 금액 (원)
  changedQty: number; // 변경 수량
  changedUnitPrice: number; // 변경 단가 (원, 신규/협의단가 적용)
  changedAmount: number; // 변경 금액 (원)
  deltaQty: number; // 수량 증감 (Delta)
  deltaAmount: number; // 금액 증감 (Delta)
  unitPriceType: '계약단가' | '신규단가' | '협의단가';
  reason: string; // 변동 사유
}

export interface StrataChangeInput {
  stationRange: string; // 예: STA. 2+400 ~ STA. 2+650
  originalSoilVolume: number; // 변경 전 토사 굴착량 (m3)
  newSoilVolume: number; // 변경 후 토사 굴착량 (m3)
  newRippingRockVolume: number; // 신규 리핑암 발생량 (m3)
  newBlastingRockVolume: number; // 신규 발파암 발생량 (m3)
  haulDistanceKm: number; // 사토장 운반거리 변경 (km)
  slopeProtectionReq: boolean; // 사면보강(록볼트/숏크리트) 필요 여부
  groundwaterLevelDelta: number; // 지하수위 변동 (m)
  userNote: string; // 엔지니어 현장 메모 / 발주처 지시사항
}

export interface OntologyNode {
  id: string;
  label: string;
  category: 'Primary' | 'Derived' | 'Constraint';
  unit: string;
  currentValue: number;
  unitPrice: number;
  dependencies: string[]; // 종속된 하위 공종 ID
  ruleDescription: string;
}

export interface LegalCheckRule {
  id: string;
  clause: string; // 조항 (예: 공사계약일반조건 제20조 제1항)
  title: string;
  relevanceScore: number; // 0 ~ 100%
  status: 'Pass' | 'Warning' | 'Review Required';
  summary: string;
  matchedKeywords: string[];
}

export interface ChangeOrderRecord {
  id: string;
  changeOrderNo: number; // 차수
  title: string;
  date: string;
  triggeredBy: string; // 발입자 / 엔지니어
  status: 'Draft' | 'AI Analyzed' | 'Submitted' | 'Approved';
  deltaTotalAmount: number; // 차수별 금액 변동
  summaryText: string;
  legalRiskScore: number; // 0~100 (높을수록 안전)
}

export interface DocumentRAGItem {
  id: string;
  docName: string;
  docType: '시방서' | '계약서' | '내역서' | '지반조사보고서';
  chunkContent: string;
  similarityScore: number;
  pageRef: string;
  categoryTag: string;
}
