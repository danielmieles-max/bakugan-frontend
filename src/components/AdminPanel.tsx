import React from 'react';

interface AdminPanelProps {
  onTrigger: (player: 'left' | 'right', type: 'portal' | 'power' | 'bakugan') => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onTrigger }) => {
  return (
    <div className="w-full max-w-5xl flex flex-col items-center gap-3">
      {/* Título de la sección */}
      <h3 className="text-blue-700 font-sans font-black text-sm uppercase tracking-widest">
        Sensores Simulados de Campo
      </h3>

      {/* Contenedor central de botones */}
      <div className="flex items-center gap-4 bg-zinc-400/20 backdrop-blur-md px-6 py-4 rounded-2xl border border-zinc-300/30 shadow-[inset_0_2px_4px_rgba(255,255,255,0.1),_0_10px_25px_rgba(0,0,0,0.3)]">
        
        {/* Identificador P1 */}
        <div className="w-16 h-14 bg-gradient-to-b from-zinc-300 to-zinc-400 flex items-center justify-center font-black text-lg text-zinc-600 rounded-xl border-b-4 border-zinc-500 shadow-md">
          P1
        </div>

        {/* Botones P1 */}
        <button onClick={() => onTrigger('left', 'portal')} className="h-14 px-7 bg-gradient-to-b from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white font-black text-sm tracking-wider rounded-xl border-b-4 border-blue-700 active:border-b-0 active:mt-1 shadow-lg transition-all uppercase">
          Portal
        </button>
        <button onClick={() => onTrigger('left', 'power')} className="h-14 px-7 bg-gradient-to-b from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-black text-sm tracking-wider rounded-xl border-b-4 border-blue-900 active:border-b-0 active:mt-1 shadow-lg transition-all uppercase">
          Poder
        </button>
        <button onClick={() => onTrigger('left', 'bakugan')} className="h-14 px-7 bg-gradient-to-b from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-black text-sm tracking-wider rounded-xl border-b-4 border-orange-700 active:border-b-0 active:mt-1 shadow-lg transition-all uppercase mr-6">
          Derrota
        </button>

        {/* Botones P2 */}
        <button onClick={() => onTrigger('right', 'bakugan')} className="h-14 px-7 bg-gradient-to-b from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-black text-sm tracking-wider rounded-xl border-b-4 border-orange-700 active:border-b-0 active:mt-1 shadow-lg transition-all uppercase">
          Derrota
        </button>
        <button onClick={() => onTrigger('right', 'power')} className="h-14 px-7 bg-gradient-to-b from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-black text-sm tracking-wider rounded-xl border-b-4 border-blue-900 active:border-b-0 active:mt-1 shadow-lg transition-all uppercase">
          Poder
        </button>
        <button onClick={() => onTrigger('right', 'portal')} className="h-14 px-7 bg-gradient-to-b from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white font-black text-sm tracking-wider rounded-xl border-b-4 border-blue-700 active:border-b-0 active:mt-1 shadow-lg transition-all uppercase">
          Portal
        </button>

        {/* Identificador P2 */}
        <div className="w-16 h-14 bg-gradient-to-b from-zinc-300 to-zinc-400 flex items-center justify-center font-black text-lg text-zinc-600 rounded-xl border-b-4 border-zinc-500 shadow-md">
          P2
        </div>

      </div>
    </div>
  );
};