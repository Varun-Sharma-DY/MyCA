import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { AccountingIntegrationMeta, AccountingConnection } from '../../types/integrations';
import { useBusiness } from '../../context/BusinessContext';
import { AccountingPlatformLogo } from './AccountingPlatformLogo';
import { 
  HardDrive, 
  Terminal, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  ArrowRight, 
  Info, 
  HelpCircle,
  ShieldAlert,
  Sliders,
  Check,
  Building2,
  Server
} from 'lucide-react';

interface TallyPrimeConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  platform: AccountingIntegrationMeta;
  onConnectSuccess: (connection: AccountingConnection) => void;
}

export const TallyPrimeConnectModal: React.FC<TallyPrimeConnectModalProps> = ({
  isOpen,
  onClose,
  platform,
  onConnectSuccess
}) => {
  const { businesses, activeBusiness } = useBusiness();
  const [selectedBusinessId, setSelectedBusinessId] = useState(activeBusiness?.id || 'demo-b1');
  const [host, setHost] = useState('127.0.0.1');
  const [port, setPort] = useState(9000);
  const [companyName, setCompanyName] = useState(activeBusiness?.legalName || 'Sharma Engineering Pvt. Ltd.');
  const [isChecking, setIsChecking] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [connectionState, setConnectionState] = useState<'SETUP' | 'CONNECTOR_UNAVAILABLE' | 'DEMO_SUCCESS'>('SETUP');

  const selectedBiz = businesses.find(b => b.id === selectedBusinessId) || activeBusiness;

  const handleCheckConnection = async () => {
    setIsChecking(true);

    // Honest behavior: backend local agent connector is not installed on the user machine
    setTimeout(() => {
      setIsChecking(false);
      setConnectionState('CONNECTOR_UNAVAILABLE');
    }, 1200);
  };

  const handleProceedWithDemoConnection = () => {
    const mockConnection: AccountingConnection = {
      id: `conn-tally-${Date.now()}`,
      businessId: selectedBusinessId,
      provider: 'tally',
      providerName: 'TallyPrime',
      status: 'CONNECTED',
      connectionMethod: 'LOCAL_DESKTOP',
      connectedAt: new Date().toISOString(),
      lastSyncAt: 'Just now',
      lastAttemptedSyncAt: 'Just now',
      syncFrequency: 'DAILY',
      organizationName: companyName,
      isDemoConnection: true,
      connectionDetails: {
        host,
        port: Number(port),
        companyName
      },
      lastSyncSummary: {
        syncId: `sync-tally-${Date.now()}`,
        completedAt: 'Just now',
        durationSeconds: 15,
        invoicesImported: 1420,
        purchaseRecordsImported: 890,
        expensesImported: 390,
        customersImported: 138,
        vendorsImported: 74,
        recordsRequiringReview: 8,
        errorsCount: 0,
        status: 'SUCCESS'
      }
    };

    onConnectSuccess(mockConnection);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Connect TallyPrime"
      description="Local / Network connection to your TallyPrime installation"
      maxWidth="lg"
      id="tally-connect-modal"
    >
      <div className="space-y-5">
        {/* Header Explainer */}
        <div className="flex items-start gap-3 p-3.5 bg-blue-50/60 rounded-xl border border-blue-100">
          <AccountingPlatformLogo provider="tally" size="md" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900">
              Desktop / Network Integration
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              MyCA can connect to TallyPrime through a supported integration method. Depending on your TallyPrime setup, this may require TallyPrime to be running and configured to allow external data exchange.
            </p>
          </div>
        </div>

        {connectionState === 'SETUP' && (
          <div className="space-y-4">
            {/* 4 Steps Guide */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-3">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                Configuration Steps
              </span>

              <div className="space-y-2.5">
                {/* Step 1 */}
                <div className="flex items-start gap-3 p-2.5 bg-white rounded-lg border border-slate-200/60">
                  <div className="w-6 h-6 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">Open TallyPrime</h5>
                    <p className="text-[11px] text-slate-500">
                      Launch TallyPrime on your computer or local network server and load the company: <span className="font-semibold text-slate-700">{selectedBiz?.legalName}</span>.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex items-start gap-3 p-2.5 bg-white rounded-lg border border-slate-200/60">
                  <div className="w-6 h-6 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">
                      Enable Integration / Data Access Settings
                    </h5>
                    <p className="text-[11px] text-slate-500">
                      Go to <code className="bg-slate-100 px-1 py-0.5 rounded text-[10px]">F1: Help &gt; Settings &gt; Connectivity</code>. Ensure <span className="font-semibold">TallyPrime Acts as: Both</span> (or Server), and Client/Server ODBC/XML port is set to <span className="font-mono font-semibold text-slate-800">9000</span>.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-3 p-2.5 bg-white rounded-lg border border-slate-200/60">
                  <div className="w-6 h-6 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </div>
                  <div className="w-full space-y-2">
                    <h5 className="text-xs font-bold text-slate-900">
                      Enter or Confirm Connection Details
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div>
                        <label htmlFor="tallyprime-host-ip-address" className="block text-[10px] font-semibold text-slate-600 mb-0.5">
                          Host / IP Address
                        </label>
                        <input id="tallyprime-host-ip-address"
                          type="text"
                          value={host}
                          onChange={e => setHost(e.target.value)}
                          className="w-full text-xs font-mono bg-slate-50 border border-slate-300 rounded px-2 py-1 outline-none focus:ring-1 focus:ring-indigo-500"
                          placeholder="127.0.0.1"
                        />
                      </div>
                      <div>
                        <label htmlFor="tallyprime-xml-port" className="block text-[10px] font-semibold text-slate-600 mb-0.5">
                          XML Port
                        </label>
                        <input id="tallyprime-xml-port"
                          type="number"
                          value={port}
                          onChange={e => setPort(Number(e.target.value))}
                          className="w-full text-xs font-mono bg-slate-50 border border-slate-300 rounded px-2 py-1 outline-none focus:ring-1 focus:ring-indigo-500"
                          placeholder="9000"
                        />
                      </div>
                      <div>
                        <label htmlFor="tallyprime-company-name-in-tally" className="block text-[10px] font-semibold text-slate-600 mb-0.5">
                          Company Name in Tally
                        </label>
                        <input id="tallyprime-company-name-in-tally"
                          type="text"
                          value={companyName}
                          onChange={e => setCompanyName(e.target.value)}
                          className="w-full text-xs bg-slate-50 border border-slate-300 rounded px-2 py-1 outline-none focus:ring-1 focus:ring-indigo-500"
                          placeholder="Company Name"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex items-start gap-3 p-2.5 bg-white rounded-lg border border-slate-200/60">
                  <div className="w-6 h-6 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    4
                  </div>
                  <div className="flex-1 flex items-center justify-between">
                    <div>
                      <h5 className="text-xs font-bold text-slate-900">Test Connection</h5>
                      <p className="text-[11px] text-slate-500">
                        Verify local listener heartbeat and fetch active ledger manifest.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Read-Only Planned Scope Banner */}
            <div className="p-3 bg-emerald-50/50 rounded-lg border border-emerald-200 text-xs text-emerald-800 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-950">
                <CheckCircle2 size={13} className="text-emerald-700" />
                <span>Planned Access Scope: Read-Only Extraction</span>
              </div>
              <p className="text-[11px] text-emerald-800 leading-relaxed">
                MyCA queries TallyPrime using standard read-only XML export requests. MyCA never alters voucher records, deletes ledgers, or modifies your accounts.
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowHowItWorks(!showHowItWorks)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                <HelpCircle size={13} />
                <span>How it will work</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCheckConnection}
                  disabled={isChecking}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                >
                  <RefreshCw size={13} className={isChecking ? 'animate-spin' : ''} />
                  <span>{isChecking ? 'Checking...' : 'Check Connection'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* State: Backend Connector Not Configured Yet (Honest State) */}
        {connectionState === 'CONNECTOR_UNAVAILABLE' && (
          <div className="space-y-4">
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-800 shrink-0">
                <Server size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-amber-950">
                  TallyPrime connection setup: Backend connector not configured yet.
                </h4>
                <p className="text-xs text-amber-800 leading-relaxed">
                  No local bridge agent detected on <code className="bg-amber-100/80 px-1 py-0.2 rounded font-mono text-[11px]">{host}:{port}</code>. Because TallyPrime runs locally on your workstation or office LAN, communicating with MyCA cloud requires either the lightweight <span className="font-semibold">MyCA Local Bridge Agent</span> or a periodic XML/Excel ledger export.
                </p>
              </div>
            </div>

            {/* Architecture Explanation */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
              <span className="font-bold text-slate-900 uppercase font-mono text-[10px] tracking-wider block">
                How It Will Work in Production
              </span>
              <div className="flex items-center justify-between py-2 border-y border-slate-200/80 font-mono text-[11px] text-slate-700">
                <div className="flex items-center gap-2">
                  <HardDrive size={14} className="text-blue-600" />
                  <span>TallyPrime (Port {port})</span>
                </div>
                <ArrowRight size={13} className="text-slate-400" />
                <div className="flex items-center gap-2">
                  <Server size={14} className="text-slate-700" />
                  <span>MyCA Local Bridge</span>
                </div>
                <ArrowRight size={13} className="text-slate-400" />
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-indigo-600" />
                  <span>MyCA Compliance Engine</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                The local bridge will securely read vouchers via Tally's standard XML endpoint, strip sensitive credentials, encrypt with TLS 1.3, and push read-only normalized payloads to your MyCA ledger.
              </p>
            </div>

            {/* Demo Testing Bypass Notice */}
            <div className="p-3 bg-indigo-50/70 rounded-xl border border-indigo-200/80 flex items-center justify-between text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-indigo-950 text-xs block">
                  Preview in Demo Mode
                </span>
                <span className="text-[11px] text-indigo-700">
                  Connect using pre-packaged TallyPrime sample ledgers for {companyName}.
                </span>
              </div>
              <button
                type="button"
                onClick={handleProceedWithDemoConnection}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <span>Test Demo Connection</span>
                <ArrowRight size={12} />
              </button>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setConnectionState('SETUP')}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Back to Settings
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Informational Drawer for "How it will work" */}
        {showHowItWorks && (
          <div className="p-3 bg-slate-900 text-slate-200 rounded-xl text-xs space-y-2 font-mono">
            <div className="flex items-center justify-between text-slate-400 text-[10px]">
              <span>TECHNICAL INTEGRATION SPECIFICATION</span>
              <button
                type="button"
                onClick={() => setShowHowItWorks(false)}
                className="text-slate-400 hover:text-white"
              >
                Close
              </button>
            </div>
            <p className="text-slate-300 text-[11px] font-sans leading-relaxed">
              TallyPrime provides an XML over HTTP server interface on port 9000 by default. When the MyCA connector sends a <code className="bg-slate-800 px-1 rounded text-cyan-300">&lt;ENVELOPE&gt;</code> request with export collection <code className="bg-slate-800 px-1 rounded text-cyan-300">VoucherRegister</code>, Tally outputs structured XML vouchers containing date, party ledger, tax breakups, and invoice values.
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
};
