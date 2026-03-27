
import React, { useState } from 'react';
import { Cycle, Student, AssessmentRecord, Competency, Criterion } from '../types';
import { COMPETENCIES_DATA, AREAS, TRIMESTERS } from '../constants';

interface Props {
  cycle: Cycle;
  students: Student[];
  assessments: AssessmentRecord[];
  onUpdateAssessment: (record: AssessmentRecord) => void;
}

export const AssessmentGrid: React.FC<Props> = ({ cycle, students, assessments, onUpdateAssessment }) => {
  const competencies = COMPETENCIES_DATA[cycle];
  const [selectedCell, setSelectedCell] = useState<{ studentId: string; criterionId: string } | null>(null);
  const [activeTrimester, setActiveTrimester] = useState<1 | 2 | 3>(1);
  const [activeArea, setActiveArea] = useState('Llengua Catalana');

  const allCriteria = competencies.flatMap(comp => comp.criteria.map(crit => ({ ...crit, compColor: comp.color, compId: comp.id })));

  const getGrade = (studentId: string, criterionId: string) => {
    return assessments.find(a => a.studentId === studentId && a.criterionId === criterionId && a.trimester === activeTrimester)?.grade || 0;
  };

  const updateGrade = (studentId: string, criterionId: string, grade: number) => {
    onUpdateAssessment({
      studentId,
      criterionId,
      cycle,
      grade,
      trimester: activeTrimester,
      area: activeArea,
      teacher: '',
      note: ''
    });
  };

  const selectedCriterion = allCriteria.find(c => c.id === selectedCell?.criterionId);
  const selectedStudent = students.find(s => s.id === selectedCell?.studentId);

  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Trimestre:</span>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            {TRIMESTERS.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTrimester(t.id as 1|2|3)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${activeTrimester === t.id ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {t.id}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Àrea:</span>
          <select
            value={activeArea}
            onChange={(e) => setActiveArea(e.target.value)}
            className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-50">
                  <th className="sticky left-0 z-10 bg-slate-50 p-4 border-b border-r border-slate-200 text-left min-w-[150px] font-bold text-slate-600">Alumne/a</th>
                  {allCriteria.map(crit => (
                    <th key={crit.id} className={`p-2 border-b border-slate-200 text-xs text-center min-w-[60px] cursor-help transition-colors ${crit.compColor}`} title={crit.description}>
                      <div className="font-bold opacity-70">{crit.compId}</div>
                      <div className="font-extrabold text-sm">{crit.id}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id} className="hover:bg-blue-50 transition-colors group">
                    <td className="sticky left-0 z-10 bg-white group-hover:bg-blue-50 p-4 border-b border-r border-slate-200 font-medium text-slate-700 whitespace-nowrap">
                      {student.name}
                    </td>
                    {allCriteria.map(crit => {
                      const grade = getGrade(student.id, crit.id);
                      return (
                        <td 
                          key={crit.id} 
                          className={`p-0 border-b border-slate-100 text-center transition-all cursor-pointer ${selectedCell?.studentId === student.id && selectedCell?.criterionId === crit.id ? 'ring-2 ring-inset ring-blue-500 z-20' : ''}`}
                          onClick={() => setSelectedCell({ studentId: student.id, criterionId: crit.id })}
                        >
                          <div className={`w-full h-12 flex items-center justify-center font-bold ${grade === 0 ? 'text-slate-300' : 'text-slate-800'}`}>
                            {grade || '-'}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-4">
          {selectedCell && selectedCriterion && selectedStudent ? (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-4">
              <div className="mb-6">
                <div className={`inline-block px-2 py-1 rounded text-[10px] font-bold uppercase mb-2 ${selectedCriterion.compColor}`}>
                  {selectedCriterion.compId} • Criteri {selectedCriterion.id}
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{selectedStudent.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{selectedCriterion.description}</p>
              </div>

              <div>
                <span className="text-sm font-bold text-slate-700 block mb-3">Nivell d'assoliment:</span>
                <div className="grid grid-cols-5 gap-2">
                  {[0, 1, 2, 3, 4].map(val => (
                    <button
                      key={val}
                      onClick={() => updateGrade(selectedStudent.id, selectedCriterion.id, val)}
                      className={`h-10 rounded-lg font-bold transition-all border-2 ${getGrade(selectedStudent.id, selectedCriterion.id) === val 
                        ? 'bg-blue-600 border-blue-600 text-white scale-105 shadow-md' 
                        : 'bg-white border-slate-200 text-slate-400 hover:border-blue-300 hover:text-blue-500'}`}
                    >
                      {val === 0 ? 'X' : val}
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-[10px] text-slate-400 text-center italic">0: No assolit, 1: En procés, 2: Assolit, 3: Notable, 4: Excel·lent</p>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center sticky top-4">
              <h3 className="font-bold text-slate-700 mb-2">Selecciona un alumne/a</h3>
              <p className="text-sm text-slate-500">Clica sobre la quadrícula per avaluar les competències matemàtiques.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
