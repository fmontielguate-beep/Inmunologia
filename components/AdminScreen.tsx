
import React, { useState, useEffect } from 'react';
import { ScoreRecord } from '../types';

interface AdminScreenProps {
  onBack: () => void;
}

const AdminScreen: React.FC<AdminScreenProps> = ({ onBack }) => {
  const [scores, setScores] = useState<ScoreRecord[]>([]);

  useEffect(() => {
    const storedScores = JSON.parse(localStorage.getItem('quizScores') || '[]');
    // Sort scores from highest to lowest
    storedScores.sort((a: ScoreRecord, b: ScoreRecord) => b.score - a.score);
    setScores(storedScores);
  }, []);

  return (
    <div className="bg-white p-6 md:p-10 rounded-2xl shadow-2xl w-full max-w-4xl mx-auto border-4 border-blue-200">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-extrabold text-blue-800">Panel de Administrador</h1>
        <button
          onClick={onBack}
          className="bg-blue-600 text-white py-2 px-6 font-bold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition"
        >
          Volver
        </button>
      </div>
      
      <p className="text-blue-700 mb-6">Listado de notas obtenidas por los participantes.</p>
      
      <div className="overflow-x-auto">
        <div className="min-w-full bg-white rounded-lg shadow-md">
          <table className="min-w-full table-auto">
            <thead className="bg-blue-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-bold text-blue-800 uppercase tracking-wider">Nombre y Apellido</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-blue-800 uppercase tracking-wider">No. Colegiado</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-blue-800 uppercase tracking-wider">Fecha</th>
                <th className="px-6 py-3 text-center text-sm font-bold text-blue-800 uppercase tracking-wider">Nota (/100)</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-blue-100">
              {scores.length > 0 ? (
                scores.map((record, index) => (
                  <tr key={index} className="hover:bg-blue-50 transition">
                    <td className="px-6 py-4 whitespace-nowrap text-gray-800">{record.fullName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.licenseNumber}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className={`px-3 py-1 text-base font-bold rounded-full
                        ${record.score >= 80 ? 'bg-green-100 text-green-800' : record.score >= 60 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}
                      `}>
                        {record.score}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-10 text-gray-500">No hay resultados registrados.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminScreen;
