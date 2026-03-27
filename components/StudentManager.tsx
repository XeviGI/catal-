
import React, { useState } from 'react';
import { Student } from '../types';

interface Props {
  students: Student[];
  onUpdate: (students: Student[]) => void;
}

export const StudentManager: React.FC<Props> = ({ students, onUpdate }) => {
  const [newName, setNewName] = useState('');

  const addStudent = () => {
    if (!newName.trim()) return;
    const newStudent: Student = {
      id: crypto.randomUUID(),
      name: newName.trim(),
    };
    onUpdate([...students, newStudent]);
    setNewName('');
  };

  const removeStudent = (id: string) => {
    onUpdate(students.filter(s => s.id !== id));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-xl font-bold mb-4 text-slate-800">Gestió de l'Alumnat</h2>
      
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Nom de l'alumne/a..."
          className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          onKeyDown={(e) => e.key === 'Enter' && addStudent()}
        />
        <button
          onClick={addStudent}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Afegir
        </button>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
        {students.length === 0 && (
          <p className="text-slate-500 italic text-center py-4">Encara no hi ha alumnes.</p>
        )}
        {students.map((student) => (
          <div key={student.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg group border border-transparent hover:border-slate-200">
            <span className="font-medium text-slate-700">{student.name}</span>
            <button
              onClick={() => removeStudent(student.id)}
              className="text-slate-400 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
