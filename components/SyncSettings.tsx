
import React, { useState } from 'react';
import { AppSettings, AppData } from '../types';
import { GAS_SCRIPT_TEMPLATE } from '../constants';

interface Props {
  settings: AppSettings;
  data: AppData;
  onUpdateSettings: (settings: AppSettings) => void;
  onSyncNow: () => Promise<void>;
  onImportNow: () => Promise<void>;
}

export const SyncSettings: React.FC<Props> = ({ settings, data, onUpdateSettings, onSyncNow, onImportNow }) => {
  const [urlInput, setUrlInput] = useState(settings.googleSheetUrl);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [showScript, setShowScript] = useState(false);

  const handleSave = () => {
    onUpdateSettings({ ...settings, googleSheetUrl: urlInput });
    alert("URL desada.");
  };

  const handleSync = async () => {
    setIsSyncing(true);
    try { await onSyncNow(); } finally { setIsSyncing(false); }
  };

  const handleImport = async () => {
    setIsImporting(true);
    try { await onImportNow(); } finally { setIsImporting(false); }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-xl font-bold mb-4 text-slate-800 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
          Sincronització Bidireccional
        </h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">URL de l'Apps Script:</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://script.google.com/macros/s/.../exec"
                className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
              />
              <button onClick={handleSave} className="bg-slate-800 text-white px-4 py-2 rounded-lg font-medium hover:bg-slate-900 transition-colors">Desar</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            {/* Botó Importar */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-700 mb-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg>
                Llegir del Sheets
              </h3>
              <p className="text-xs text-slate-500 mb-4">Porta els noms de la Columna A del Sheets cap a l'App.</p>
              <button
                onClick={handleImport}
                disabled={!settings.googleSheetUrl || isImporting}
                className="w-full bg-white border-2 border-slate-800 text-slate-800 px-4 py-2 rounded-xl font-bold hover:bg-slate-800 hover:text-white transition-all disabled:opacity-50"
              >
                {isImporting ? "Llegint..." : "Importar Alumnat"}
              </button>
            </div>

            {/* Botó Sincronitzar (Enviar) */}
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <h3 className="font-bold text-blue-700 mb-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                Enviar al Sheets
              </h3>
              <p className="text-xs text-blue-600 mb-4">Exporta totes les teves notes i competències al full de càlcul.</p>
              <button
                onClick={handleSync}
                disabled={!settings.googleSheetUrl || isSyncing}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-blue-700 shadow-md active:scale-95 disabled:opacity-50"
              >
                {isSyncing ? "Enviant..." : "Exportar dades"}
              </button>
            </div>
          </div>

          <div className="text-center">
            <p className="text-[10px] text-slate-400">Darrera operació: {settings.lastSync ? new Date(settings.lastSync).toLocaleString() : 'Mai'}</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl shadow-lg overflow-hidden">
        <button onClick={() => setShowScript(!showScript)} className="w-full flex items-center justify-between p-4 text-white hover:bg-slate-700 transition-colors">
          <div className="flex items-center gap-2 font-bold"><svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg> Codi de l'Apps Script (v3 Bidireccional)</div>
          <svg className={`h-5 w-5 transition-transform ${showScript ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        </button>
        {showScript && (
          <div className="p-4 bg-slate-900 overflow-x-auto text-[10px]">
            <pre className="text-emerald-400 font-mono whitespace-pre-wrap">{GAS_SCRIPT_TEMPLATE}</pre>
            <button onClick={() => { navigator.clipboard.writeText(GAS_SCRIPT_TEMPLATE); alert("Codi copiat!"); }} className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded font-bold">Copiar Codi</button>
          </div>
        )}
      </div>
    </div>
  );
};
