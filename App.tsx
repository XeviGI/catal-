
import React, { useState, useEffect, useMemo } from 'react';
import { Student, Activity, Grade, AppData, AppSettings, ActivityType, AssessmentRecord } from './types';
import { StudentManager } from './components/StudentManager';
import { Gradebook } from './components/Gradebook';
import { SyncSettings } from './components/SyncSettings';
import { ActivityForm } from './components/ActivityForm';
import { AssessmentGrid } from './components/AssessmentGrid';

const STORAGE_KEY = 'llengua_6è_v1';

const App: React.FC = () => {
  const [data, setData] = useState<AppData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      students: [],
      activities: [],
      grades: [],
      assessments: [],
      settings: {
        googleSheetUrl: '',
        lastSync: null,
        globalWeights: { examen: 60, aula: 30, esforç: 10 }
      }
    };
  });

  const [activeTab, setActiveTab] = useState<'gradebook' | 'competencies' | 'students' | 'sync'>('gradebook');
  const [showActivityForm, setShowActivityForm] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const existingUnits = useMemo(() => {
    return Array.from(new Set(data.activities.map(a => a.unit)));
  }, [data.activities]);

  const totalWeightSum = useMemo(() => {
    return data.settings.globalWeights.examen + data.settings.globalWeights.aula + data.settings.globalWeights.esforç;
  }, [data.settings.globalWeights]);

  const updateWeight = (type: ActivityType, val: string) => {
    const num = val === '' ? 0 : parseInt(val);
    setData(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        globalWeights: { ...prev.settings.globalWeights, [type]: num }
      }
    }));
  };

  const calculatedFinals = useMemo(() => {
    const results: Record<string, string> = {};
    data.students.forEach(s => {
      const getAverage = (type: ActivityType) => {
        const typeActivities = data.activities.filter(a => a.type === type);
        if (typeActivities.length === 0) return 10;
        
        let sum = 0, totalW = 0;
        const arithmetic = typeActivities.every(a => !a.weight);
        
        typeActivities.forEach(act => {
          const g = data.grades.find(gr => gr.studentId === s.id && gr.activityId === act.id);
          const val = g ? g.value : 0;
          const w = arithmetic ? 1 : (act.weight || 0);
          sum += val * w;
          totalW += w;
        });
        return totalW > 0 ? sum / totalW : 0;
      };

      const w = data.settings.globalWeights;
      const final = (getAverage('examen') * w.examen/100) + (getAverage('aula') * w.aula/100) + (getAverage('esforç') * w.esforç/100);
      results[s.id] = final.toFixed(2);
    });
    return results;
  }, [data]);

  const syncToSheets = async () => {
    if (!data.settings.googleSheetUrl) {
      alert("Primer configura la URL a 'Sincro'.");
      return;
    }
    try {
      await fetch(data.settings.googleSheetUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({
          activities: data.activities,
          students: data.students,
          grades: data.grades,
          assessments: data.assessments,
          calculatedFinals
        })
      });
      setData(prev => ({ ...prev, settings: { ...prev.settings, lastSync: new Date().toISOString() } }));
      alert("Sincronització enviada al Sheets correctament.");
    } catch (e) { alert("Error en enviar dades."); }
  };

  const importFromSheets = async () => {
    if (!data.settings.googleSheetUrl) {
      alert("Primer configura la URL a 'Sincro'.");
      return;
    }
    try {
      const response = await fetch(data.settings.googleSheetUrl);
      const result = await response.json();
      
      if (result.error) {
        alert(result.error);
        return;
      }

      if (result.students && result.students.length > 0) {
        setData(prev => {
          const currentNames = prev.students.map(s => s.name.toLowerCase());
          const newFromGS = result.students.filter((s: any) => !currentNames.includes(s.name.toLowerCase()));
          
          const formattedNew = newFromGS.map((s: any) => ({
            id: crypto.randomUUID(),
            name: s.name
          }));

          return {
            ...prev,
            students: [...prev.students, ...formattedNew]
          };
        });
        alert(`Importat! S'han afegit ${result.students.length} alumnes de la pestanya 'Alumnes'.`);
      } else {
        alert("No s'han trobat noms nous a la pestanya 'Alumnes'.");
      }
    } catch (e) { 
      console.error(e);
      alert("Error en llegir. Recorda actualitzar l'Apps Script al Sheets."); 
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white border-b px-6 py-4 flex flex-wrap items-center justify-between sticky top-0 z-40 shadow-sm gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-lg shadow-blue-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 leading-none">Llengua Catalana 6è</h1>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1">Gestor d'Avaluació Curricular</p>
          </div>
        </div>

        <nav className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 overflow-x-auto">
          {[
            { id: 'gradebook', label: 'Quadern', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
            { id: 'competencies', label: 'Competències', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
            { id: 'students', label: 'Alumnat', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
            { id: 'sync', label: 'Sincro', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-white text-blue-600 shadow-md ring-1 ring-slate-200/50' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={tab.icon} />
              </svg>
              {tab.label}
            </button>
          ))}
        </nav>

        <button 
          onClick={() => setShowActivityForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-black shadow-lg shadow-blue-100 flex items-center gap-2 transition-all active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
          Nova Activitat
        </button>
      </header>

      <main className="flex-1 p-6 max-w-[1600px] mx-auto w-full space-y-6">
        {activeTab === 'gradebook' && (
          <>
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-center gap-4">
                {[
                  { type: 'examen', label: 'Exàmens', color: 'text-red-600 border-red-200' },
                  { type: 'aula', label: 'Aula', color: 'text-emerald-600 border-emerald-200' },
                  { type: 'esforç', label: 'Esforç', color: 'text-purple-600 border-purple-200' }
                ].map(({type, label, color}) => (
                  <div key={type} className={`bg-white px-5 py-3 rounded-2xl border ${color} shadow-sm flex items-center gap-4`}>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-60">{label}</span>
                      <div className="flex items-center gap-2">
                         <input 
                          type="number"
                          value={data.settings.globalWeights[type as ActivityType]} 
                          onChange={e => updateWeight(type as ActivityType, e.target.value)}
                          className="w-16 text-2xl font-black text-slate-800 focus:outline-none focus:ring-0 bg-transparent"
                          min="0" max="100"
                        />
                        <span className="text-xl font-bold text-slate-400">%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center">
                <div className={`px-4 py-1.5 rounded-full text-xs font-black shadow-sm flex items-center gap-3 transition-all ${totalWeightSum === 100 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700 animate-pulse'}`}>
                  TOTAL PONDERACIÓ: {totalWeightSum}%
                </div>
              </div>
            </div>

            {data.students.length > 0 ? (
              <Gradebook 
                students={data.students}
                activities={data.activities}
                grades={data.grades}
                settings={data.settings}
                onUpdateGrade={g => setData(prev => ({
                  ...prev,
                  grades: [...prev.grades.filter(ex => !(ex.studentId === g.studentId && ex.activityId === g.activityId)), g]
                }))}
                onDeleteActivity={id => setData(prev => ({
                  ...prev,
                  activities: prev.activities.filter(a => a.id !== id),
                  grades: prev.grades.filter(g => g.activityId !== id)
                }))}
              />
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200 shadow-inner">
                <h3 className="text-lg font-bold text-slate-700 text-center">Gestor de Llengua Catalana</h3>
                <p className="text-slate-500 mb-4 text-sm">Porta els noms de la pestanya 'Alumnes' del teu Sheets.</p>
                <div className="flex justify-center gap-4">
                  <button onClick={() => setActiveTab('sync')} className="bg-blue-600 text-white px-8 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-100 transition-all active:scale-95">Importar des de 'Alumnes'</button>
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === 'competencies' && (
          <AssessmentGrid 
            cycle="CS"
            students={data.students}
            assessments={data.assessments}
            onUpdateAssessment={record => setData(prev => ({
              ...prev,
              assessments: [...prev.assessments.filter(a => !(a.studentId === record.studentId && a.criterionId === record.criterionId && a.trimester === record.trimester)), record]
            }))}
          />
        )}

        {activeTab === 'students' && (
          <div className="max-w-2xl mx-auto">
            <StudentManager 
              students={data.students}
              onUpdate={ss => setData(prev => ({ ...prev, students: ss }))}
            />
          </div>
        )}

        {activeTab === 'sync' && (
          <div className="max-w-3xl mx-auto">
            <SyncSettings 
              settings={data.settings} data={data as any} 
              onUpdateSettings={s => setData(prev => ({ ...prev, settings: s as any }))}
              onSyncNow={syncToSheets}
              onImportNow={importFromSheets}
            />
          </div>
        )}
      </main>

      {showActivityForm && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <ActivityForm 
            existingUnits={existingUnits}
            onAdd={a => { setData(prev => ({ ...prev, activities: [...prev.activities, a] })); setShowActivityForm(false); }}
            onCancel={() => setShowActivityForm(false)}
          />
        </div>
      )}
    </div>
  );
};

export default App;
