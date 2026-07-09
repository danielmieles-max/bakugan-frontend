import React, { useState } from 'react';

// Assets fijos del tablero
import ballActiveImg from '../assets/bakugan_symbols/ball_active.png';
import ballUsedImg from '../assets/bakugan_symbols/ball_used.png';
import abilityActiveImg from '../assets/card_symbols/ability_active.png';
import abilityUsedImg from '../assets/card_symbols/ability_used.png';
import gateActiveImg from '../assets/card_symbols/gate_active.png';
import gateUsedImg from '../assets/card_symbols/gate_used.png';

// Reverso de la carta Bakugan
import cardBackImg from '../assets/card_symbols/card_back.png';

// Tus marcos y personajes originales
import tilePlayer1 from '../assets/graphic_icons/tile_player1.png';
import tilePlayer2 from '../assets/graphic_icons/tile_player2.png';
import avatarP1 from '../assets/avatars/wolf_tiger.png';
import avatarP2 from '../assets/avatars/jose_rojas.png';

interface PlayerState {
  name: string;
  countryFlag: string;
  cardsPortal: boolean[];
  cardsPower: boolean[];
  bakugans: boolean[];
}

interface ScoreboardProps {
  playerLeft: PlayerState;
  playerRight: PlayerState;
  placingModeActive?: boolean;
  placingModePlayer?: 'left' | 'right' | null;
  onCellSelect?: (id: string, player: 'left' | 'right') => void;
}

export const Scoreboard: React.FC<ScoreboardProps> = ({ 
  playerLeft, 
  playerRight,
  placingModeActive = false,
  placingModePlayer = null,
  onCellSelect
}) => {

  // Control local de las cartas fijadas en la grilla para la visualización del stream
  const [boardCards, setBoardCards] = useState<{ [key: string]: 'left' | 'right' | null }>({
    L12: null, L02: null, D02: null,
    L11: null, L01: null, D01: null,
    L10: null, L00: null, D00: null,
    D12: null, D11: null, D10: null,
  });

  // Matriz estructural 4x3 del campo de batalla
  const gridLayout = [
    ['L12', 'L02', 'D02'],
    ['L11', 'L01', 'D01'],
    ['L10', 'L00', 'D00'],
    ['D12', 'D11', 'D10']
  ];

  // Maneja el clic en una casilla tridimensional
  const handleCellClick = (id: string) => {
    if (!placingModeActive || !placingModePlayer) return;

    if (boardCards[id]) {
      alert("Esta casilla ya está ocupada por otra carta.");
      return;
    }

    setBoardCards(prev => ({ ...prev, [id]: placingModePlayer }));

    if (onCellSelect) {
      onCellSelect(id, placingModePlayer);
    }
  };

  return (
    <div className="w-full max-w-6xl aspect-[16/10] bg-blue-600 p-2.5 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-blue-500/40 select-none">
      <div className="w-full h-full bg-black rounded-xs p-5 relative flex flex-col justify-between overflow-hidden">
        
        {/* ================= FILA SUPERIOR (CORREGIDA CON POINTER-EVENTS) ================= */}
        {/* Usamos pointer-events-none para que el contenedor invisible deje pasar los clics a la grilla 3D */}
        <div className="w-full flex justify-between items-start z-40 pointer-events-none">
          
          {/* JUGADOR IZQUIERDO */}
          {/* Devolvemos pointer-events-auto a la tarjeta para mantener su interactividad si es necesaria */}
          <div className="flex flex-col gap-2.5 pointer-events-auto">
            <div className="flex gap-1 pl-3.5">
              {playerLeft.cardsPortal.map((available, i) => (
                <img key={`lp-${i}`} src={available ? gateActiveImg : gateUsedImg} className="w-9 h-12 object-contain" alt="Portal" />
              ))}
              {playerLeft.cardsPower.map((available, i) => (
                <img key={`lw-${i}`} src={available ? abilityActiveImg : abilityUsedImg} className="w-9 h-12 object-contain" alt="Poder" />
              ))}
            </div>

            <div className="flex items-start gap-3">
              <div className="w-[190px] h-[215px] relative">
                <img src={tilePlayer1} className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10" alt="Marco" />
                <div className="absolute top-[35px] bottom-[31px] inset-x-[7px] overflow-hidden rounded-sm z-20">
                  <img src={avatarP1} className="w-full h-full object-cover object-center" alt="Avatar P1" />
                </div>
                <div className="absolute top-2.5 left-0 w-full z-30 font-sans font-black tracking-wider text-white text-[15px] uppercase text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                  {playerLeft.name}
                </div>
                <div className="absolute bottom-[12px] right-3.5 z-30">
                  <img src={playerLeft.countryFlag} className="h-3.5 w-auto object-contain rounded-2xs shadow-md" alt="Flag" />
                </div>
              </div>
              <div className="flex gap-1.5 pt-1.5">
                {playerLeft.bakugans.map((active, i) => (
                  <img key={`lbak-${i}`} src={active ? ballActiveImg : ballUsedImg} className="w-10 h-10 object-contain" alt="Bakugan" />
                ))}
              </div>
            </div>
          </div>

          {/* JUGADOR DERECHO */}
          {/* Devolvemos pointer-events-auto a la tarjeta para mantener su interactividad si es necesaria */}
          <div className="flex flex-col gap-2.5 items-end pointer-events-auto">
            <div className="flex gap-1 pr-3.5">
              {playerRight.cardsPower.map((available, i) => (
                <img key={`rw-${i}`} src={available ? abilityActiveImg : abilityUsedImg} className="w-9 h-12 object-contain" alt="Poder" />
              ))}
              {playerRight.cardsPortal.map((available, i) => (
                <img key={`rp-${i}`} src={available ? gateActiveImg : gateUsedImg} className="w-9 h-12 object-contain" alt="Portal" />
              ))}
            </div>

            <div className="flex items-start gap-3 flex-row-reverse">
              <div className="w-[190px] h-[215px] relative">
                <img src={tilePlayer2} className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10" alt="Marco" />
                <div className="absolute top-[35px] bottom-[31px] inset-x-[7px] overflow-hidden rounded-sm z-20">
                  <img src={avatarP2} className="w-full h-full object-cover object-center" alt="Avatar P2" />
                </div>
                <div className="absolute top-2.5 left-0 w-full z-30 font-sans font-black tracking-wider text-white text-[15px] uppercase text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                  {playerRight.name}
                </div>
                <div className="absolute bottom-[12px] left-3.5 z-30">
                  <img src={playerRight.countryFlag} className="h-3.5 w-auto object-contain rounded-2xs shadow-md" alt="Flag" />
                </div>
              </div>
              <div className="flex gap-1.5 pt-1.5 flex-row-reverse">
                {playerRight.bakugans.map((active, i) => (
                  <img key={`rbak-${i}`} src={active ? ballActiveImg : ballUsedImg} className="w-10 h-10 object-contain" alt="Bakugan" />
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* ================= ZONA CENTRAL: CUADRÍCULA INTERACTIVA CON ROTACIÓN 180° ================= */}
        <div className="absolute inset-0 flex items-center justify-center pt-28 pointer-events-none z-0">
          <div className="w-full flex justify-center items-center">
            
            <div
              style={{
                transform: 'rotateX(62deg) rotateZ(-45deg)',
                transformStyle: 'preserve-3d',
                width: '800px',    
                height: '1060px'    
              }}
              className={`grid grid-rows-4 grid-cols-3 border-8 transition-colors duration-300 bg-blue-950/10 pointer-events-auto
                ${placingModeActive ? 'border-amber-500 shadow-[0_0_120px_rgba(245,158,11,0.4)]' : 'border-blue-500 shadow-[0_0_100px_rgba(37,99,235,0.5)]'}`}
            >
              {gridLayout.map((row) =>
                row.map((id) => {
                  const cardOwner = boardCards[id];
                  return (
                    <div
                      key={id}
                      onClick={() => handleCellClick(id)}
                      className={`relative border-4 flex items-center justify-center transition-all duration-200 cursor-pointer
                        ${cardOwner ? 'bg-black/20' : 'bg-black/40'}
                        ${placingModeActive && !cardOwner
                          ? 'border-amber-500/60 hover:bg-amber-500/20'
                          : 'border-blue-500/80 hover:bg-blue-500/20'}`}
                    >
                      {cardOwner ? (
                        <div
                          style={{
                            transform: `translateZ(1px) ${cardOwner === 'left' ? 'rotate(180deg)' : 'rotate(0deg)'}`
                          }}
                          className="absolute inset-0 shadow-2xl transition-transform duration-500 ease-out"
                        >
                          <img
                            src={cardBackImg}
                            className="w-full h-full object-fill border-2 border-blue-400/20"
                            alt="Card"
                          />
                        </div>
                      ) : (
                        <span className={`font-mono font-black text-2xl tracking-widest select-none uppercase transition-colors
                          ${placingModeActive ? 'text-amber-400/60' : 'text-blue-400/50'}`}>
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

        {/* Mensaje de estado de colocación para la transmisión */}
        {placingModeActive && (
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-amber-500 text-black text-xs font-mono font-black uppercase px-4 py-1.5 rounded-sm shadow-lg border border-amber-300 tracking-widest animate-bounce">
            Modo Colocación: Elige una casilla en el mapa para {placingModePlayer === 'left' ? playerLeft.name : playerRight.name}
          </div>
        )}

        <div className="w-full h-4 pointer-events-none" />

      </div>
    </div>
  );
};