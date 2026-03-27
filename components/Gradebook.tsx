

import React, { useState, useMemo } from 'react';
import { Student, Activity, Grade, AppSettings } from '../types';

interface Props {
  students: Student[];
  activities: Activity[];
  grades: Grade[];
  settings: AppSettings;
  onUpdateGrade: (grade: Grade) => void;
  onDeleteActivity: (id: string) => void;
}

export const Gradebook: React.FC<Props> = ({ students, activities, grades, settings, onUpdateGrade, onDeleteActivity }) => {
  const [selectedCell, setSelectedCell] = useState<{ studentId: string; activityId: string } | null>(null);

  // Agrupar activitats per unitat
  const groupedActivities = useMemo(() => {
    const groups: Record<string, Activity[]> = {};
    activities.forEach(act => {
      if (!groups[act.unit]) groups[act.unit] = [];
      groups[act.unit].push(act);
    });
    return groups;
  }, [activities]);

  // Pre-calculate flattened activities list to resolve type inference issues in JSX
  const flattenedActivities = useMemo(() => {
    return (Object.values(groupedActivities).flat() as Activity[]);
  }, [groupedActivities]);

  const calculateStudentFinal = (studentId: string) => {
    const getAverageForType = (type: 'examen' | 'aula' | 'esforç') => {
      const typeActivities = activities.filter(a => a.type === type);
      if (typeActivities.length === 0) return 10;
      
      let totalWeight = 0;
      let weightedSum = 0;
      
      // Determinar si fem aritmètica o ponderada
      const allWeightsAreNull = typeActivities.every(a => a.weight === null || a.weight === 0);
      
      typeActivities.forEach(act => {
        const grade = grades.find(g => g.studentId === studentId && g.activityId === act.id);
        const gradeValue = grade ? grade.value : 0;
        
        const effectiveWeight = allWeightsAreNull ? 1 : (act.weight || 0);
        
        weightedSum += gradeValue * effectiveWeight;
        totalWeight += effectiveWeight;
      });
      
      return totalWeight > 0 ? weightedSum / totalWeight : 0;
    };

    const avgEx = getAverageForType('examen');
    const avgAu = getAverageForType('aula');
    const avgEs = getAverageForType('esforç');

    const weights = settings.globalWeights;
    const final = (avgEx * (weights.examen / 100)) + (avgAu * (weights.aula / 100)) + (avgEs * (weights.esforç / 100));
    return final.toFixed(2);
  };

  const getValue = (studentId: string, activityId: string) => {
    return grades.find(g => g.studentId === studentId && g.activityId === activityId)?.value ?? '';
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse table-fixed min-w-[1000px]">
          <thead>
            {/* Header de Unitats/SA */}
            <tr className="bg-slate-800 text-white">
              <th className="sticky left-0 z-30 bg-slate-800 w-64 p-4 border-r border-slate-700"></th>
              <th className="w-24 border-r border-slate-700"></th>
              {(Object.entries(groupedActivities) as [string, Activity[]][]).map(([unit, acts]) => (
                <th key={unit} colSpan={acts.length} className="p-2 text-center text-[10px] uppercase font-bold tracking-widest border-r border-slate-700 bg-slate-700/50">
                  {unit}
                </th>
              ))}
            </tr>
            {/* Header d'Activitats */}
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="sticky left-0 z-20 bg-slate-50 w-64 p-4 text-left font-bold text-slate-600 border-r">Alumne/a</th>
              <th className="w-24 p-4 text-center font-bold text-blue-600 bg-blue-50 border-r text-xs">NOTA FINAL</th>
              {flattenedActivities.map(act => (
                <th key={act.id} className="w-40 p-2 text-center border-r group relative align-top">
                  <div className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded inline-block mb-1 ${
                    act.type === 'examen' ? 'bg-red-100 text-red-700' :
                    act.type === 'aula' ? 'bg-emerald-100 text-emerald-700' : 'bg-purple-100 text-purple-700'
                  }`}>
                    {act.type} {act.categoryTag ? `· ${act.categoryTag}` : ''}
                  </div>
                  <div className="text-[11px] font-bold leading-tight break-words px-1" title={act.name}>{act.name}</div>
                  <div className="text-[9px] text-slate-400 mt-1">
                    {act.weight ? `Ponderació: ${act.weight}` : 'Mitja Aritm.'}
                  </div>
                  
                  <button 
                    onClick={() => onDeleteActivity(act.id)}
                    className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity text-red-300 hover:text-red-600 p-1"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id} className="hover:bg-slate-50 border-b last:border-0 group transition-colors">
                <td className="sticky left-0 z-10 bg-white group-hover:bg-slate-50 p-4 border-r font-medium text-slate-700 truncate">{student.name}</td>
                <td className="text-center font-bold text-blue-700 bg-blue-50/30 border-r">
                  {calculateStudentFinal(student.id)}
                </td>
                {flattenedActivities.map(act => {
                  const val = getValue(student.id, act.id);
                  const isSelected = selectedCell?.studentId === student.id && selectedCell?.activityId === act.id;
                  return (
                    <td key={act.id} className={`p-0 border-r text-center transition-all ${isSelected ? 'ring-2 ring-inset ring-blue-500 z-10 bg-blue-50/50' : ''}`}>
                      <input 
                        type="number"
                        step="0.1"
                        min="0"
                        max="10"
                        className="w-full h-12 text-center bg-transparent focus:outline-none font-semibold text-slate-800"
                        value={val}
                        placeholder="-"
                        onFocus={() => setSelectedCell({ studentId: student.id, activityId: act.id })}
                        onChange={e => onUpdateGrade({ 
                          studentId: student.id, 
                          activityId: act.id, 
                          value: e.target.value === '' ? 0 : parseFloat(e.target.value) 
                        })}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};