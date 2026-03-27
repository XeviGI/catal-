
import React, { useState } from 'react';
import { Activity, ActivityType } from '../types';
import { LLENGUA_CS_COMPETENCIES, CATEGORY_TAGS } from '../constants';

interface Props {
  onAdd: (activity: Activity) => void;
  onCancel: () => void;
  existingUnits: string[];
}

export const ActivityForm: React.FC<Props> = ({ onAdd, onCancel, existingUnits }) => {
  const [name, setName] = useState('');
  const [unit, setUnit] = useState('');
  const [type, setType] = useState<ActivityType>('aula');
  const [tag, setTag] = useState(CATEGORY_TAGS[0]);
  const [weight, setWeight] = useState<string>('');
  const [selectedCriteria, setSelectedCriteria] = useState<string[]>([]);

  const toggleCriterion = (id: string) => {
    setSelectedCriteria(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !unit) {
      alert("El nom i la Unitat/SA són obligatoris.");
      return;
    }
    
    onAdd({
      id: crypto.randomUUID(),
      name,
      unit,
      type,
      categoryTag: type === 'aula' ? tag : undefined,
      weight: weight === '' ? null : Number(weight),
      linkedCriteriaIds: selectedCriteria
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-800">Nova Activitat / Prova</h3>
        <button onClick={onCancel} className="text-slate-400 hover:text-slate-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l18 18" />
          </svg>
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-sm font-bold text-slate-700 mb-1">Tema / Situació d'Aprenentatge (SA)</label>
            <input 
              list="units-list"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={unit} onChange={e => setUnit(e.target.value)}
              placeholder="Ex: Unitat 1: Numeració i Operacions..."
            />
            <datalist id="units-list">
              {existingUnits.map(u => <option key={u} value={u} />)}
            </datalist>
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-bold text-slate-700 mb-1">Nom de l'activitat</label>
            <input 
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={name} onChange={e => setName(e.target.value)}
              placeholder="Ex: Resolució de problemes quotidians, Prova del sistema mètric..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Tipus</label>
            <select 
              className="w-full px-4 py-2 border rounded-lg"
              value={type} onChange={e => setType(e.target.value as ActivityType)}
            >
              <option value="examen">Examen (60%)</option>
              <option value="aula">Activitat d'Aula (30%)</option>
              <option value="esforç">Esforç / Actitud (10%)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Pes (0-100)</label>
            <input 
              type="number" className="w-full px-4 py-2 border rounded-lg"
              value={weight} onChange={e => setWeight(e.target.value)}
              placeholder="Buit = Mitja aritmètica"
              min="0" max="100"
            />
          </div>

          {type === 'aula' && (
            <div className="col-span-2">
              <label className="block text-sm font-bold text-slate-700 mb-1">Tipologia</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORY_TAGS.map(t => (
                  <button
                    key={t} type="button"
                    onClick={() => setTag(t)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${tag === t ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-blue-400'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 underline">Vinculació amb Competències (Llengua Catalana 6è)</label>
          <div className="space-y-4 max-h-72 overflow-y-auto p-4 bg-slate-50 rounded-lg border border-slate-200">
            {LLENGUA_CS_COMPETENCIES.map(ce => (
              <div key={ce.id} className="mb-4">
                <div className={`p-2 rounded font-bold text-sm mb-2 ${ce.color}`}>
                  {ce.id}: {ce.title}
                </div>
                <div className="grid grid-cols-1 gap-2 pl-2">
                  {ce.criteria.map(crit => (
                    <label key={`${ce.id}.${crit.id}`} className="flex items-start gap-3 text-xs p-2 hover:bg-white rounded border border-transparent hover:border-slate-200 cursor-pointer transition-colors">
                      <input 
                        type="checkbox" 
                        checked={selectedCriteria.includes(`${ce.id}.${crit.id}`)}
                        onChange={() => toggleCriterion(`${ce.id}.${crit.id}`)}
                        className="mt-1 w-4 h-4 rounded text-blue-600"
                      />
                      <span className="text-slate-700">
                        <span className="font-bold text-blue-800">{crit.id}</span> {crit.description}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t">
          <button type="button" onClick={onCancel} className="px-4 py-2 text-slate-500 font-bold hover:text-slate-700">Cancel·lar</button>
          <button type="submit" className="px-8 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg active:scale-95 transition-all">Crear Activitat</button>
        </div>
      </form>
    </div>
  );
};
