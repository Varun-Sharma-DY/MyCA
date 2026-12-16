import React from 'react';
import { 
  AccountingIntegrationMeta, 
  AccountingConnection,
  IntegrationStatus 
} from '../../types/integrations';
import { AccountingPlatformLogo } from './AccountingPlatformLogo';
import { 
  CheckCircle2, 
  Clock, 
  RefreshCw, 
  AlertTriangle, 
  XCircle, 
  ExternalLink,
  Layers,
  Settings,
  ShieldCheck,
  HardDrive,
  Cloud,
  ChevronRight
} from 'lucide-react';

interface AccountingPlatformCardProps {
  platform: AccountingIntegrationMeta;
  connection?: AccountingConnection;
  onConnect: (platform: AccountingIntegrationMeta) => void;
  onManage: (connection: AccountingConnection) => void;
  onSyncNow: (connection: AccountingConnection) => void;
  isSyncing?: boolean;
}

export const AccountingPlatformCard: React.FC<AccountingPlatformCardProps> = ({
  platform,
  connection,
  onConnect,
  onManage,
  onSyncNow,
  isSyncing = false
}) => {
  const isConnected = connection && connection.status === 'CONNECTED';
  const isDisconnected = connection && connection.status === 'DISCONNECTED';
  const isSyncFailed = connection && connection.status === 'SYNC_FAILED';
  const isComingSoon = platform.availability === 'COMING_SOON';

  // Format Status Badge
  const renderStatusBadge = () => {
    if (isSyncing || (connection && connection.status === 'SYNCING')) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
          <RefreshCw size={10} className="animate-spin" />
          <span>Syncing...</span>
        </span>
      );
    }

    if (isConnected) {
      return (
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 size={11} />
            <span>Connected</span>
          </span>
          {connection.isDemoConnection && (
            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-50 text-amber-800 border border-amber-200" title="Demonstration mode connection">
              Demo
            </span>
          )}
        </div>
      );
    }

    if (isDisconnected) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-600 border border-slate-200">
          <XCircle size={11} />
          <span>Disconnected</span>
        </span>
      );
    }

    if (isSyncFailed) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-50 text-rose-700 border border-rose-200">
          <AlertTriangle size={11} />
          <span>Sync Failed</span>
        </span>
      );
    }

    if (isComingSoon) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-500 border border-slate-200">
          <Clock size={10} />
          <span>Coming Soon</span>
        </span>
      );
    }

    if (!platform.backendConnectorReady) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200">
          <span>Local Connector Setup</span>
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-50 text-slate-600 border border-slate-200">
        <span>Not Connected</span>
      </span>
    );
  };

  return (
    <div 
      className={`bg-white rounded-xl border transition-all flex flex-col justify-between ${
        isConnected 
          ? 'border-indigo-200 ring-1 ring-indigo-50 shadow-xs' 
          : 'border-slate-200 hover:border-slate-300 shadow-2xs'
      }`}
    >
      <div className="p-4 sm:p-5 space-y-4">
        {/* Top Header: Logo, Name, Category & Status */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <AccountingPlatformLogo provider={platform.id} size="md" />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-tight">
                  {platform.name}
                </h3>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded">
                  {platform.category === 'Cloud' ? (
                    <>
                      <Cloud size={10} className="text-sky-600" />
                      <span>Cloud</span>
                    </>
                  ) : (
                    <>
                      <HardDrive size={10} className="text-amber-600" />
                      <span>Desktop / Local</span>
                    </>
                  )}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                {platform.tagline}
              </p>
            </div>
          </div>
          <div className="shrink-0">
            {renderStatusBadge()}
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-slate-600 leading-relaxed">
          {platform.description}
        </p>

        {/* Supported Sync Capabilities */}
        <div className="space-y-1.5 pt-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
            Supported Capabilities
          </span>
          <div className="flex flex-wrap gap-1">
            {platform.capabilities.slice(0, 4).map((cap, idx) => (
              <span 
                key={idx}
                className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 border border-slate-100"
              >
                {cap}
              </span>
            ))}
            {platform.capabilities.length > 4 && (
              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-slate-50 text-slate-400 border border-slate-100">
                +{platform.capabilities.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* If Connected: Display Connected Org & Last Synced Timestamp */}
        {isConnected && connection && (
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 text-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[11px]">Connected Organization:</span>
              <span className="font-semibold text-slate-800 truncate max-w-[160px]">
                {connection.organizationName || 'Sharma Engineering Pvt. Ltd.'}
              </span>
            </div>
            {connection.lastSyncAt && (
              <div className="flex items-center justify-between">
                <span className="text-slate-500 text-[11px]">Last Synced:</span>
                <span className="font-mono text-[11px] font-medium text-slate-700">
                  {connection.lastSyncAt}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[11px]">Sync Cadence:</span>
              <span className="font-medium text-slate-700 capitalize">
                {connection.syncFrequency.toLowerCase()}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Footer Action Buttons */}
      <div className="p-4 bg-slate-50/70 border-t border-slate-100 rounded-b-xl flex items-center justify-between gap-2">
        {isConnected && connection ? (
          <>
            <button
              type="button"
              onClick={() => onSyncNow(connection)}
              disabled={isSyncing}
              className="bg-indigo-50 hover:bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-200/80 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg disabled:opacity-50 text-xs font-bold transition-colors shadow-2xs cursor-pointer"
            >
              <RefreshCw size={12} className={isSyncing ? 'animate-spin' : ''} />
              <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
            </button>
            <button
              type="button"
              onClick={() => onManage(connection)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-white transition-colors cursor-pointer"
            >
              <Settings size={12} className="text-slate-500" />
              <span>Manage Connection</span>
            </button>
          </>
        ) : isDisconnected ? (
          <button
            type="button"
            onClick={() => onConnect(platform)}
            className="bg-indigo-50 hover:bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-200/80 w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors shadow-2xs cursor-pointer"
          >
            <RefreshCw size={12} />
            <span>Reconnect {platform.name}</span>
          </button>
        ) : isComingSoon ? (
          <div className="w-full flex items-center justify-between text-xs text-slate-400">
            <span className="text-[11px] font-medium">Connector in development</span>
            <a 
              href={platform.officialWebsite} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-700"
            >
              <span>Learn more</span>
              <ExternalLink size={10} />
            </a>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onConnect(platform)}
            className="bg-indigo-50 hover:bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-200/80 w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors shadow-2xs cursor-pointer"
          >
            <span>Connect {platform.name}</span>
            <ChevronRight size={13} />
          </button>
        )}
      </div>
    </div>
  );
};
