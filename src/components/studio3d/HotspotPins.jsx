import React from 'react';
import { Plus, X } from 'lucide-react';

export const HOTSPOTS_DATA = [
  {
    id: 'hood',
    componentId: 'exteriorPaint',
    title: 'Exterior Paint & Hood',
    subtitle: 'Metallic Lacquer Finish',
    position: [0.0, 0.78, 1.15]
  },
  {
    id: 'fender',
    componentId: 'exteriorPaint',
    title: 'Front Fender & Port',
    subtitle: 'Body Panels & Badging',
    position: [-0.94, 0.72, 0.65]
  },
  {
    id: 'wheel',
    componentId: 'wheels',
    title: 'Turbine Alloy Wheels',
    subtitle: 'Forged Rims & Calipers',
    position: [-0.98, 0.36, 1.25]
  },
  {
    id: 'skirt',
    componentId: 'trim',
    title: 'Carbon Aero Skirts',
    subtitle: 'Composite Ground Effects',
    position: [-0.95, 0.22, 0.0]
  },
  {
    id: 'interior',
    componentId: 'seats',
    title: 'Cockpit & Leather Seats',
    subtitle: 'Nappa & Alcantara Bespoke',
    position: [-0.35, 0.95, -0.15]
  }
];

export const HotspotPins = ({
  projectedPins = [], // array of { id, x, y, visible }
  activePinId,
  onSelectPin,
  onSetCursorState
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden select-none">
      {projectedPins.map((pin) => {
        if (!pin.visible) return null;

        const hotspot = HOTSPOTS_DATA.find((h) => h.id === pin.id);
        if (!hotspot) return null;

        const isActive = activePinId === pin.id;

        return (
          <div
            key={pin.id}
            className="absolute pointer-events-auto transition-transform duration-75 will-change-transform"
            style={{
              left: `${pin.x}px`,
              top: `${pin.y}px`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="relative group flex items-center justify-center">
              
              {/* Outer Pulsing Yellow Glow Halo */}
              <div
                className={`absolute rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-10 h-10 bg-yellow-400/40 animate-ping'
                    : 'w-8 h-8 bg-yellow-400/25 group-hover:scale-125'
                }`}
              />

              {/* Central Glowing Yellow Button (Matching Image 1) */}
              <button
                type="button"
                onClick={() => onSelectPin(pin.id, hotspot.componentId)}
                onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
                onMouseLeave={() => onSetCursorState && onSetCursorState('DRAG')}
                className={`relative w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-all duration-200 shadow-[0_0_15px_rgba(234,179,8,0.85)] ${
                  isActive
                    ? 'bg-[#EAB308] text-black scale-110 ring-2 ring-white'
                    : 'bg-[#FACC15]/90 hover:bg-[#EAB308] text-black/90 hover:scale-115'
                }`}
                title={hotspot.title}
              >
                {isActive ? (
                  <X className="w-3.5 h-3.5 stroke-[3]" />
                ) : (
                  <Plus className="w-3.5 h-3.5 stroke-[3]" />
                )}
              </button>

              {/* Floating Tooltip Pill on Hover */}
              <div className="absolute left-8 sm:left-9 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl glass text-white text-xs font-semibold whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity border border-white/20 shadow-2xl text-left hidden sm:block">
                <span className="font-bold text-[#FACC15] block text-[11px]">
                  {hotspot.title}
                </span>
                <span className="text-white/60 text-[9px] block">
                  {hotspot.subtitle}
                </span>
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
};

