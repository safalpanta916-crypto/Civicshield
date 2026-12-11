import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Coordinates } from '../types';

interface RegionalMarker {
  label: string;
  coords: Coordinates;
  countText: string;
  avgMinutes: number;
  suppressed?: boolean;
}

interface LeafletMapProps {
  mode: 'picker' | 'tracking' | 'nepal-overview';
  center: Coordinates;
  zoom?: number;
  heightClass?: string;
  incidentCoords?: Coordinates;
  unitCoords?: Coordinates | null;
  unitLabel?: string | null;
  areaLabel?: string;
  regionalMarkers?: RegionalMarker[];
  onPickLocation?: (coords: Coordinates) => void;
}

export function LeafletMap({
  mode,
  center,
  zoom = 13,
  heightClass = 'h-72',
  incidentCoords,
  unitCoords,
  unitLabel,
  areaLabel,
  regionalMarkers,
  onPickLocation,
}: LeafletMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [center.lat, center.lng],
      zoom,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO · Demo Simulation Layer',
      maxZoom: 18,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();
    map.setView([center.lat, center.lng], zoom, { animate: true });

    if (mode === 'picker') {
      const target = incidentCoords || center;
      const circle = L.circle([target.lat, target.lng], {
        radius: 350,
        color: '#318BFF',
        weight: 2,
        fillColor: '#318BFF',
        fillOpacity: 0.2,
      }).addTo(group);

      L.circleMarker([target.lat, target.lng], {
        radius: 7,
        color: '#FFFFFF',
        weight: 2,
        fillColor: '#318BFF',
        fillOpacity: 1,
      })
        .bindPopup('Approximate Demo Incident Zone (Privacy-fuzzed)')
        .addTo(group);

      circle.bindTooltip('Approximate zone radius (~350m)', { direction: 'top' });

      const handleClick = (e: L.LeafletMouseEvent) => {
        if (onPickLocation) {
          onPickLocation({
            lat: Number(e.latlng.lat.toFixed(4)),
            lng: Number(e.latlng.lng.toFixed(4)),
          });
        }
      };

      map.on('click', handleClick);
      return () => {
        map.off('click', handleClick);
      };
    }

    if (mode === 'tracking' && incidentCoords) {
      L.circle([incidentCoords.lat, incidentCoords.lng], {
        radius: 400,
        color: '#22D3EE',
        weight: 1.5,
        dashArray: '4 4',
        fillColor: '#22D3EE',
        fillOpacity: 0.14,
      })
        .bindPopup(
          `<div class="text-xs"><strong class="text-white">Approximate Incident Zone</strong><br/><span class="text-slate-300">${areaLabel || 'Demo Zone'}</span><br/><span class="text-slate-400">Exact address hidden for safety</span></div>`
        )
        .addTo(group);

      L.circleMarker([incidentCoords.lat, incidentCoords.lng], {
        radius: 7,
        color: '#FFFFFF',
        weight: 2,
        fillColor: '#22D3EE',
        fillOpacity: 1,
      }).addTo(group);

      if (unitCoords) {
        L.polyline(
          [
            [unitCoords.lat, unitCoords.lng],
            [incidentCoords.lat, incidentCoords.lng],
          ],
          {
            color: '#318BFF',
            weight: 2.5,
            dashArray: '6 6',
            opacity: 0.85,
          }
        ).addTo(group);

        L.circleMarker([unitCoords.lat, unitCoords.lng], {
          radius: 9,
          color: '#FFFFFF',
          weight: 2,
          fillColor: '#318BFF',
          fillOpacity: 1,
        })
          .bindPopup(
            `<div class="text-xs"><strong class="text-white">${unitLabel || 'Simulated Patrol Unit'}</strong><br/><span class="text-slate-300">Synthetic demonstration marker only</span></div>`
          )
          .addTo(group);
      }
    }

    if (mode === 'nepal-overview' && regionalMarkers) {
      regionalMarkers.forEach((m) => {
        const markerColor = m.suppressed ? '#F59E0B' : '#318BFF';
        L.circleMarker([m.coords.lat, m.coords.lng], {
          radius: m.suppressed ? 8 : 12,
          color: '#F8FAFC',
          weight: 1.5,
          fillColor: markerColor,
          fillOpacity: 0.85,
        })
          .bindPopup(
            `<div class="text-xs space-y-1">
              <div class="font-semibold text-white">${m.label} Province</div>
              <div class="text-slate-300">Demo Requests: ${m.countText}</div>
              <div class="text-slate-400">Avg Simulated Response: ${m.avgMinutes} min</div>
            </div>`
          )
          .addTo(group);
      });
    }
  }, [mode, center, zoom, incidentCoords, unitCoords, unitLabel, areaLabel, regionalMarkers, onPickLocation]);

  return (
    <div className={`relative w-full overflow-hidden rounded-lg border border-slate-800 bg-[#07111F] ${heightClass}`}>
      <div ref={containerRef} className="h-full w-full z-0" />
      <div className="pointer-events-none absolute bottom-2 left-2 z-[400] rounded border border-slate-700/80 bg-[#07111F]/90 px-2.5 py-1 text-[11px] text-slate-300">
        {mode === 'picker' && 'Click map to select approximate demo zone'}
        {mode === 'tracking' && 'Synthetic map markers · Exact officer & citizen coordinates protected'}
        {mode === 'nepal-overview' && 'Aggregated provincial demo coverage · Small-cell suppression active'}
      </div>
    </div>
  );
}
