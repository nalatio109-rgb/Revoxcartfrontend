import React, { useState, useCallback } from 'react';
import { GlassCursor } from './GlassCursor';
import { TopNavPill } from './TopNavPill';
import { ComponentSelector } from './ComponentSelector';
import { InteriorScene } from './InteriorScene';
import { MaterialArc } from './MaterialArc';
import { CustomizationPanel } from './CustomizationPanel';
import { ToolRail } from './ToolRail';
import { DesignSummary } from './DesignSummary';
import { CompareModal } from './CompareModal';
import { ConsultationModal3D } from './ConsultationModal3D';
import {
  DEFAULT_AUTOSKIN_CONFIG,
  COMPONENTS,
  MATERIALS,
  COLORS
} from '../../data/autoSkinData';

export const AutoSkinStudio = () => {
  // Configuration State
  const [config, setConfig] = useState(DEFAULT_AUTOSKIN_CONFIG);
  const [activeTab, setActiveTab] = useState('INTERIOR'); // 'INTERIOR' | 'MATERIALS' | 'COLORS' | 'STITCHING' | 'DETAILS'
  const [activeComponentId, setActiveComponentId] = useState('seats');
  const [viewMode, setViewMode] = useState('rotate'); // 'rotate' | 'focus'
  const [isPanelCollapsed, setIsPanelCollapsed] = useState(false);
  const [cursorState, setCursorState] = useState('DRAG'); // 'SELECT MATERIAL' | 'CUSTOMIZE' | 'DRAG' | 'CLICK'

  // Modals & Notifications
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [currentPrice, setCurrentPrice] = useState(24900);

  // Update component configuration
  const handleUpdateComponent = useCallback((componentId, updates) => {
    setConfig((prev) => {
      // Global keys
      if (componentId === 'ambientLighting' || componentId === 'basePrice' || componentId === 'carPaintColor') {
        return { ...prev, [componentId]: updates };
      }

      if (componentId === 'exteriorPaint') {
        return {
          ...prev,
          carPaintColor: updates.color || prev.carPaintColor,
          seats: { ...prev.seats, color: updates.color || prev.seats.color }
        };
      }

      const existing = prev[componentId] || {};
      const updatedComp = { ...existing, ...updates };

      const next = { ...prev, [componentId]: updatedComp };

      // Synchronize seat colors with car body & door inserts if updating seat color
      if (componentId === 'seats' && updates.color) {
        next.carPaintColor = updates.color;
        next.doorPanels = { ...next.doorPanels, color: updates.color };
      }

      return next;
    });
  }, []);

  // Reset component to defaults
  const handleResetComponent = useCallback((componentId) => {
    setConfig((prev) => ({
      ...prev,
      [componentId]: DEFAULT_AUTOSKIN_CONFIG[componentId] || prev[componentId]
    }));
    setToastMessage(`Reset ${componentId} to factory settings`);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  // Save design to JSON
  const handleSaveDesign = () => {
    const payload = {
      project: 'AutoSkin Studio',
      title: '3D Automotive Interior Customization',
      timestamp: new Date().toISOString(),
      configuration: config
    };
    const blob = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(payload, null, 2))}`;
    const anchor = document.createElement('a');
    anchor.setAttribute('href', blob);
    anchor.setAttribute('download', `AutoSkin-Bespoke-Design-${Date.now()}.json`);
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setToastMessage('Bespoke design saved to local machine');
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Reset view to default
  const handleResetView = () => {
    setViewMode('rotate');
    setActiveComponentId('seats');
    setToastMessage('Camera perspective reset');
    setTimeout(() => setToastMessage(null), 2500);
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#101113] text-[#f5f4f1] font-sans select-none">
      
      {/* 1. Custom 58px VisionOS Glass Cursor */}
      <GlassCursor cursorState={cursorState} />

      {/* 2. Top Pill-Shaped Glass Navigation Bar */}
      <TopNavPill
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onSetCursorState={setCursorState}
      />

      {/* 3. Floating Glass Component Navigation Bar */}
      <ComponentSelector
        activeComponentId={activeComponentId}
        onSelectComponent={(compId) => {
          setActiveComponentId(compId);
          setConfig((prev) => ({ ...prev, activeComponent: compId }));
        }}
        onSetCursorState={setCursorState}
      />

      {/* 4. Main 3D Vehicle Interior Scene (70% Screen Presence) */}
      <div className="absolute inset-0 z-10 w-full h-full">
        <InteriorScene
          configuration={config}
          activeComponentId={activeComponentId}
          onSelectComponent={(compId) => {
            setActiveComponentId(compId);
            setConfig((prev) => ({ ...prev, activeComponent: compId }));
          }}
          viewMode={viewMode}
          onSetCursorState={setCursorState}
        />
      </div>

      {/* 5. 3D Floating Arc of 12 Material Cards (Shows when in MATERIALS or INTERIOR tab) */}
      {(activeTab === 'MATERIALS' || activeTab === 'INTERIOR') && (
        <MaterialArc
          selectedMaterialId={config[activeComponentId]?.material || 'nappa'}
          onSelectMaterial={(matId) => {
            handleUpdateComponent(activeComponentId, { material: matId });
          }}
          onSetCursorState={setCursorState}
        />
      )}

      {/* 6. Left Glass Tool Rail (Rotate, Focus, Compare, Reset) */}
      <ToolRail
        viewMode={viewMode}
        onSetViewMode={setViewMode}
        onOpenCompare={() => setIsCompareOpen(true)}
        onResetView={handleResetView}
        onSetCursorState={setCursorState}
      />

      {/* 7. Right Vertical Customization Panel (300px, 72vh max) */}
      <CustomizationPanel
        activeComponentId={activeComponentId}
        configuration={config}
        activeTab={activeTab}
        onUpdateComponent={handleUpdateComponent}
        onResetComponent={handleResetComponent}
        isCollapsed={isPanelCollapsed}
        onToggleCollapse={() => setIsPanelCollapsed(!isPanelCollapsed)}
        onSetCursorState={setCursorState}
      />

      {/* 8. Bottom Configuration Summary Card */}
      <DesignSummary
        configuration={{ ...config, activeComponent: activeComponentId }}
        onSaveDesign={handleSaveDesign}
        onGetConsultation={(price) => {
          setCurrentPrice(price);
          setIsConsultationOpen(true);
        }}
        onSetCursorState={setCursorState}
      />

      {/* 9. Floating Toast Notification */}
      {toastMessage && (
        <div className="absolute top-20 right-8 z-50 px-4 py-2 rounded-full glass border border-white/20 text-xs font-bold text-[#c6a574] shadow-2xl animate-fade-in flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c6a574] animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 10. Compare Modal */}
      <CompareModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        configuration={{
          driverSeat: config.seats,
          passengerSeat: config.seats,
          dashboard: config.dashboard
        }}
      />

      {/* 11. Consultation Request Modal */}
      <ConsultationModal3D
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        configuration={{
          driverSeat: config.seats,
          dashboard: config.dashboard
        }}
        estimatedPrice={currentPrice}
      />

    </main>
  );
};

