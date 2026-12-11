import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, MapPin, PhoneCall, ShieldAlert } from 'lucide-react';
import { LeafletMap } from '../components/LeafletMap';
import { DashboardShell } from '../components/SiteLayout';
import { usePlatform } from '../context/PlatformContext';
import type { EmergencyRequest, IncidentCategory, NepalProvince } from '../types';

const INCIDENT_CATEGORIES: IncidentCategory[] = [
  'Immediate personal safety concern',
  'Violence or harassment report',
  'Public disturbance',
  'Theft or property-related incident',
  'Road or traffic emergency',
  'Missing person report',
  'Other emergency',
];

const PROVINCE_DISTRICTS: Record<NepalProvince, { district: string; coords: { lat: number; lng: number } }> = {
  Bagmati: { district: 'Kathmandu', coords: { lat: 27.7172, lng: 85.324 } },
  Gandaki: { district: 'Kaski', coords: { lat: 28.2096, lng: 83.9856 } },
  Koshi: { district: 'Morang', coords: { lat: 26.4525, lng: 87.2718 } },
  Madhesh: { district: 'Dhanusha', coords: { lat: 26.7271, lng: 85.9407 } },
  Lumbini: { district: 'Rupandehi', coords: { lat: 27.6866, lng: 83.4323 } },
  Karnali: { district: 'Surkhet', coords: { lat: 28.6019, lng: 81.6339 } },
  Sudurpashchim: { district: 'Kailali', coords: { lat: 28.6989, lng: 80.5858 } },
};

export function EmergencyRequestPage() {
  const { createEmergencyRequest, navigate, demoLogin } = usePlatform();

  const [category, setCategory] = useState<IncidentCategory>('Road or traffic emergency');
  const [description, setDescription] = useState('');
  const [province, setProvince] = useState<NepalProvince>('Bagmati');
  const [district, setDistrict] = useState('Kathmandu');
  const [approximateArea, setApproximateArea] = useState('Kalanki — Ring Road Demo Sector');
  const [coords, setCoords] = useState({ lat: 27.6933, lng: 85.2816 });
  const [locationSharedSimulated, setLocationSharedSimulated] = useState(true);
  const [contact, setContact] = useState('+977-980-000-0199');
  const [supportingInfo, setSupportingInfo] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [createdRecord, setCreatedRecord] = useState<EmergencyRequest | null>(null);

  const handleProvinceChange = (nextProv: NepalProvince) => {
    setProvince(nextProv);
    const meta = PROVINCE_DISTRICTS[nextProv];
    setDistrict(meta.district);
    setCoords(meta.coords);
    setApproximateArea(`${meta.district} Central Demo Zone`);
  };

  const handleSimulateCurrentLocation = () => {
    setLocationSharedSimulated(true);
    setCoords({ lat: 27.7052, lng: 85.3141 });
    setProvince('Bagmati');
    setDistrict('Kathmandu');
    setApproximateArea('Putalisadak — Bagbazar Demo Zone (Simulated GPS)');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (description.trim().length < 10) {
      setFormError('Please provide an incident description of at least 10 characters.');
      return;
    }
    if (!approximateArea.trim()) {
      setFormError('Please enter an approximate location or select one on the map.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await createEmergencyRequest({
        category,
        description: description.trim(),
        province,
        district: district.trim() || 'Kathmandu',
        approximateArea: approximateArea.trim(),
        lat: coords.lat,
        lng: coords.lng,
        contact: contact.trim(),
        supportingInfo: supportingInfo.trim(),
        locationSharedSimulated,
      });
      setCreatedRecord(created);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to submit demonstration request.');
    } finally {
      setSubmitting(false);
    }
  };

  if (createdRecord) {
    return (
      <DashboardShell
        title="Emergency Request Submitted (Demo)"
        subtitle="Fictional demonstration record created in prototype storage"
      >
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-800 bg-[#0C1929] p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-xs font-medium text-emerald-400">DEMO MODE SUBMISSION CONFIRMED</div>
              <h2 className="font-display text-2xl font-bold text-white">
                Reference Number: <span className="font-mono text-[#22D3EE] tabular-nums">{createdRecord.id}</span>
              </h2>
              <p className="text-sm text-slate-400">
                Your simulated request has been saved to the demonstration ledger and queued for the Police Personnel Demo console. No real police report was transmitted.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-lg border border-slate-800 bg-[#07111F] p-4 text-xs">
            <div>
              <div className="text-slate-400">Incident Category</div>
              <div className="text-white font-medium mt-0.5">{createdRecord.category}</div>
            </div>
            <div>
              <div className="text-slate-400">Current Status</div>
              <div className="text-amber-400 font-medium mt-0.5">{createdRecord.status}</div>
            </div>
            <div>
              <div className="text-slate-400">Approximate Zone</div>
              <div className="text-slate-200 mt-0.5">
                {createdRecord.district}, {createdRecord.province} · {createdRecord.approximateArea}
              </div>
            </div>
            <div>
              <div className="text-slate-400">Privacy Protection</div>
              <div className="text-slate-200 mt-0.5">Contact masked as {createdRecord.contactMasked}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/track', createdRecord.id)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#318BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2574DB] cursor-pointer"
            >
              Track Request Live
            </button>
            <button
              type="button"
              onClick={async () => {
                await demoLogin('police');
                navigate('/police');
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-slate-700 bg-[#07111F] px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 cursor-pointer"
            >
              Switch to Police Demo to Process
            </button>
            <button
              type="button"
              onClick={() => {
                setCreatedRecord(null);
                setDescription('');
                setSupportingInfo('');
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium text-slate-400 hover:text-white cursor-pointer"
            >
              Submit Another Demo Request
            </button>
          </div>
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell
      title="Emergency Assistance Request Portal"
      subtitle="Simulated civic intake workflow · No real emergency dispatch is connected"
    >
      <div className="space-y-6">
        {/* Critical Demo Mode & Safety Banner */}
        <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm">
              <div className="font-semibold text-white">
                DEMO MODE — Simulated Prototype Only (Not an Actual Police Report)
              </div>
              <p className="text-slate-300">
                Submissions remain inside this prototype for demonstration. If you are experiencing a real emergency in Nepal, contact official emergency services immediately.
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-md border border-red-400/40 bg-[#07111F] px-3.5 py-2 text-xs font-semibold text-white shrink-0">
            <PhoneCall className="h-4 w-4 text-red-400" />
            <span className="font-mono tabular-nums">Police: 100 · Ambulance: 102</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Form Fields */}
          <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <ShieldAlert className="h-4 w-4 text-[#318BFF]" />
              <h2 className="font-display text-base font-semibold text-white">Incident Details (Simulated)</h2>
            </div>

            {formError && (
              <div className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                {formError}
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="incident-category" className="block text-xs font-medium text-slate-300">
                Incident Category
              </label>
              <select
                id="incident-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as IncidentCategory)}
                className="w-full min-h-[44px] rounded-md border border-slate-700 bg-[#07111F] px-3 py-2 text-sm text-white focus:border-[#318BFF] focus:outline-none"
              >
                {INCIDENT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="incident-description" className="block text-xs font-medium text-slate-300">
                Description of Situation (Fictional Demo Input)
              </label>
              <textarea
                id="incident-description"
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the simulated incident clearly without entering real sensitive personal data..."
                className="w-full rounded-md border border-slate-700 bg-[#07111F] px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#318BFF] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="incident-province" className="block text-xs font-medium text-slate-300">
                  Province
                </label>
                <select
                  id="incident-province"
                  value={province}
                  onChange={(e) => handleProvinceChange(e.target.value as NepalProvince)}
                  className="w-full min-h-[44px] rounded-md border border-slate-700 bg-[#07111F] px-3 py-2 text-sm text-white focus:border-[#318BFF] focus:outline-none"
                >
                  {(Object.keys(PROVINCE_DISTRICTS) as NepalProvince[]).map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="incident-district" className="block text-xs font-medium text-slate-300">
                  District / Municipality
                </label>
                <input
                  id="incident-district"
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full min-h-[44px] rounded-md border border-slate-700 bg-[#07111F] px-3 py-2 text-sm text-white focus:border-[#318BFF] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="incident-area" className="block text-xs font-medium text-slate-300">
                Manual Approximate Address / Landmark
              </label>
              <input
                id="incident-area"
                type="text"
                required
                value={approximateArea}
                onChange={(e) => setApproximateArea(e.target.value)}
                placeholder="e.g., New Baneshwor Chowk Sector"
                className="w-full min-h-[44px] rounded-md border border-slate-700 bg-[#07111F] px-3 py-2 text-sm text-white focus:border-[#318BFF] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-info" className="block text-xs font-medium text-slate-300">
                  Demo Contact Number (Masked Automatically)
                </label>
                <input
                  id="contact-info"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full min-h-[44px] rounded-md border border-slate-700 bg-[#07111F] px-3 py-2 text-sm text-white font-mono focus:border-[#318BFF] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="supporting-info" className="block text-xs font-medium text-slate-300">
                  Optional Supporting Information
                </label>
                <input
                  id="supporting-info"
                  type="text"
                  value={supportingInfo}
                  onChange={(e) => setSupportingInfo(e.target.value)}
                  placeholder="Optional landmark or safety context"
                  className="w-full min-h-[44px] rounded-md border border-slate-700 bg-[#07111F] px-3 py-2 text-sm text-white focus:border-[#318BFF] focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#318BFF] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2574DB] disabled:opacity-60 cursor-pointer"
              >
                <span>{submitting ? 'Logging Demo Request...' : 'Submit Simulated Request'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Map Picker & Privacy Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#22D3EE]" />
                  <h3 className="font-display text-sm font-semibold text-white">Approximate Map Selector</h3>
                </div>
                <button
                  type="button"
                  onClick={handleSimulateCurrentLocation}
                  className="text-xs font-medium text-[#318BFF] hover:text-white cursor-pointer"
                >
                  Simulate Current Location
                </button>
              </div>

              <LeafletMap
                mode="picker"
                center={coords}
                incidentCoords={coords}
                zoom={13}
                heightClass="h-72"
                onPickLocation={(picked) => setCoords(picked)}
              />

              <div className="flex items-center justify-between text-xs text-slate-400 font-mono tabular-nums">
                <span>Approx. Lat: {coords.lat}</span>
                <span>Approx. Lng: {coords.lng}</span>
              </div>

              <label className="flex items-start gap-2.5 rounded-lg border border-slate-800 bg-[#07111F] p-3 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={locationSharedSimulated}
                  onChange={(e) => setLocationSharedSimulated(e.target.checked)}
                  className="mt-0.5 rounded border-slate-600 bg-[#0C1929] text-[#318BFF]"
                />
                <span>
                  Enable simulated approximate zone sharing (fuzzes coordinates to ~350m sector radius rather than exposing exact residence).
                </span>
              </label>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-2 font-semibold text-white">
                <Info className="h-4 w-4 text-[#318BFF]" />
                <span>Location Permission &amp; Identity Protection</span>
              </div>
              <p className="leading-relaxed text-slate-400">
                In a production civic architecture, citizen device coordinates and contact numbers are encrypted, permission-gated, and never displayed publicly or shared with unauthorized views. This prototype simulates zone-level fuzzing and contact masking automatically.
              </p>
            </div>
          </div>
        </form>
      </div>
    </DashboardShell>
  );
}
