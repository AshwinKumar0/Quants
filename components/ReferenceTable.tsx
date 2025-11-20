import React, { useState, useMemo } from 'react';
import { FRACTION_DATA } from '../constants';

const ReferenceTable: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filterFamily, setFilterFamily] = useState('All');

  const families = useMemo(() => {
    const allFamilies = FRACTION_DATA.map(d => d.family || 'Other');
    return ['All', ...Array.from(new Set(allFamilies))].sort();
  }, []);

  const filteredData = useMemo(() => {
    return FRACTION_DATA.filter(item => {
      const matchesSearch = item.fraction.includes(search) || 
                            item.percentage.includes(search) || 
                            item.decimal.includes(search);
      const matchesFamily = filterFamily === 'All' || item.family === filterFamily;
      return matchesSearch && matchesFamily;
    });
  }, [search, filterFamily]);

  return (
    <div className="flex flex-col h-full max-w-7xl mx-auto w-full p-4 space-y-4">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Fraction Mastery Table</h2>
        <p className="text-slate-600 mb-6">
          Memorize these values. In Bank exams, 37.5% should immediately trigger "3/8" in your mind.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <input 
            type="text" 
            placeholder="Search (e.g. '3/8' or '37.5')" 
            className="flex-1 p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select 
            className="p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
            value={filterFamily}
            onChange={(e) => setFilterFamily(e.target.value)}
          >
            {families.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-white rounded-xl shadow-sm border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50 sticky top-0">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Fraction</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Percentage</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Decimal</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Family</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Note</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {filteredData.map((item, idx) => (
              <tr key={idx} className="hover:bg-indigo-50 transition-colors duration-150">
                <td className="px-6 py-4 whitespace-nowrap font-bold text-indigo-600 text-lg">{item.fraction}</td>
                <td className="px-6 py-4 whitespace-nowrap font-bold text-slate-800">{item.percentage}</td>
                <td className="px-6 py-4 whitespace-nowrap text-slate-600 font-mono text-sm">{item.decimal}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-800">
                    {item.family}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-normal text-sm text-slate-500 italic">
                  {item.note || '-'}
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
               <tr>
                 <td colSpan={5} className="px-6 py-12 text-center text-slate-500">No fractions found matching your criteria.</td>
               </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReferenceTable;
