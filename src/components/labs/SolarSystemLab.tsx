import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useStore } from '../../store/useStore';
import { Play, RotateCcw, Info, Sun } from 'lucide-react';

export default function SolarSystemLab({ labData }: { labData: any }) {
  const { language } = useStore();
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedPlanet, setSelectedPlanet] = useState<number | null>(null);

  const planets = [
    { id: 1, nameBM: 'Utarid', nameEN: 'Mercury', color: 'bg-stone-400', distance: 60, size: 8, duration: 2 },
    { id: 2, nameBM: 'Zuhrah', nameEN: 'Venus', color: 'bg-orange-300', distance: 90, size: 12, duration: 5 },
    { id: 3, nameBM: 'Bumi', nameEN: 'Earth', color: 'bg-blue-500', distance: 130, size: 14, duration: 8 },
    { id: 4, nameBM: 'Marikh', nameEN: 'Mars', color: 'bg-red-500', distance: 170, size: 10, duration: 15 },
  ];

  const togglePlay = () => setIsPlaying(!isPlaying);
  const reset = () => {
    setIsPlaying(false);
    setSpeed(1);
    setSelectedPlanet(null);
  };

  return (
    <div className="flex flex-col h-full text-slate-800 dark:text-white bg-slate-100 dark:bg-slate-900 overflow-y-auto pb-24 relative p-6">
      <div className="max-w-4xl mx-auto w-full space-y-6 mt-16">
        <div className="text-center">
          <h2 className="text-3xl font-black mb-2">{language === 'bm' ? labData.title_bm : labData.title_en}</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            {language === 'bm' ? 'Pemerhatian pergerakan planet mengelilingi matahari.' : 'Observe planetary movement around the sun.'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
          
          <div className="flex flex-wrap gap-4 items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <button 
                onClick={togglePlay}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-colors ${isPlaying ? 'bg-amber-500 hover:bg-amber-600 text-white' : 'bg-indigo-500 hover:bg-indigo-600 text-white'}`}
              >
                {isPlaying ? <RotateCcw className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                {language === 'bm' ? (isPlaying ? 'Jeda' : 'Mula Orbit') : (isPlaying ? 'Pause' : 'Start Orbit')}
              </button>
              
              <button 
                onClick={reset}
                className="p-3 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-xl transition-colors"
                title="Reset"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4 bg-slate-100 dark:bg-slate-900 p-3 rounded-xl">
              <span className="font-bold text-sm">
                {language === 'bm' ? 'Kelajuan Orbit' : 'Orbit Speed'}: {speed}x
              </span>
              <input 
                type="range" 
                min="0.5" 
                max="3" 
                step="0.5" 
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                className="accent-indigo-500"
              />
            </div>
          </div>

          <div className="relative w-full h-[400px] bg-slate-900 rounded-2xl overflow-hidden flex items-center justify-center border-4 border-slate-800">
            {/* Sun */}
            <div className="absolute w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(250,204,21,0.6)] z-10">
              <Sun className="w-10 h-10 text-yellow-600" />
            </div>

            {/* Planets */}
            {planets.map((planet) => (
              <div key={planet.id} className="absolute flex items-center justify-center pointer-events-none">
                {/* Orbit Path */}
                <div 
                  className="absolute rounded-full border border-slate-700"
                  style={{
                    width: planet.distance * 2,
                    height: planet.distance * 2,
                  }}
                />
                
                {/* Planet container (rotates) */}
                <motion.div
                  className="absolute flex items-center justify-center pointer-events-auto cursor-pointer"
                  style={{
                    width: planet.distance * 2,
                    height: planet.distance * 2,
                  }}
                  animate={{ rotate: isPlaying ? 360 : 0 }}
                  transition={{
                    duration: planet.duration / speed,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  onClick={() => setSelectedPlanet(planet.id)}
                >
                  {/* Planet itself (placed at edge) */}
                  <div 
                    className={`absolute rounded-full ${planet.color} shadow-lg transition-transform hover:scale-150`}
                    style={{
                      width: planet.size,
                      height: planet.size,
                      top: 0,
                      marginTop: -planet.size / 2,
                    }}
                  />
                </motion.div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200 rounded-xl flex gap-4 items-start">
            <Info className="w-6 h-6 shrink-0 mt-1" />
            <div>
              <p className="font-bold">
                {selectedPlanet 
                  ? (language === 'bm' ? `Planet Dipilih: ${planets.find(p=>p.id === selectedPlanet)?.nameBM}` : `Selected Planet: ${planets.find(p=>p.id === selectedPlanet)?.nameEN}`)
                  : (language === 'bm' ? 'Pilih planet untuk maklumat lanjut.' : 'Select a planet for more information.')
                }
              </p>
              <p className="text-sm mt-1">
                {language === 'bm' 
                  ? 'Planet beredar mengelilingi Matahari pada orbit masing-masing. Planet yang lebih dekat dengan Matahari mengambil masa lebih singkat untuk melengkapkan satu peredaran.'
                  : 'Planets revolve around the Sun in their respective orbits. Planets closer to the Sun take less time to complete one revolution.'
                }
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
