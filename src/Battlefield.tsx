import React, { useState } from 'react';

// ==========================================
// IMPORTACIÓN DE ASSETS
// ==========================================
import avatarP1 from './assets/avatars/wolf_tiger.png';
import avatarP2 from './assets/avatars/jose_rojas.png';

import ballActiveImg from './assets/bakugan_symbols/ball_active.png';
import ballUsedImg from './assets/bakugan_symbols/ball_used.png';

import abilityActiveImg from './assets/card_symbols/ability_active.png';
import abilityUsedImg from './assets/card_symbols/ability_used.png';
import gateActiveImg from './assets/card_symbols/gate_active.png';
import gateUsedImg from './assets/card_symbols/gate_used.png';

// Reverso de la carta Bakugan para el renderizado en el mapa
import cardBackImg from './assets/card_symbols/card_back.png';

import flagColombia from './assets/flags/colombia.png';
import flagPanama from './assets/flags/panama.png';

interface PlayerState {
  name: string;
  countryFlag: string;
  cardsPortal: boolean[];
  cardsPower: boolean[];
  bakugans: boolean[];
}

export const Battlefield: React.FC = () => {
  const [playerLeft, setPlayerLeft] = useState<PlayerState>({
    name: 'WOLF TIGER',
    countryFlag: flagColombia,
    cardsPortal: [true, true, true],
    cardsPower: [true, true, true],
    bakugans: [true, true, true],
  });

  const [playerRight, setPlayerRight] = useState<PlayerState>({
    name: 'JOSE ROJAS',
    countryFlag: flagPanama,
    cardsPortal: [true, true, true],
    cardsPower: [true, true, true],
    bakugans: [true, true, true],
  });

  // Estado del Tablero: Almacena qué casilla tiene carta y a quién pertenece ('left' | 'right')
  const [boardCards, setBoardCards] = useState<{ [key: string]: 'left' | 'right' | null }>({
    L12: null, L02: null, D02: null,
    L11: null, L01: null, D01: null,
    L10: null, L00: null, D00: null,
    D12: null, D11: null, D10: null,
  });

  // Estado de colocación activa administrado por el panel del árbitro
  const [placingMode, setPlacingMode] = useState<{
    active: boolean;
    player: 'left' | 'right' | null;
  }>({ active: false, player: null });

  // Estructura geométrica 4x3 del campo
  const gridLayout = [
    ['L12', 'L02', 'D02'],
    ['L11', 'L01', 'D01'],
    ['L10', 'L00', 'D00'],
    ['D12', 'D11', 'D10']
  ];

  // Ejecución de acciones desde los controles del árbitro
  const triggerAction = (player: 'left' | 'right', type: 'portal' | 'power' | 'bakugan') => {
    const targetPlayer = player === 'left' ? playerLeft : playerRight;

    // NUEVO: Flujo interactivo para la Carta Portal
    if (type === 'portal') {
      const hasPortalCard = targetPlayer.cardsPortal.some(available => available);
      if (!hasPortalCard) {
        alert(`¡${targetPlayer.name} no tiene más Cartas Portal disponibles!`);
        return;
      }
      // Activamos el modo colocación en lugar de gastarla inmediatamente
      setPlacingMode({ active: true, player });
      return;
    }

    // Acciones directas (Poder y Derrota de Bakugan)
    const updateTarget = (current: PlayerState): PlayerState => {
      if (type === 'power') {
        const idx = current.cardsPower.indexOf(true);
        if (idx !== -1) {
          const next = [...current.cardsPower];
          next[idx] = false;
          return { ...current, cardsPower: next };
        }
      }
      if (type === 'bakugan') {
        const idx = current.bakugans.indexOf(true);
        if (idx !== -1) {
          const next = [...current.bakugans];
          next[idx] = false;
          return { ...current, bakugans: next };
        }
      }
      return current;
    };

    if (player === 'left') setPlayerLeft(updateTarget);
    else setPlayerRight(updateTarget);
  };

  // Manejador al hacer clic en una celda de la matriz tridimensional
  const handleCellClick = (id: string) => {
    if (!placingMode.active || !placingMode.player) return;

    if (boardCards[id]) {
      alert("Esta casilla ya está ocupada por otra carta.");
      return;
    }

    const currentPlayer = placingMode.player;

    // 1. Registramos el dueño en la casilla para pintar el reverso con su orientación
    setBoardCards(prev => ({ ...prev, [id]: currentPlayer }));

    // 2. Descontamos el recurso del inventario del jugador correspondiente
    if (currentPlayer === 'left') {
      setPlayerLeft(current => {
        const next = [...current.cardsPortal];
        const lastIdx = next.lastIndexOf(true);
        if (lastIdx !== -1) next[lastIdx] = false;
        return { ...current, cardsPortal: next };
      });
    } else {
      setPlayerRight(current => {
        const next = [...current.cardsPortal];
        const lastIdx = next.lastIndexOf(true);
        if (lastIdx !== -1) next[lastIdx] = false;
        return { ...current, cardsPortal: next };
      });
    }

    // 3. Apagamos el modo colocación
    setPlacingMode({ active: false, player: null });
  };

  return (
    <div className="w-full h-screen bg-black text-white flex flex-col justify-between p-6 select-none font-sans overflow-hidden relative">
      
      {/* ================= SECCIÓN SUPERIOR INTERACTIVA ================= */}
      <div className="w-full flex justify-between items-start z-10">
        
        {/* LADO IZQUIERDO: CARTAS, CAJETILLA Y ESFERAS */}
        <div className="flex flex-col gap-3">
          <div className="flex gap-1 pl-4">
            {playerLeft.cardsPortal.map((available, i) => (
              <img key={`lp-${i}`} src={available ? gateActiveImg : gateUsedImg} className="w-10 h-14 object-contain transition-all duration-300" alt="Portal" />
            ))}
            {playerLeft.cardsPower.map((available, i) => (
              <img key={`lw-${i}`} src={available ? abilityActiveImg : abilityUsedImg} className="w-10 h-14 object-contain transition-all duration-300" alt="Poder" />
            ))}
          </div>

          <div className="flex items-start gap-4">
            <div className="w-52 flex flex-col bg-zinc-900 border border-blue-600 shadow-lg rounded-md overflow-hidden">
              <div className="bg-blue-700/80 px-3 py-1.5 text-base font-black tracking-wider text-white uppercase border-b border-blue-600">
                {playerLeft.name}
              </div>
              <div className="w-full h-36 bg-zinc-950 flex items-center justify-center overflow-hidden">
                <img src={avatarP1} className="w-full h-full object-cover object-center" alt="Avatar P1" />
              </div>
              <div className="bg-zinc-950/90 p-2 flex justify-end items-center border-t border-zinc-800">
                <img src={playerLeft.countryFlag} className="h-4 w-6 object-cover rounded-sm shadow" alt="Bandera" />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              {playerLeft.bakugans.map((active, i) => (
                <img key={`lbak-${i}`} src={active ? ballActiveImg : ballUsedImg} className="w-12 h-12 object-contain transition-all duration-500" alt="Bakugan" />
              ))}
            </div>
          </div>
        </div>

        {/* LADO DERECHO: CARTAS, CAJETILLA Y ESFERAS */}
        <div className="flex flex-col gap-3 items-end">
          <div className="flex gap-1 pr-4">
            {playerRight.cardsPower.map((available, i) => (
              <img key={`rw-${i}`} src={available ? abilityActiveImg : abilityUsedImg} className="w-10 h-14 object-contain transition-all duration-300" alt="Poder" />
            ))}
            {playerRight.cardsPortal.map((available, i) => (
              <img key={`rp-${i}`} src={available ? gateActiveImg : gateUsedImg} className="w-10 h-14 object-contain transition-all duration-300" alt="Portal" />
            ))}
          </div>

          <div className="flex items-start gap-4 flex-row-reverse">
            <div className="w-52 flex flex-col bg-zinc-900 border border-blue-600 shadow-lg rounded-md overflow-hidden">
              <div className="bg-blue-700/80 px-3 py-1.5 text-base font-black tracking-wider text-white text-right uppercase border-b border-blue-600">
                {playerRight.name}
              </div>
              <div className="w-full h-36 bg-zinc-950 flex items-center justify-center overflow-hidden">
                <img src={avatarP2} className="w-full h-full object-cover object-center" alt="Avatar P2" />
              </div>
              <div className="bg-zinc-950/90 p-2 flex justify-start items-center border-t border-zinc-800">
                <img src={playerRight.countryFlag} className="h-4 w-6 object-cover rounded-sm shadow" alt="Bandera" />
              </div>
            </div>

            <div className="flex gap-2 pt-2 flex-row-reverse">
              {playerRight.bakugans.map((active, i) => (
                <img key={`rbak-${i}`} src={active ? ballActiveImg : ballUsedImg} className="w-12 h-12 object-contain transition-all duration-500" alt="Bakugan" />
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* ================= ZONA CENTRAL: MATRIZ DEL CAMPO (PERSPECTIVA COORDENADAS INVERTIDAS) ================= */}
      <div className="absolute inset-0 flex items-center justify-center pt-24 pointer-events-none z-0">
        <div className="w-full flex justify-center items-center">
          <div
            style={{
              transform: 'rotateX(62deg) rotateZ(-45deg)',
              transformStyle: 'preserve-3d',
              width: '560px',
              height: '740px'
            }}
            className={`grid grid-rows-4 grid-cols-3 border-4 transition-all duration-300 bg-zinc-950/40 pointer-events-auto
              ${placingMode.active ? 'border-amber-500 shadow-[0_0_80px_rgba(245,158,11,0.3)]' : 'border-zinc-800'}`}
          >
            {gridLayout.map((row) =>
              row.map((id) => {
                const cardOwner = boardCards[id];
                return (
                  <div
                    key={id}
                    onClick={() => handleCellClick(id)}
                    className={`relative border border-zinc-800/80 flex items-center justify-center transition-all duration-150 cursor-pointer
                      ${cardOwner ? 'bg-zinc-900/20' : 'bg-black/60'}
                      ${placingMode.active && !cardOwner 
                        ? 'border-amber-500/60 hover:bg-amber-500/10' 
                        : 'hover:bg-zinc-900/30'}`}
                  >
                    {cardOwner ? (
                      <div
                        style={{
                          transform: `translateZ(1px) ${cardOwner === 'left' ? 'rotate(180deg)' : 'rotate(0deg)'}`
                        }}
                        className="absolute inset-1.5 shadow-xl transition-transform duration-300"
                      >
                        <img
                          src={cardBackImg}
                          className="w-full h-full object-fill rounded-sm border border-zinc-700/30"
                          alt="Portal Card"
                        />
                      </div>
                    ) : (
                      <span className={`font-mono font-bold text-lg tracking-wider select-none uppercase transition-colors
                        ${placingMode.active ? 'text-amber-500/40 animate-pulse' : 'text-zinc-700'}`}>
                        {id}
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* AVISO FLOTANTE DE SELECCIÓN DURANTE LA TRANSMISIÓN */}
      {placingMode.active && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 bg-amber-500 text-black text-[11px] font-mono font-black uppercase px-5 py-2 rounded border border-amber-300 tracking-widest animate-pulse shadow-2xl">
          [MODO ÁRBITRO]: Haz clic en una casilla para fijar la carta de {placingMode.player === 'left' ? playerLeft.name : playerRight.name}
        </div>
      )}

      {/* ================= PANEL DE CONTROL INFERIOR (ÁRBITRO) ================= */}
      <div className="w-full flex flex-col items-center bg-zinc-950 border-t border-zinc-900 py-4 px-6 rounded-t-xl gap-2 mt-auto z-10">
        <span className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">Consola de Transmisión de Campo</span>
        <div className="flex gap-12">
          
          {/* CONTROL JUGADOR IZQUIERDO */}
          <div className="flex gap-2 items-center">
            <span className="text-blue-500 text-xs font-bold mr-2">P1:</span>
            <button 
              onClick={() => triggerAction('left', 'portal')} 
              className={`px-3 py-1 text-[11px] rounded font-medium transition-all active:scale-95 border
                ${placingMode.player === 'left' 
                  ? 'bg-amber-500 border-amber-400 text-black font-bold animate-pulse' 
                  : 'bg-blue-950/40 border-blue-700/40 hover:bg-blue-900/60 text-zinc-300'}`}
            >
              {placingMode.player === 'left' ? 'Eligiendo Casilla...' : 'Portal'}
            </button>
            <button onClick={() => triggerAction('left', 'power')} className="px-3 py-1 bg-cyan-900/40 border border-cyan-700/50 hover:bg-cyan-800 text-[11px] rounded text-zinc-300 active:scale-95 transition-all">Poder</button>
            <button onClick={() => triggerAction('left', 'bakugan')} className="px-3 py-1 bg-red-950/40 border border-red-700/50 hover:bg-red-800 text-[11px] rounded text-zinc-300 active:scale-95 transition-all">Derrota</button>
          </div>

          {/* CONTROL JUGADOR DERECHO */}
          <div className="flex gap-2 items-center">
            <span className="text-orange-500 text-xs font-bold mr-2">P2:</span>
            <button 
              onClick={() => triggerAction('right', 'portal')} 
              className={`px-3 py-1 text-[11px] rounded font-medium transition-all active:scale-95 border
                ${placingMode.player === 'right' 
                  ? 'bg-amber-500 border-amber-400 text-black font-bold animate-pulse' 
                  : 'bg-blue-950/40 border-blue-700/40 hover:bg-blue-900/60 text-zinc-300'}`}
            >
              {placingMode.player === 'right' ? 'Eligiendo Casilla...' : 'Portal'}
            </button>
            <button onClick={() => triggerAction('right', 'power')} className="px-3 py-1 bg-cyan-900/40 border border-cyan-700/50 hover:bg-cyan-800 text-[11px] rounded text-zinc-300 active:scale-95 transition-all">Poder</button>
            <button onClick={() => triggerAction('right', 'bakugan')} className="px-3 py-1 bg-red-950/40 border border-red-700/50 hover:bg-red-800 text-[11px] rounded text-zinc-300 active:scale-95 transition-all">Derrota</button>
          </div>

        </div>
      </div>

    </div>
  );
};