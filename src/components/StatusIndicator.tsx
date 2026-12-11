import { AlertTriangle, CheckCircle2, Clock, Radio, ShieldCheck, Truck } from 'lucide-react';
import type { ComplaintStatus, RequestStatus, ServiceStatus } from '../types';

export function RequestStatusLabel({ status }: { status: RequestStatus }) {
  const styles: Record<RequestStatus, { color: string; Icon: typeof Clock }> = {
    'Request Submitted': { color: 'text-amber-400', Icon: Clock },
    'Request Received': { color: 'text-sky-400', Icon: Radio },
    'Under Review': { color: 'text-sky-300', Icon: ShieldCheck },
    'Response Unit Assigned': { color: 'text-[#318BFF]', Icon: Truck },
    'Response in Progress': { color: 'text-[#22D3EE]', Icon: Truck },
    'Arrival Confirmed': { color: 'text-emerald-400', Icon: CheckCircle2 },
    'Request Resolved': { color: 'text-emerald-400', Icon: CheckCircle2 },
  };
  const { color, Icon } = styles[status];

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${color}`}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function PriorityLabel({ priority }: { priority: 'Urgent' | 'High' | 'Standard' }) {
  if (priority === 'Urgent') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-red-400 whitespace-nowrap">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Urgent</span>
      </span>
    );
  }
  if (priority === 'High') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-400 whitespace-nowrap">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>High</span>
      </span>
    );
  }
  return <span className="text-xs font-medium text-slate-300 whitespace-nowrap">Standard</span>;
}

export function ComplaintStatusLabel({ status }: { status: ComplaintStatus }) {
  const colorMap: Record<ComplaintStatus, string> = {
    Submitted: 'text-amber-400',
    Received: 'text-sky-400',
    'Under Review': 'text-[#22D3EE]',
    'Response Provided': 'text-[#318BFF]',
    Closed: 'text-emerald-400',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${colorMap[status]}`}>
      <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function ServiceStatusLabel({ status }: { status: ServiceStatus }) {
  const colorMap: Record<ServiceStatus, string> = {
    Submitted: 'text-amber-400',
    Acknowledged: 'text-sky-400',
    'In Processing': 'text-[#22D3EE]',
    Completed: 'text-emerald-400',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${colorMap[status]}`}>
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function formatTimeAgo(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
