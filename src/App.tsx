import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { OverviewDashboard } from './components/dashboard/OverviewDashboard';
import { DocumentIntake } from './components/step1/DocumentIntake';
import { GeoRiskInput } from './components/step2/GeoRiskInput';
import { OntologyCheck } from './components/step3/OntologyCheck';
import { ReportGenerator } from './components/step4/ReportGenerator';
import { SchemaInspector } from './components/database/SchemaInspector';

import {
  initialProject,
  initialBoqItems
} from './data/mockGeoData';
import type { StepType, StrataChangeInput, BoqItem, ProjectMaster } from './types/geoContract';

export function App() {
  const [currentStep, setCurrentStep] = useState<StepType>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Core App State
  const [project, setProject] = useState<ProjectMaster>(initialProject);
  const [boqItems, setBoqItems] = useState<BoqItem[]>(initialBoqItems);
  const [strataParams, setStrataParams] = useState<StrataChangeInput>({
    stationRange: 'STA. 2+400 ~ 2+650',
    originalSoilVolume: 180000,
    newSoilVolume: 100000,
    newRippingRockVolume: 70000,
    newBlastingRockVolume: 70000,
    haulDistanceKm: 12.0,
    slopeProtectionReq: true,
    groundwaterLevelDelta: -2.5,
    userNote: '지반 굴착 중 대량 발파암 출현 요인을 감지하였습니다.',
  });

  // Handler for updating Strata parameters and recalculating BOQ delta
  const handleUpdateStrataParams = (newParams: StrataChangeInput) => {
    setStrataParams(newParams);

    // Dynamic Recalculation of BOQ items based on new parameters
    const updatedBoqs = boqItems.map((item) => {
      if (item.id === 'BOQ-001') {
        // Soil
        const changedQty = newParams.newSoilVolume;
        const deltaQty = changedQty - item.originalQty;
        const deltaAmount = deltaQty * item.originalUnitPrice;
        return {
          ...item,
          changedQty,
          deltaQty,
          changedAmount: changedQty * item.originalUnitPrice,
          deltaAmount,
        };
      }
      if (item.id === 'BOQ-002') {
        // Ripping
        const changedQty = newParams.newRippingRockVolume;
        const deltaQty = changedQty - item.originalQty;
        const deltaAmount = deltaQty * item.originalUnitPrice;
        return {
          ...item,
          changedQty,
          deltaQty,
          changedAmount: changedQty * item.originalUnitPrice,
          deltaAmount,
        };
      }
      if (item.id === 'BOQ-003') {
        // Blasting
        const changedQty = newParams.newBlastingRockVolume;
        const deltaQty = changedQty - item.originalQty;
        const changedAmount = changedQty * item.changedUnitPrice;
        const deltaAmount = changedAmount - item.originalAmount;
        return {
          ...item,
          changedQty,
          deltaQty,
          changedAmount,
          deltaAmount,
        };
      }
      return item;
    });

    setBoqItems(updatedBoqs);

    // Update project total figures
    const totalDelta = updatedBoqs.reduce((acc, curr) => acc + curr.deltaAmount, 0);
    const newEstimate = project.contractAmount + totalDelta;
    const deltaPercentage = Number(((totalDelta / project.contractAmount) * 100).toFixed(2));

    setProject({
      ...project,
      currentEstimate: newEstimate,
      deltaAmount: totalDelta,
      deltaPercentage,
      lastUpdated: new Date().toISOString().replace('T', ' ').substring(0, 19),
    });
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-100 font-sans text-slate-900">
      {/* High-density Dark LNB Sidebar */}
      <Sidebar
        currentStep={currentStep}
        onSelectStep={setCurrentStep}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Container */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Global High-Density Header */}
        <Header
          project={project}
          onRefreshData={() => handleUpdateStrataParams(strataParams)}
        />

        {/* Dynamic Content View */}
        <main className="flex-1 overflow-y-auto bg-slate-100/90 dark-scroll">
          {currentStep === 'dashboard' && (
            <OverviewDashboard
              project={project}
              boqItems={boqItems}
              onNavigateStep={setCurrentStep}
            />
          )}

          {currentStep === 'step1' && (
            <DocumentIntake
              originalBoq={boqItems}
              onNextStep={() => setCurrentStep('step2')}
            />
          )}

          {currentStep === 'step2' && (
            <GeoRiskInput
              onNextStep={() => setCurrentStep('step3')}
              onUpdateStrataParams={handleUpdateStrataParams}
            />
          )}

          {currentStep === 'step3' && (
            <OntologyCheck
              params={strataParams}
              onNextStep={() => setCurrentStep('step4')}
            />
          )}

          {currentStep === 'step4' && (
            <ReportGenerator
              project={project}
              boqItems={boqItems}
              strataParams={strataParams}
            />
          )}

          {currentStep === 'database' && (
            <SchemaInspector
              project={project}
              boqItems={boqItems}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
