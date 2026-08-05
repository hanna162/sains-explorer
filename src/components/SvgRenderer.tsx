import React from 'react';
import { 
  Ear, Eye, Thermometer, Magnet, Leaf, CloudRain, Zap, 
  Wind, Droplets, Sun, Moon, Globe, TestTube, Microscope, 
  Beaker, Compass, Apple, Flower, Sprout, Triangle, Circle, Square, Home, ShieldAlert,
  Dumbbell, Scissors, Hammer, Activity, Move, Cpu, Layers, PawPrint, HelpCircle,
  Lightbulb, Music, Bird, Bug, Cat, Dog, Rabbit, Turtle, Fish, Heart, Stethoscope
} from 'lucide-react';

export default function SvgRenderer({ svgId }: { svgId: string }) {
  if (!svgId) return null;
  
  // Clean the id just in case
  const id = svgId.trim();

  const getIcon = () => {
    switch(id) {
      case 'svg_ear': return <Ear className="w-32 h-32 text-indigo-500" />;
      case 'svg_eye': return <Eye className="w-32 h-32 text-blue-500" />;
      case 'svg_nose': return <Triangle className="w-32 h-32 text-orange-500" fill="currentColor" />;
      case 'svg_tongue': return <Layers className="w-32 h-32 text-red-500" />;
      case 'svg_hand': return <Move className="w-32 h-32 text-amber-500" />;
      case 'svg_human_senses': 
      case 'svg_human_growth': return <Activity className="w-32 h-32 text-purple-500" />;
      case 'svg_science_room': 
      case 'svg_y3_science_room': return <Beaker className="w-32 h-32 text-indigo-500" />;
      case 'svg_safety':
      case 'svg_safety2': return <ShieldAlert className="w-32 h-32 text-red-500" />;
      case 'svg_earth':
      case 'svg_y4_earth': return <Globe className="w-32 h-32 text-emerald-500" />;
      case 'svg_magnet': return <Magnet className="w-32 h-32 text-red-500" />;
      case 'svg_water_cycle': return <CloudRain className="w-32 h-32 text-blue-500" />;
      case 'svg_circuit': 
      case 'svg_y5_electricity': return <Zap className="w-32 h-32 text-yellow-500" />;
      case 'svg_plants':
      case 'svg_plant_growth':
      case 'svg_y4_plant_responses': 
      case 'svg_root':
      case 'svg_seed': return <Sprout className="w-32 h-32 text-green-500" />;
      case 'svg_apple': return <Apple className="w-32 h-32 text-red-500" />;
      case 'svg_flower': return <Flower className="w-32 h-32 text-pink-500" />;
      case 'svg_animals': 
      case 'svg_animal_cycle': 
      case 'svg_y3_animal_diet': return <PawPrint className="w-32 h-32 text-orange-500" />;
      case 'svg_mixtures':
      case 'svg_absorb': 
      case 'svg_y3_acid_alkali': return <TestTube className="w-32 h-32 text-purple-500" />;
      case 'svg_science_skill':
      case 'svg_y3_skills':
      case 'svg_y4_skills': return <Microscope className="w-32 h-32 text-cyan-500" />;
      case 'svg_y6_force_speed': return <Move className="w-32 h-32 text-indigo-500" />;
      case 'svg_y5_heat': return <Thermometer className="w-32 h-32 text-red-500" />;
      case 'svg_y3_solar_system': return <Sun className="w-32 h-32 text-yellow-500" />;
      case 'svg_y4_sound': return <Music className="w-32 h-32 text-pink-500" />;
      case 'svg_y4_light': return <Lightbulb className="w-32 h-32 text-yellow-500" />;
      case 'svg_y5_human_system':
      case 'svg_y4_human_breath': return <Stethoscope className="w-32 h-32 text-rose-500" />;
      default:
        // Default fallback icon representing an illustration/diagram
        return (
          <div className="flex flex-col items-center">
            <Microscope className="w-24 h-24 text-slate-400 mb-4" />
            <span className="text-xs text-slate-500 uppercase tracking-widest">{id.replace('svg_', '').replace(/_/g, ' ')}</span>
          </div>
        );
    }
  };

  return (
    <div className="flex justify-center bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm w-full mb-6">
      {getIcon()}
    </div>
  );
}
