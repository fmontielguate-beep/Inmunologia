
import React, { useState } from 'react';
import { ScoreRecord } from '../types';

interface LoginScreenProps {
  onStart: (user: { fullName: string; licenseNumber: string }) => void;
  onAdminLogin: () => void;
  onTestMode: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onStart, onAdminLogin, onTestMode }) => {
  const [fullName, setFullName] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [error, setError] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [showTestPassword, setShowTestPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !licenseNumber.trim()) {
      setError('Nombre completo y número de colegiado son requeridos.');
      return;
    }

    const existingScores: ScoreRecord[] = JSON.parse(localStorage.getItem('quizScores') || '[]');
    const hasTakenQuiz = existingScores.some(record => record.licenseNumber === licenseNumber.trim());

    if (hasTakenQuiz) {
      setError('Este número de colegiado ya ha completado el examen.');
      return;
    }

    setError('');
    onStart({ fullName: fullName.trim(), licenseNumber: licenseNumber.trim() });
  };

  const handlePasswordSubmit = (mode: 'admin' | 'test') => {
    const correctPassword = mode === 'admin' ? 'Miquel2021' : 'Helena2016';
    if (password === correctPassword) {
      setPasswordError('');
      setPassword('');
      if (mode === 'admin') {
        setShowAdminPassword(false);
        onAdminLogin();
      } else {
        setShowTestPassword(false);
        onTestMode();
      }
    } else {
      setPasswordError('Contraseña incorrecta.');
    }
  };

  const renderPasswordModal = (mode: 'admin' | 'test') => {
    const title = mode === 'admin' ? 'Acceso de Administrador' : 'Modo de Prueba';
    const closeAction = () => {
      mode === 'admin' ? setShowAdminPassword(false) : setShowTestPassword(false);
      setPassword('');
      setPasswordError('');
    }

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-sm">
          <h2 className="text-2xl font-bold text-blue-800 mb-4">{title}</h2>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingrese la contraseña"
            className="w-full px-4 py-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          {passwordError && <p className="text-red-500 text-sm mt-2">{passwordError}</p>}
          <div className="flex justify-end gap-4 mt-6">
            <button onClick={closeAction} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400">Cancelar</button>
            <button onClick={() => handlePasswordSubmit(mode)} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Acceder</button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl max-w-2xl mx-auto border-4 border-blue-200">
      <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-2 text-center">Examen de Inmunología y Alergia</h1>
      <p className="text-center text-blue-600 mb-8">Bienvenido. Por favor, identifíquese para comenzar.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="fullName" className="block text-lg font-semibold text-blue-700 mb-2">Nombre y Apellido</label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            placeholder="Ej: Dra. Ana Pérez"
          />
        </div>
        <div>
          <label htmlFor="licenseNumber" className="block text-lg font-semibold text-blue-700 mb-2">Número de Colegiado</label>
          <input
            id="licenseNumber"
            type="text"
            value={licenseNumber}
            onChange={(e) => setLicenseNumber(e.target.value)}
            className="w-full px-4 py-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            placeholder="Ej: 12345"
          />
        </div>
        {error && <p className="text-red-500 text-center font-semibold">{error}</p>}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-4 text-xl font-bold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-transform transform hover:scale-105"
        >
          Iniciar Cuestionario
        </button>
      </form>

      <div className="mt-8 pt-6 border-t-2 border-blue-200 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <button onClick={() => setShowTestPassword(true)} className="text-blue-600 font-semibold hover:text-blue-800 hover:underline">
          Acceder al curso de prueba
        </button>
        <button onClick={() => setShowAdminPassword(true)} className="text-blue-600 font-semibold hover:text-blue-800 hover:underline">
          Acceso de Administrador
        </button>
      </div>

      {showAdminPassword && renderPasswordModal('admin')}
      {showTestPassword && renderPasswordModal('test')}
    </div>
  );
};

export default LoginScreen;
