import React, { useRef } from 'react';
import { User } from '../types';

interface ScoreScreenProps {
  user: User | null;
  score: number;
  onRestart: () => void;
  isTestMode: boolean;
}

const ScoreScreen: React.FC<ScoreScreenProps> = ({ user, score, onRestart, isTestMode }) => {
  const certificateRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    if (certificateRef.current === null) {
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).htmlToImage.toPng(certificateRef.current)
      .then((dataUrl: string) => {
        const link = document.createElement('a');
        link.download = `Certificado-${user?.fullName.replace(' ', '_') || 'resultado'}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err: Error) => {
        console.error('oops, something went wrong!', err);
      });
  };

  const scoreColor = score >= 80 ? 'text-green-500' : score >= 60 ? 'text-yellow-500' : 'text-red-500';

  return (
    <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl max-w-3xl mx-auto border-4 border-blue-200 text-center">
      <h1 className="text-3xl md:text-4xl font-extrabold text-blue-800 mb-4">Examen Finalizado</h1>
      <p className="text-xl text-blue-600 mb-8">
        {isTestMode ? 'Este fue un examen de prueba.' : `Gracias por participar, ${user?.fullName || 'participante'}.`}
      </p>

      <div className="my-10">
        <p className="text-2xl text-gray-700">Tu Puntuación Final es:</p>
        <p className={`text-8xl font-bold my-4 ${scoreColor}`}>{score}<span className="text-4xl text-gray-500">/100</span></p>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-10">
        <button
          onClick={handleDownload}
          className="w-full md:w-auto bg-blue-600 text-white py-3 px-8 text-lg font-bold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-transform transform hover:scale-105"
        >
          Generar Imagen de la Nota
        </button>
        {isTestMode && (
          <button
            onClick={onRestart}
            className="w-full md:w-auto bg-gray-200 text-gray-800 py-3 px-8 text-lg font-bold rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-4 focus:ring-gray-300 transition"
          >
            Volver a Intentar
          </button>
        )}
      </div>

      {/* Hidden element for certificate generation */}
      <div className="absolute -left-[9999px] top-auto">
        <div ref={certificateRef} className="p-10 bg-gradient-to-br from-blue-700 to-blue-900 text-white w-[800px] h-[500px] flex flex-col justify-center items-center font-sans">
          <h2 className="text-4xl font-bold tracking-wider">CERTIFICADO DE FINALIZACIÓN</h2>
          <p className="text-xl mt-6">Se certifica que</p>
          <p className="text-5xl font-serif mt-4 mb-4">{user?.fullName || 'Participante de Prueba'}</p>
          <p className="text-xl">ha completado el Examen de Inmunología y Alergia</p>
          <p className="text-xl mt-1">con una puntuación de:</p>
          <p className={`text-8xl font-bold mt-4 ${score >= 60 ? 'text-green-300': 'text-red-300'}`}>{score}<span className="text-3xl"> / 100</span></p>
          <p className="text-sm mt-8">{new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>
    </div>
  );
};

export default ScoreScreen;