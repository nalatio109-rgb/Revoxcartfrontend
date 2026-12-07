import React, { useState, useCallback } from 'react';
import { InteriorScene } from './InteriorScene';
import { TopCategoryBar } from './TopCategoryBar';
import { CustomizationPanel } from './CustomizationPanel';
import { ToolRail } from './ToolRail';
import { DesignSummary } from './DesignSummary';
import { CompareModal } from './CompareModal';
import { ConsultationModal3D } from './ConsultationModal3D';
import {
  DEFAULT_CONFIGURATION,
  COMPONENTS,
  CATEGORIES,
  MATERIALS,
  LEATHER_COLORS
} from '../../data/configuratorData';

export const CarInteriorStudio = ({
  isHeroMode = true,
  onOpenGlobalConsultation
}) => {
  // State for vehicle configuration
  const [configuration, setConfiguration] = useState(DEFAULT_CONFIGURATION);
  const [selectedCategory, setSelectedCategory] = useState('seats');
  const [selectedComponentId, setSelectedComponentId] = useState('driverSeat');
  const [viewMode, setViewMode] = useState('3d'); // '3d' | 'detail'
  const [isPanelCollapsed, setIsPanelCollapsed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Modals state
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [saveToast, setSaveToast] = useState(null);
  const [estimatedPrice, setEstimatedPrice] = useState(28000000);

  // Handle category change
  const handleSelectCategory = (catId, defaultComponentId) => {
    setSelectedCategory(catId);
    if (defaultComponentId) {
      setSelectedComponentId(defaultComponentId);
    }
  };

  // Handle direct click on 3D component mesh
  const handleSelectComponent = useCallback((componentId) => {
    setSelectedComponentId(componentId);
    const compInfo = COMPONENTS.find((c) => c.id === componentId);
    if (compInfo) {
      setSelectedCategory(compInfo.category);
      setIsPanelCollapsed(false);
    }
  }, []);

  // Update a component's config
  const handleUpdateComponent = (componentId, updates) => {
    setConfiguration((prev) => {
      // If it's a global property like accentTrim or ambientLighting
      if (typeof updates === 'string' && (componentId === 'accentTrim' || componentId === 'ambientLighting')) {
        return { ...prev, [componentId]: updates };
      }

      // If it's seat colors, synchronize driver & passenger if desired or per component
      const current = prev[componentId] || {};
      const updatedComp = { ...current, ...updates };

      const next = { ...prev, [componentId]: updatedComp };

      // Optional smart sync: if user changes driver seat color/material, also update passenger & rear for harmony
      if (componentId === 'driverSeat') {
        if (updates.color) {
          next.passengerSeat = { ...next.passengerSeat, color: updates.color };
          next.rearSeats = { ...next.rearSeats, color: updates.color };
          next.doorPanels = { ...next.doorPanels, color: updates.color };
          next.armrests = { ...next.armrests, color: updates.color };
        }
        if (updates.material) {
          next.passengerSeat = { ...next.passengerSeat, material: updates.material };
          next.rearSeats = { ...next.rearSeats, material: updates.material };
        }
        if (updates.stitchingStyle) {
          next.passengerSeat = { ...next.passengerSeat, stitchingStyle: updates.stitchingStyle };
          next.rearSeats = { ...next.rearSeats, stitchingStyle: updates.stitchingStyle };
        }
        if (updates.stitchingColor) {
          next.passengerSeat = { ...next.passengerSeat, stitchingColor: updates.stitchingColor };
          next.rearSeats = { ...next.rearSeats, stitchingColor: updates.stitchingColor };
        }
      }

      return next;
    });
  };

  // Reset a component to default
  const handleResetComponent = (componentId) => {
    setConfiguration((prev) => ({
      ...prev,
      [componentId]: DEFAULT_CONFIGURATION[componentId] || prev[componentId]
    }));
  };

  // Save design configuration
  const handleSaveDesign = () => {
    const configBlob = {
      brand: 'REVOX Automotive',
      studio: 'Car Interior Studio 3D',
      timestamp: new Date().toISOString(),
      configuration
    };
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(configBlob, null, 2))}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `REVOX-Interior-Design-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setSaveToast('Đã lưu cấu hình thiết kế nội thất thành công!');
    setTimeout(() => setSaveToast(null), 3500);
  };

  // Reset camera
  const handleResetCamera = () => {
    setViewMode('3d');
    setSelectedComponentId('driverSeat');
    setSelectedCategory('seats');
  };

  return (
    <div
      className={`relative w-full overflow-hidden font-sans transition-all duration-300 ${
        isFullscreen
          ? 'fixed inset-0 z-50 h-screen w-screen bg-[#101113]'
          : 'h-[750px] sm:h-[820px] lg:h-[880px] bg-[#101113]'
      }`}
    >
      {/* 1. Immersive 3D Vehicle Interior Scene */}
      <InteriorScene
        configuration={configuration}
        selectedComponentId={selectedComponentId}
        onSelectComponent={handleSelectComponent}
        viewMode={viewMode}
        isStudioFullscreen={isFullscreen}
      />

      {/* 2. Top Floating Glass Category Bar */}
      <TopCategoryBar
        activeCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* 3. Left Floating Glass Tool Rail */}
      <ToolRail
        viewMode={viewMode}
        onSetViewMode={setViewMode}
        onOpenCompare={() => setIsCompareOpen(true)}
        onSaveDesign={handleSaveDesign}
        isFullscreen={isFullscreen}
        onToggleFullscreen={() => setIsFullscreen(!isFullscreen)}
        onResetCamera={handleResetCamera}
      />

      {/* 4. Right Floating Glass Customization Panel */}
      <CustomizationPanel
        selectedComponentId={selectedComponentId}
        configuration={configuration}
        onUpdateComponent={handleUpdateComponent}
        onResetComponent={handleResetComponent}
        onApplyConfiguration={() => {
          setSaveToast('Đã áp dụng toàn bộ cấu hình vào mô hình 3D!');
          setTimeout(() => setSaveToast(null), 3000);
        }}
        isCollapsed={isPanelCollapsed}
        onToggleCollapse={() => setIsPanelCollapsed(!isPanelCollapsed)}
      />

      {/* 5. Bottom Configuration Summary Card */}
      <DesignSummary
        configuration={configuration}
        onSaveDesign={handleSaveDesign}
        onRequestConsultation={(price) => {
          setEstimatedPrice(price);
          setIsConsultationOpen(true);
        }}
      />

      {/* 6. Notification Toast */}
      {saveToast && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-white text-revox-dark text-xs font-bold shadow-2xl border border-white/20 animate-fade-in flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* 7. Compare OEM vs Custom Modal */}
      <CompareModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        configuration={configuration}
      />

      {/* 8. 3D Consultation Request Modal */}
      <ConsultationModal3D
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        configuration={configuration}
        estimatedPrice={estimatedPrice}
      />
    </div>
  );
};

