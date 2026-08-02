import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { 
  CalendarDays, CheckSquare, Target, Gift, Bell, ChevronRight, CheckCircle2
} from 'lucide-react';

export default function HomeLearning() {
  const { language } = useStore();
  
  const [todos, setTodos] = useState([
    { id: 1, text: 'Ulang kaji topik Ketumpatan', done: false },
    { id: 2, text: 'Buat eksperimen litar elektrik di Makmal Maya', done: true },
    { id: 3, text: 'Jawab Kuiz Harian (10 soalan)', done: false },
  ]);

  const [notifications, setNotifications] = useState({
    reminders: true,
    targets: true,
    achievements: true,
    challenges: true
  });

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const toggleNotif = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const schedule = [
    { day: 'Isnin', topic: 'Sains Hayat', time: '8:00 PM - 8:30 PM' },
    { day: 'Rabu', topic: 'Sains Fizikal (Litar)', time: '8:00 PM - 8:30 PM' },
    { day: 'Jumaat', topic: 'Makmal Maya', time: '4:00 PM - 5:00 PM' },
    { day: 'Sabtu', topic: 'Kuiz Ulang Kaji Mingguan', time: '10:00 AM - 11:00 AM' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      
      <div>
        <h1 className="text-3xl font-black text-slate-800 dark:text-white">
          {language === 'bm' ? 'Pembelajaran di Rumah' : 'Home Learning'}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">
          {language === 'bm' ? 'Rancang dan pantau aktiviti pembelajaran tambahan di luar waktu sekolah.' : 'Plan and monitor additional learning activities outside school hours.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Schedule & Todos */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Jadual Mingguan */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
            <h2 className="text-xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-2">
              <CalendarDays className="w-6 h-6 text-indigo-500" /> Jadual Belajar Mingguan
            </h2>
            
            <div className="space-y-4">
              {schedule.map((s, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center font-black flex-col leading-none">
                      <span className="text-sm">{s.day.slice(0,3)}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-white">{s.topic}</h4>
                      <p className="text-sm text-slate-500 font-medium">{s.time}</p>
                    </div>
                  </div>
                  <button className="mt-4 sm:mt-0 p-3 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl text-slate-400 transition-colors border border-slate-200 dark:border-slate-700 self-end sm:self-auto">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Senarai Tugasan */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
            <h2 className="text-xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-2">
              <CheckSquare className="w-6 h-6 text-emerald-500" /> Senarai Tugasan Anak
            </h2>
            
            <div className="space-y-3">
              {todos.map(todo => (
                <button 
                  key={todo.id}
                  onClick={() => toggleTodo(todo.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-4 ${
                    todo.done 
                      ? 'border-emerald-200 bg-emerald-50 dark:bg-emerald-900/10 dark:border-emerald-900/30 text-emerald-700 dark:text-emerald-400' 
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                  }`}
                >
                  <div className="shrink-0">
                    {todo.done ? <CheckCircle2 className="w-6 h-6 text-emerald-500" /> : <div className="w-6 h-6 rounded-full border-2 border-slate-300 dark:border-slate-600" />}
                  </div>
                  <span className={`font-bold flex-1 ${todo.done ? 'line-through opacity-70' : ''}`}>{todo.text}</span>
                </button>
              ))}
            </div>
            
            <button className="mt-6 w-full py-3 border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-600 rounded-2xl text-slate-500 dark:text-slate-400 font-bold transition-colors">
              + Tambah Tugasan Baharu
            </button>
          </div>

        </div>

        {/* Right Column: Challenges, Rewards, Notifications */}
        <div className="space-y-8">
          
          {/* Cabaran Harian & Ganjaran */}
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4"></div>
            
            <h2 className="text-xl font-black mb-6 flex items-center gap-2 relative z-10">
              <Target className="w-6 h-6" /> Cabaran Harian
            </h2>
            
            <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20 relative z-10 mb-4">
              <h4 className="font-bold mb-1">Dapatkan 100 XP hari ini!</h4>
              <p className="text-sm text-orange-100 mb-3">Selesaikan 2 eksperimen di Makmal Maya.</p>
              <div className="w-full bg-black/20 rounded-full h-2 mb-1">
                <div className="bg-white h-2 rounded-full" style={{ width: '50%' }}></div>
              </div>
              <div className="text-right text-xs font-bold text-orange-100">1 / 2 Siap</div>
            </div>

            <h2 className="text-xl font-black mb-4 mt-8 flex items-center gap-2 relative z-10">
              <Gift className="w-6 h-6" /> Ganjaran Tetapan Ibu Bapa
            </h2>

            <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20 relative z-10">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-bold">Main Permainan Video</h4>
                <span className="bg-white text-orange-600 text-xs font-black px-2 py-1 rounded-lg">500 Coins</span>
              </div>
              <p className="text-sm text-orange-100">Boleh ditebus menggunakan Coins yang dikumpul.</p>
            </div>
          </div>

          {/* Tetapan Notifikasi */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
            <h2 className="text-xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-2">
              <Bell className="w-6 h-6 text-indigo-500" /> Tetapan Notifikasi
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-700 dark:text-slate-300">Peringatan Belajar</h4>
                  <p className="text-xs text-slate-500">Peringatan sebelum waktu jadual.</p>
                </div>
                <button 
                  onClick={() => toggleNotif('reminders')}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${notifications.reminders ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                >
                  <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${notifications.reminders ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-700 dark:text-slate-300">Sasaran Harian</h4>
                  <p className="text-xs text-slate-500">Notifikasi status sasaran harian.</p>
                </div>
                <button 
                  onClick={() => toggleNotif('targets')}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${notifications.targets ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                >
                  <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${notifications.targets ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-700 dark:text-slate-300">Pencapaian Baharu</h4>
                  <p className="text-xs text-slate-500">Makluman jika lencana baharu dibuka.</p>
                </div>
                <button 
                  onClick={() => toggleNotif('achievements')}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${notifications.achievements ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                >
                  <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${notifications.achievements ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-700 dark:text-slate-300">Cabaran Baharu</h4>
                  <p className="text-xs text-slate-500">Cabaran AI mingguan atau harian.</p>
                </div>
                <button 
                  onClick={() => toggleNotif('challenges')}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${notifications.challenges ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                >
                  <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${notifications.challenges ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
