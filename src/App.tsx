import { useState, useEffect } from 'react';
import { Scoreboard } from './components/Scoreboard';
import { AdminPanel } from './components/AdminPanel';

import flagColombia from './assets/flags/colombia.png';
import flagPanama from './assets/flags/panama.png';

interface PlayerState {
  name: string;
  countryFlag: string;
  cardsPortal: boolean[];
  cardsPower: boolean[];
  bakugans: boolean[];
}

function App() {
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

  // ================= NGINX / ESTADO DE COLOCACIÓN DEL ÁRBITRO =================
  const [placingMode, setPlacingMode] = useState<{
    active: boolean;
    player: 'left' | 'right' | null;
  }>({ active: false, player: null });


  // ================= TUNEL DE WEBSOCKETS EN TIEMPO REAL =================
  useEffect(() => {
    const socket = new WebSocket('ws://127.0.0.1:8000/ws/game');

    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.bakugan1 !== undefined) {
          const estaOscuro = data.bakugan1 === 1;

          setPlayerLeft((current) => {
            const nextBakugans = [...current.bakugans];
            nextBakugans[0] = !estaOscuro; 
            return {
              ...current,
              bakugans: nextBakugans
            };
          });
        }
      } catch (error) {
        console.error("Error procesando los bits de telemetría:", error);
      }
    };

    socket.onopen = () => {
      console.log("¡Conexión de hardware unificada con React exitosamente!");
    };

    return () => {
      socket.close();
    };
  }, []);
  // ======================================================================

  // Captura las acciones del panel inferior (AdminPanel)
  const handleSensorTrigger = (player: 'left' | 'right', type: 'portal' | 'power' | 'bakugan') => {
    const targetPlayer = player === 'left' ? playerLeft : playerRight;

    // CORRECCIÓN: Si pulsa Portal en el panel inferior, activamos el modo de selección en el mapa
    if (type === 'portal') {
      const hasPortalCard = targetPlayer.cardsPortal.some(available => available);
      if (!hasPortalCard) {
        alert(`¡${targetPlayer.name} no tiene más Cartas Portal disponibles!`);
        return;
      }
      setPlacingMode({ active: true, player });
      return; // Detenemos aquí, no se gasta hasta que elija celda en el Scoreboard
    }

    // Lógica original intacta para Poder y Derrota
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

  // NUEVO: Ejecutado por el Scoreboard cuando el árbitro confirma la celda en la grilla 3D
  const handleCellSelectFromGrid = (id: string, player: 'left' | 'right') => {
    const updatePortals = (current: PlayerState): PlayerState => {
      const next = [...current.cardsPortal];
      const lastIdx = next.lastIndexOf(true); // Descontamos la última activa
      if (lastIdx !== -1) next[lastIdx] = false;
      return { ...current, cardsPortal: next };
    };

    if (player === 'left') {
      setPlayerLeft(updatePortals);
    } else {
      setPlayerRight(updatePortals);
    }

    // Apagamos el modo colocación tras registrar el tiro
    setPlacingMode({ active: false, player: null });
  };

  return (
    <div className="w-screen h-screen bg-gradient-to-b from-zinc-300 to-zinc-400 p-6 flex flex-col justify-center items-center gap-6 select-none overflow-hidden">
      
      {/* 1. Sincronizamos las props del estado de colocación con el Scoreboard */}
      <Scoreboard 
        playerLeft={playerLeft} 
        playerRight={playerRight} 
        placingModeActive={placingMode.active}
        placingModePlayer={placingMode.player}
        onCellSelect={handleCellSelectFromGrid}
      />
      
      {/* 2. Consola Física del Árbitro permanece idéntica enviando los clics */}
      <AdminPanel onTrigger={handleSensorTrigger} />
    </div>
  );
}

export default App;