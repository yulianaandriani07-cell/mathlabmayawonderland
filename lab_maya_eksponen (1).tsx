import React, { useState, useEffect, useRef } from 'react';

// --- UTILITAS EFEK SUARA MENGGUNAKAN WEB AUDIO API ---
const playSound = (type) => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    switch (type) {
      case 'click': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
        break;
      }
      case 'success': {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        
        osc1.type = 'triangle';
        osc2.type = 'sine';
        osc1.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc1.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
        osc1.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
        osc2.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.3); // C6
        
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        
        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.5);
        osc2.stop(ctx.currentTime + 0.5);
        break;
      }
      case 'error': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
        break;
      }
      case 'reset': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
        break;
      }
      case 'teleport': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.6);
        gain.gain.setValueAtTime(0.01, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.2);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.6);
        osc.start();
        osc.stop(ctx.currentTime + 0.6);
        break;
      }
      default:
        break;
    }
  } catch (e) {
    console.warn("Audio Context blocked or not supported", e);
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('simulasi');
  const [soundEnabled, setSoundEnabled] = useState(true);

  // --- STATE SPLASH SCREEN & LOADING ---
  const [showSplash, setShowSplash] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Mempersiapkan instrumen laboratorium...');

  // --- STATE FOR SIMULATOR ---
  const [baseA, setBaseA] = useState(2);
  const [expM, setExpM] = useState(3);
  const [expN, setExpN] = useState(2);
  const [selectedProperty, setSelectedProperty] = useState('perkalian'); // perkalian, pembagian, perpangkatan, negatif
  const [simStep, setSimStep] = useState(0); // 0: Input, 1: Ekspansi, 2: Hasil Sederhana & Nilai

  // --- STATE FOR LKPD ---
  const [lkpdAnswers, setLkpdAnswers] = useState({ q1: '', q2: '', q3: '', q4: '', q5: '' });
  const [lkpdSubmitted, setLkpdSubmitted] = useState(false);
  const [lkpdScore, setLkpdScore] = useState(0);

  // Sound wrapper
  const triggerSound = (type) => {
    if (soundEnabled) playSound(type);
  };

  // Efek simulasi loading ketika aplikasi pertama kali dibuka
  useEffect(() => {
    if (showSplash) {
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setLoadingText('Sistem Siap! Silakan masuk.');
            return 100;
          }
          
          // Mengubah teks status berdasarkan persentase loading
          if (prev === 30) setLoadingText('Memuat modul sifat-sifat eksponen...');
          if (prev === 65) setLoadingText('Menyusun formula interaktif...');
          if (prev === 85) setLoadingText('Menginisialisasi umpan balik audio...');
          
          return prev + 5;
        });
      }, 80);
      return () => clearInterval(interval);
    }
  }, [showSplash]);

  const handleTabChange = (tabId) => {
    triggerSound('click');
    setActiveTab(tabId);
  };

  const handleResetSim = () => {
    triggerSound('reset');
    setBaseA(2);
    setExpM(3);
    setExpN(2);
    setSelectedProperty('perkalian');
    setSimStep(0);
  };

  const handleResetLkpd = () => {
    triggerSound('reset');
    setLkpdAnswers({ q1: '', q2: '', q3: '', q4: '', q5: '' });
    setLkpdSubmitted(false);
    setLkpdScore(0);
  };

  const handleStartLab = () => {
    triggerSound('teleport');
    setShowSplash(false);
  };

  // Helper untuk melipatgandakan teks
  const getExpansionText = (val, times) => {
    if (times <= 0) return '1';
    return Array(times).fill(val).join(' × ');
  };

  // Kalkulasi nilai eksponen
  const valM = Math.pow(baseA, expM);
  const valN = Math.pow(baseA, expN);
  
  let resultPower = 0;
  let resultValue = 0;
  let formulaDisplay = '';
  let expansionDisplay = '';
  let solutionStep = '';

  if (selectedProperty === 'perkalian') {
    resultPower = expM + expN;
    resultValue = Math.pow(baseA, resultPower);
    formulaDisplay = `${baseA}^{${expM}} × ${baseA}^{${expN}} = ${baseA}^{${expM} + ${expN}} = ${baseA}^{${resultPower}}`;
    expansionDisplay = `(${getExpansionText(baseA, expM)}) × (${getExpansionText(baseA, expN)})`;
    solutionStep = `= ${getExpansionText(baseA, resultPower)} = ${resultValue}`;
  } else if (selectedProperty === 'pembagian') {
    resultPower = expM - expN;
    resultValue = Math.pow(baseA, resultPower);
    formulaDisplay = `\\frac{${baseA}^{${expM}}}{${baseA}^{${expN}}} = ${baseA}^{${expM} - ${expN}} = ${baseA}^{${resultPower}}`;
    expansionDisplay = `\\frac{${getExpansionText(baseA, expM)}}{${getExpansionText(baseA, expN)}}`;
    solutionStep = `Coret ${Math.min(expM, expN)} buah angka ${baseA} di atas dan bawah \n Sisa perkalian: ${getExpansionText(baseA, Math.abs(resultPower))} = ${resultValue >= 1 ? resultValue : `1/${Math.pow(baseA, Math.abs(resultPower))}`}`;
  } else if (selectedProperty === 'perpangkatan') {
    resultPower = expM * expN;
    resultValue = Math.pow(baseA, resultPower);
    formulaDisplay = `(${baseA}^{${expM}})^{${expN}} = ${baseA}^{${expM} × ${expN}} = ${baseA}^{${resultPower}}`;
    
    const singlePack = `(${getExpansionText(baseA, expM)})`;
    expansionDisplay = Array(expN).fill(singlePack).join(' × ');
    solutionStep = `= ${getExpansionText(baseA, resultPower)} = ${resultValue}`;
  } else if (selectedProperty === 'negatif') {
    resultPower = -expM;
    resultValue = 1 / Math.pow(baseA, expM);
    formulaDisplay = `${baseA}^{-${expM}} = \\frac{1}{${baseA}^{${expM}}}`;
    expansionDisplay = `\\frac{1}{${getExpansionText(baseA, expM)}}`;
    solutionStep = `= \\frac{1}{${Math.pow(baseA, expM)}} = ${resultValue.toFixed(4)}`;
  }

  // Evaluasi LKPD
  const checkLkpdAnswers = () => {
    let score = 0;
    if (lkpdAnswers.q1.trim() === '7') score += 20;
    if (lkpdAnswers.q2.trim() === '6') score += 20;
    if (lkpdAnswers.q3.trim() === '25') score += 20;
    if (lkpdAnswers.q4.trim() === '1') score += 20;
    const q5Ans = lkpdAnswers.q5.trim().replace(/\s+/g, '');
    if (q5Ans === '0.25' || q5Ans === '1/4') score += 20;

    setLkpdScore(score);
    setLkpdSubmitted(true);
    if (score === 100) {
      triggerSound('success');
    } else {
      triggerSound('error');
    }
  };

  return (
    <div className="h-screen w-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-hidden select-none">
      
      {/* -------------------- SPLASH SCREEN MODAL -------------------- */}
      {showSplash && (
        <div className="absolute inset-0 bg-slate-950 z-50 flex flex-col justify-center items-center p-6 overflow-hidden">
          {/* Decorative Futuristic Lab Grid */}
          <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
          <div className="absolute w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Container 16:9 Aspect Ratio Boundary */}
          <div className="w-full max-w-[1000px] bg-slate-900/60 rounded-2xl border border-slate-800 p-8 flex flex-col items-center justify-between text-center relative z-10 shadow-2xl backdrop-blur-md">
            
            {/* Header Splash */}
            <div className="space-y-1.5">
              <div className="inline-block px-3 py-1 bg-teal-500/10 border border-teal-500/30 rounded-full text-xs font-bold text-teal-400 tracking-wider uppercase mb-1">
                🔬 Laboratorium Maya Interaktif
              </div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                EKSPONEN & SIFAT-SIFATNYA
              </h1>
              <p className="text-sm text-slate-400 max-w-lg mx-auto">
                Kuasai konsep aljabar esensial Kurikulum Merdeka Fase E secara interaktif, visual, dan menyenangkan.
              </p>
            </div>

            {/* Avatar & Identitas Guru Pengembang di Splash Screen */}
            <div className="my-6 flex flex-col items-center">
              <div className="relative w-36 h-36 mb-3 group">
                {/* Glow ring neon */}
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-400 to-emerald-400 rounded-full blur-md opacity-80 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
                
                {/* Frame foto latar putih melebur */}
                <div className="absolute inset-1.5 bg-white rounded-full overflow-hidden border-2 border-slate-950 flex items-center justify-center shadow-inner">
                  <img 
                    src="WhatsApp Image 2026-06-15 at 08.44.46.jpeg" 
                    alt="Yuliana Andriani" 
                    className="w-full h-full object-cover scale-110 translate-y-1 select-none"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentNode.innerHTML = '<span class="text-slate-800 font-black text-3xl">YA</span>';
                    }}
                  />
                </div>
              </div>
              <h2 className="text-lg font-bold text-white tracking-wide">Yuliana Andriani</h2>
              <p className="text-xs text-slate-400">Guru Matematika & Kreator Lab Maya</p>
            </div>

            {/* Panel Loading & Tombol Mulai */}
            <div className="w-full max-w-md space-y-4">
              
              {/* Indikator Loading */}
              {loadingProgress < 100 ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-500 font-mono">
                    <span className="animate-pulse">{loadingText}</span>
                    <span>{loadingProgress}%</span>
                  </div>
                  {/* Track Progress */}
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5">
                    <div 
                      className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full transition-all duration-100 shadow-md shadow-teal-500/35"
                      style={{ width: `${loadingProgress}%` }}
                    />
                  </div>
                </div>
              ) : (
                /* Tombol Mulai yang muncul ketika loading selesai */
                <button
                  onClick={handleStartLab}
                  className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-400 text-slate-950 font-black tracking-wide rounded-xl shadow-lg shadow-teal-500/20 hover:shadow-teal-400/40 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm animate-bounce"
                >
                  MULAI PRAKTIKUM SEKARANG ⚡
                </button>
              )}

              {/* Status footer kecil */}
              <div className="text-[10px] text-slate-500">
                Tekan tombol di atas untuk memulai simulasi praktikum digital
              </div>
            </div>

          </div>
        </div>
      )}

      {/* HEADER SECTION (NO SCROLL BARRIER) */}
      <header className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 shrink-0 shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center text-slate-950 font-black text-xl shadow-md shadow-teal-500/20">
            x²
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              LAB MAYA INTERAKTIF <span className="text-teal-400">Eksponen & Sifatnya</span>
            </h1>
            <p className="text-xs text-slate-400 -mt-1">Matematika Fase E (Kelas X SMA)</p>
          </div>
        </div>

        {/* TOP STATUS & CONTROL PANEL */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => { setSoundEnabled(!soundEnabled); triggerSound('click'); }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all duration-150 ${
              soundEnabled ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' : 'bg-slate-800 text-slate-500 border border-transparent'
            }`}
          >
            {soundEnabled ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                Suara Aktif
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zm10.121-6l4.242 4.242m0-4.242L15.707 13.2" /></svg>
                Mute
              </>
            )}
          </button>

          <button 
            onClick={activeTab === 'lkpd' ? handleResetLkpd : handleResetSim}
            className="bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold px-4 py-1.5 rounded-md flex items-center gap-1.5 transition-all shadow-md shadow-rose-500/10"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 15H19" /></svg>
            Reset {activeTab === 'lkpd' ? 'LKPD' : 'Lab'}
          </button>
        </div>
      </header>

      {/* NAVIGATION TABS */}
      <nav className="h-12 bg-slate-900 border-b border-slate-800 flex justify-center items-stretch shrink-0">
        <div className="flex w-full max-w-4xl px-4">
          {[
            { id: 'teori', label: '📖 Teori Eksponen' },
            { id: 'prosedur', label: '📋 Prosedur Lab' },
            { id: 'simulasi', label: '🔬 Simulator Interaktif' },
            { id: 'lkpd', label: '📝 Lembar Kerja (LKPD)' },
            { id: 'pengembang', label: '👨‍💻 Profil Pengembang' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex-1 text-center font-bold text-sm transition-all duration-200 border-b-2 flex items-center justify-center ${
                activeTab === tab.id 
                  ? 'border-teal-400 text-teal-400 bg-slate-800/50' 
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* MAIN LAYOUT WITH 16:9 RATIO ASSURANCE */}
      <main className="flex-1 overflow-hidden p-6 bg-slate-950 flex flex-col justify-center items-center">
        
        {/* 16:9 Aspect container designed to perfectly prevent vertical scroll */}
        <div className="w-full h-full max-h-[720px] max-w-[1280px] bg-slate-900/60 rounded-xl border border-slate-850 shadow-inner flex flex-col overflow-hidden">
          
          {/* TAB CONTENT: TEORI */}
          {activeTab === 'teori' && (
            <div className="flex-1 p-6 flex flex-col justify-between overflow-hidden">
              <div className="mb-2">
                <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                  <span className="text-teal-400">📖</span> Konsep Dasar Eksponen & Sifat-Sifatnya
                </h2>
                <p className="text-xs text-slate-400">Eksponen membantu kita menuliskan perkalian berulang dengan cara yang lebih ringkas dan efisien.</p>
              </div>

              {/* Grid 2 Column */}
              <div className="grid grid-cols-12 gap-4 flex-1 overflow-hidden">
                {/* Kiri - Definisi */}
                <div className="col-span-5 bg-slate-950/80 rounded-lg p-4 border border-slate-800 flex flex-col justify-center">
                  <h3 className="text-sm font-bold text-teal-300 mb-2">Definisi Eksponen</h3>
                  <div className="bg-slate-900 p-3 rounded-md text-center border border-slate-800 mb-2">
                    <span className="text-4xl font-extrabold text-white">a<sup>n</sup></span>
                    <span className="text-slate-400 text-sm block mt-1">dibaca "a pangkat n"</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Jika <span className="text-teal-400 font-bold">a</span> adalah bilangan real dan <span className="text-teal-400 font-bold">n</span> adalah bilangan bulat positif, maka <span className="font-semibold text-white">a<sup>n</sup></span> menyatakan perkalian berulang bilangan <span className="text-teal-400 font-semibold">a</span> sebanyak <span className="text-teal-400 font-semibold">n</span> faktor.
                  </p>
                  <div className="mt-2 bg-teal-950/30 text-teal-400 text-xs p-2 rounded border border-teal-900/50 font-mono text-center">
                    a<sup>n</sup> = a × a × a × ... × a (sebanyak n kali)
                  </div>
                </div>

                {/* Kanan - Sifat Sifat Utama */}
                <div className="col-span-7 bg-slate-950/80 rounded-lg p-4 border border-slate-800 flex flex-col overflow-hidden">
                  <h3 className="text-sm font-bold text-teal-300 mb-2 shrink-0">8 Sifat Utama Eksponen (Wajib Dikuasai)</h3>
                  <div className="grid grid-cols-2 gap-2 flex-1 overflow-y-auto pr-1">
                    {[
                      { s: "aᵐ × aⁿ = aᵐ⁺ⁿ", desc: "Perkalian eksponen dengan basis sama, pangkat dijumlahkan." },
                      { s: "aᵐ / aⁿ = aᵐ⁻ⁿ", desc: "Pembagian eksponen dengan basis sama, pangkat dikurangkan." },
                      { s: "(aᵐ)ⁿ = aᵐ˟ⁿ", desc: "Eksponen dipangkatkan lagi, pangkatnya dikalikan." },
                      { s: "(ab)ⁿ = aⁿ × bⁿ", desc: "Perkalian dipangkatkan, semua komponen dipangkatkan." },
                      { s: "(a/b)ⁿ = aⁿ / bⁿ", desc: "Pembagian dipangkatkan, pembilang & penyebut dipangkatkan." },
                      { s: "a⁻ⁿ = 1/aⁿ", desc: "Pangkat negatif menjadi pecahan dengan pangkat positif." },
                      { s: "a⁰ = 1", desc: "Semua bilangan real (a ≠ 0) dipangkatkan 0 hasilnya 1." },
                      { s: "a^(m/n) = ⁿ√(aᵐ)", desc: "Pangkat pecahan dapat diubah menjadi bentuk akar." }
                    ].map((sif, idx) => (
                      <div key={idx} className="bg-slate-900/95 p-2 rounded border border-slate-800 hover:border-teal-500/30 transition-colors flex flex-col justify-center">
                        <span className="text-xs font-bold text-teal-400 font-mono">{idx + 1}. {sif.s}</span>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">{sif.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer info box */}
              <div className="mt-3 bg-slate-900/60 border border-slate-800 p-2 rounded-lg text-center">
                <span className="text-xs text-teal-300">💡 <strong>Tips Eksperimen:</strong> Cobalah berpindah ke tab <strong>Simulator Interaktif</strong> untuk melihat pembuktian visual dari sifat-sifat di atas!</span>
              </div>
            </div>
          )}

          {/* TAB CONTENT: PROSEDUR */}
          {activeTab === 'prosedur' && (
            <div className="flex-1 p-6 flex flex-col justify-between overflow-hidden">
              <div className="mb-2">
                <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                  <span className="text-teal-400">📋</span> Panduan Praktikum Mandiri
                </h2>
                <p className="text-xs text-slate-400">Ikuti langkah-langkah di bawah ini untuk memahami eksponen secara mendalam.</p>
              </div>

              <div className="grid grid-cols-12 gap-4 flex-1 overflow-hidden my-auto">
                <div className="col-span-6 bg-slate-950/80 rounded-lg p-5 border border-slate-800 flex flex-col justify-center">
                  <h3 className="text-sm font-bold text-teal-300 mb-3 flex items-center gap-1.5">
                    <span className="inline-block w-2 h-2 rounded-full bg-teal-400"></span>
                    Langkah 1: Eksperimen Simulator
                  </h3>
                  <ul className="space-y-2.5 text-xs text-slate-300">
                    <li className="flex items-start gap-2">
                      <span className="bg-teal-500/20 text-teal-300 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">1</span>
                      <span>Buka tab <strong>Simulator Interaktif</strong>.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="bg-teal-500/20 text-teal-300 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">2</span>
                      <span>Pilih <strong>Sifat Eksponen</strong> yang ingin kamu teliti di kolom sebelah kiri.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="bg-teal-500/20 text-teal-300 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">3</span>
                      <span>Sesuaikan nilai <strong>Basis (a)</strong> dan <strong>Pangkat (m dan n)</strong> menggunakan tombol slider atau tombol plus/minus.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="bg-teal-500/20 text-teal-300 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">4</span>
                      <span>Tekan tombol <strong>"Langkah Berikutnya"</strong> untuk memecah eksponen menjadi perkalian berulang (ekspansi).</span>
                    </li>
                  </ul>
                </div>

                <div className="col-span-6 bg-slate-950/80 rounded-lg p-5 border border-slate-800 flex flex-col justify-center">
                  <h3 className="text-sm font-bold text-teal-300 mb-3 flex items-center gap-1.5">
                    <span className="inline-block w-2 h-2 rounded-full bg-teal-400"></span>
                    Langkah 2: Evaluasi & LKPD
                  </h3>
                  <ul className="space-y-2.5 text-xs text-slate-300">
                    <li className="flex items-start gap-2">
                      <span className="bg-teal-500/20 text-teal-300 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">5</span>
                      <span>Perhatikan penyederhanaan bentuk eksponen dan hasil akhirnya secara teliti.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="bg-teal-500/20 text-teal-300 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">6</span>
                      <span>Setelah memahami polanya, silakan beralih ke tab <strong>Lembar Kerja (LKPD)</strong>.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="bg-teal-500/20 text-teal-300 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">7</span>
                      <span>Kerjakan 5 soal tantangan yang tersedia dengan teliti, lalu klik <strong>Kirim Jawaban</strong> untuk melihat skor langsung kamu!</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="bg-rose-500/20 text-rose-300 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">8</span>
                      <span>Gunakan tombol <strong>Reset</strong> di sudut kanan atas jika kamu ingin mengulang dari awal.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-teal-950/20 border border-teal-900/50 p-2.5 rounded-lg flex items-center justify-between text-xs text-teal-400">
                <span>🎯 <strong>Tujuan Pembelajaran:</strong> Siswa dapat membuktikan sifat eksponen serta menggunakannya untuk menyelesaikan masalah kontekstual.</span>
                <button onClick={() => handleTabChange('simulasi')} className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold px-3 py-1 rounded transition-colors">Mulai Lab Sekarang &rarr;</button>
              </div>
            </div>
          )}

          {/* TAB CONTENT: SIMULASI (MAIN WORKSPACE) */}
          {activeTab === 'simulasi' && (
            <div className="flex-1 flex flex-col justify-between p-4 overflow-hidden">
              
              {/* Top simulation bar */}
              <div className="flex justify-between items-center bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                <div className="flex space-x-1.5">
                  {[
                    { id: 'perkalian', name: 'Perkalian (aᵐ × aⁿ)' },
                    { id: 'pembagian', name: 'Pembagian (aᵐ / aⁿ)' },
                    { id: 'perpangkatan', name: 'Perpangkatan ((aᵐ)ⁿ)' },
                    { id: 'negatif', name: 'Pangkat Negatif (a⁻ᵐ)' }
                  ].map(p => (
                    <button
                      key={p.id}
                      onClick={() => { triggerSound('click'); setSelectedProperty(p.id); setSimStep(0); }}
                      className={`px-3 py-1 text-xs font-bold rounded transition-all ${
                        selectedProperty === p.id 
                          ? 'bg-teal-500 text-slate-950 shadow-md shadow-teal-500/20' 
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  Sifat Terpilih: <span className="text-teal-400 font-bold">
                    {selectedProperty === 'perkalian' && 'aᵐ × aⁿ = aᵐ⁺ⁿ'}
                    {selectedProperty === 'pembagian' && 'aᵐ / aⁿ = aᵐ⁻ⁿ'}
                    {selectedProperty === 'perpangkatan' && '(aᵐ)ⁿ = aᵐ˟ⁿ'}
                    {selectedProperty === 'negatif' && 'a⁻ᵐ = 1/aᵐ'}
                  </span>
                </div>
              </div>

              {/* Workspace Main Grid */}
              <div className="grid grid-cols-12 gap-4 flex-1 my-3 overflow-hidden">
                
                {/* Left Controller Panel (Inputs) */}
                <div className="col-span-4 bg-slate-950/80 rounded-lg p-3 border border-slate-800 flex flex-col justify-between">
                  <span className="text-xs font-black tracking-wider text-teal-400 uppercase">Input Nilai Parameter</span>
                  
                  {/* Slider Base A */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-300">Bilangan Basis (a):</span>
                      <span className="text-teal-400 font-mono text-sm">{baseA}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button onClick={() => { triggerSound('click'); setBaseA(prev => Math.max(2, prev - 1)); setSimStep(0); }} className="w-7 h-7 bg-slate-800 hover:bg-slate-700 rounded flex items-center justify-center font-bold text-white text-sm">-</button>
                      <input 
                        type="range" min="2" max="10" value={baseA}
                        onChange={(e) => { triggerSound('click'); setBaseA(parseInt(e.target.value)); setSimStep(0); }}
                        className="flex-1 accent-teal-400 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                      />
                      <button onClick={() => { triggerSound('click'); setBaseA(prev => Math.min(10, prev + 1)); setSimStep(0); }} className="w-7 h-7 bg-slate-800 hover:bg-slate-700 rounded flex items-center justify-center font-bold text-white text-sm">+</button>
                    </div>
                  </div>

                  {/* Slider Exponent M */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-300">{selectedProperty === 'negatif' ? 'Pangkat (m):' : 'Pangkat Pertama (m):'}</span>
                      <span className="text-teal-400 font-mono text-sm">{expM}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button onClick={() => { triggerSound('click'); setExpM(prev => Math.max(1, prev - 1)); setSimStep(0); }} className="w-7 h-7 bg-slate-800 hover:bg-slate-700 rounded flex items-center justify-center font-bold text-white text-sm">-</button>
                      <input 
                        type="range" min="1" max="6" value={expM}
                        onChange={(e) => { triggerSound('click'); setExpM(parseInt(e.target.value)); setSimStep(0); }}
                        className="flex-1 accent-teal-400 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                      />
                      <button onClick={() => { triggerSound('click'); setExpM(prev => Math.min(6, prev + 1)); setSimStep(0); }} className="w-7 h-7 bg-slate-800 hover:bg-slate-700 rounded flex items-center justify-center font-bold text-white text-sm">+</button>
                    </div>
                  </div>

                  {/* Slider Exponent N (Hidden for negative property) */}
                  {selectedProperty !== 'negatif' && (
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-slate-300">Pangkat Kedua (n):</span>
                        <span className="text-teal-400 font-mono text-sm">{expN}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button onClick={() => { triggerSound('click'); setExpN(prev => Math.max(1, prev - 1)); setSimStep(0); }} className="w-7 h-7 bg-slate-800 hover:bg-slate-700 rounded flex items-center justify-center font-bold text-white text-sm">-</button>
                        <input 
                          type="range" min="1" max="5" value={expN}
                          onChange={(e) => { triggerSound('click'); setExpN(parseInt(e.target.value)); setSimStep(0); }}
                          className="flex-1 accent-teal-400 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                        />
                        <button onClick={() => { triggerSound('click'); setExpN(prev => Math.min(5, prev + 1)); setSimStep(0); }} className="w-7 h-7 bg-slate-800 hover:bg-slate-700 rounded flex items-center justify-center font-bold text-white text-sm">+</button>
                      </div>
                    </div>
                  )}

                  {/* Visualizer of Basic State */}
                  <div className="bg-slate-900 p-2 rounded-md border border-slate-800 flex justify-center items-center gap-1.5 text-xs text-slate-400">
                    <span>Soal:</span>
                    {selectedProperty === 'perkalian' && <span className="font-mono text-white text-sm">{baseA}<sup>{expM}</sup> × {baseA}<sup>{expN}</sup></span>}
                    {selectedProperty === 'pembagian' && <span className="font-mono text-white text-sm">{baseA}<sup>{expM}</sup> : {baseA}<sup>{expN}</sup></span>}
                    {selectedProperty === 'perpangkatan' && <span className="font-mono text-white text-sm">({baseA}<sup>{expM}</sup>)<sup>{expN}</sup></span>}
                    {selectedProperty === 'negatif' && <span className="font-mono text-white text-sm">{baseA}<sup>-{expM}</sup></span>}
                  </div>
                </div>

                {/* Right Interactive Lab Glass Board */}
                <div className="col-span-8 bg-slate-950/80 rounded-lg p-4 border border-slate-800 flex flex-col justify-between relative overflow-hidden">
                  
                  {/* Decorative Lab Grid */}
                  <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />

                  {/* Top Step Banner */}
                  <div className="flex justify-between items-center z-10">
                    <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-teal-500 animate-ping"></span>
                      Tahap Eksperimen:
                    </span>
                    <div className="flex space-x-1">
                      {[0, 1, 2].map((s) => (
                        <div 
                          key={s} 
                          className={`w-16 h-1 rounded transition-colors ${
                            simStep >= s ? 'bg-teal-400' : 'bg-slate-800'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Interactive Board Output Area */}
                  <div className="flex-1 flex flex-col justify-center items-center text-center my-4 z-10">
                    {simStep === 0 && (
                      <div className="space-y-3 animate-fade-in">
                        <div className="text-slate-400 text-xs tracking-wider uppercase">Langkah 1: Identifikasi Komponen</div>
                        <div className="flex justify-center items-center space-x-8">
                          <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800 w-28">
                            <div className="text-[10px] text-slate-400">BASIS (a)</div>
                            <div className="text-3xl font-extrabold text-teal-400 font-mono mt-1">{baseA}</div>
                          </div>
                          <div className="text-xl font-bold text-slate-600">+</div>
                          <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800 w-28">
                            <div className="text-[10px] text-slate-400">PANGKAT (m)</div>
                            <div className="text-3xl font-extrabold text-teal-400 font-mono mt-1">{expM}</div>
                          </div>
                          {selectedProperty !== 'negatif' && (
                            <>
                              <div className="text-xl font-bold text-slate-600">+</div>
                              <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800 w-28">
                                <div className="text-[10px] text-slate-400 font-mono">PANGKAT (n)</div>
                                <div className="text-3xl font-extrabold text-teal-400 font-mono mt-1">{expN}</div>
                              </div>
                            </>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 max-w-md mx-auto">
                          Semua input sudah siap. Klik tombol "Proses Penjabaran" di bawah untuk melihat proses perkalian berulang.
                        </p>
                      </div>
                    )}

                    {simStep === 1 && (
                      <div className="space-y-4 w-full animate-fade-in px-4">
                        <div className="text-slate-400 text-xs tracking-wider uppercase">Langkah 2: Proses Penjabaran Aljabar (Ekspansi)</div>
                        
                        {/* Perkalian */}
                        {selectedProperty === 'perkalian' && (
                          <div className="space-y-3">
                            <div className="text-lg font-mono tracking-wide text-white bg-slate-900 p-3 rounded-md border border-slate-800 inline-block">
                              <span className="text-teal-300">({getExpansionText(baseA, expM)})</span>
                              <span className="text-slate-500 mx-2">×</span>
                              <span className="text-pink-400">({getExpansionText(baseA, expN)})</span>
                            </div>
                            <p className="text-xs text-slate-300">
                              Menggabungkan semua faktor: terdapat <span className="text-teal-300 font-bold">{expM}</span> buah angka {baseA} dan <span className="text-pink-400 font-bold">{expN}</span> buah angka {baseA} dikalikan bersama.
                            </p>
                          </div>
                        )}

                        {/* Pembagian */}
                        {selectedProperty === 'pembagian' && (
                          <div className="space-y-3">
                            <div className="flex flex-col items-center justify-center bg-slate-900 p-3 rounded-md border border-slate-800 max-w-md mx-auto">
                              <div className="text-teal-300 font-mono text-base border-b border-slate-700 pb-1.5 px-3">
                                {getExpansionText(baseA, expM)}
                              </div>
                              <div className="text-pink-400 font-mono text-base pt-1.5 px-3">
                                {getExpansionText(baseA, expN)}
                              </div>
                            </div>
                            <p className="text-xs text-slate-300">
                              Kita dapat "mencoret" (membagi habis) angka pembilang dan penyebut yang berpasangan.
                            </p>
                          </div>
                        )}

                        {/* Perpangkatan */}
                        {selectedProperty === 'perpangkatan' && (
                          <div className="space-y-3">
                            <div className="text-base font-mono tracking-wide text-white bg-slate-900 p-3 rounded-md border border-slate-800 inline-block">
                              {Array(expN).fill(`(${getExpansionText(baseA, expM)})`).join(' × ')}
                            </div>
                            <p className="text-xs text-slate-300">
                              Kelompok perkalian <span className="text-teal-300">({getExpansionText(baseA, expM)})</span> diulang sebanyak <span className="text-pink-400 font-bold">{expN}</span> kali.
                            </p>
                          </div>
                        )}

                        {/* Negatif */}
                        {selectedProperty === 'negatif' && (
                          <div className="space-y-3">
                            <div className="text-base font-mono tracking-wide text-white bg-slate-900 p-3 rounded-md border border-slate-800 inline-block">
                              1 / ({getExpansionText(baseA, expM)})
                            </div>
                            <p className="text-xs text-slate-300">
                              Pangkat negatif setara dengan pecahan terbalik dengan pangkat positif di bagian penyebut.
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {simStep === 2 && (
                      <div className="space-y-3 animate-fade-in w-full">
                        <div className="text-slate-400 text-xs tracking-wider uppercase">Langkah 3: Kesimpulan & Hasil Nilai</div>
                        
                        <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 max-w-lg mx-auto space-y-3">
                          
                          {/* Formula Box */}
                          <div className="bg-teal-950/20 text-teal-400 font-mono text-lg py-2 px-4 rounded-md border border-teal-900/40">
                            {selectedProperty === 'perkalian' && (
                              <span>{baseA}<sup>{expM}</sup> × {baseA}<sup>{expN}</sup> = {baseA}<sup>{expM} + {expN}</sup> = {baseA}<sup>{resultPower}</sup></span>
                            )}
                            {selectedProperty === 'pembagian' && (
                              <span>{baseA}<sup>{expM}</sup> / {baseA}<sup>{expN}</sup> = {baseA}<sup>{expM} - {expN}</sup> = {baseA}<sup>{resultPower}</sup></span>
                            )}
                            {selectedProperty === 'perpangkatan' && (
                              <span>({baseA}<sup>{expM}</sup>)<sup>{expN}</sup> = {baseA}<sup>{expM} × {expN}</sup> = {baseA}<sup>{resultPower}</sup></span>
                            )}
                            {selectedProperty === 'negatif' && (
                              <span>{baseA}<sup>-{expM}</sup> = 1 / {baseA}<sup>{expM}</sup> = 1 / {Math.pow(baseA, expM)}</span>
                            )}
                          </div>

                          {/* Calculated Value Box */}
                          <div className="text-2xl font-black text-white font-mono">
                            Nilai Akhir: <span className="text-teal-400">{resultValue.toLocaleString('id-ID', { maximumFractionDigits: 4 })}</span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-400 max-w-md mx-auto">
                          Terbukti bahwa dengan sifat eksponen, kita bisa menghemat waktu perhitungan tanpa harus menuliskan semua faktor perkalian berulangnya!
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Controller Action Bottom Bar */}
                  <div className="flex justify-between items-center bg-slate-900/40 p-2.5 rounded-lg border border-slate-800/80 z-10">
                    <button
                      disabled={simStep === 0}
                      onClick={() => { triggerSound('click'); setSimStep(prev => prev - 1); }}
                      className={`text-xs font-bold px-4 py-1.5 rounded transition-all ${
                        simStep === 0 
                          ? 'bg-slate-800/50 text-slate-600 cursor-not-allowed' 
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      &larr; Tahap Sebelumnya
                    </button>

                    <button
                      disabled={simStep === 2}
                      onClick={() => { triggerSound('click'); setSimStep(prev => prev + 1); if (simStep === 1) triggerSound('success'); }}
                      className={`text-xs font-bold px-5 py-1.5 rounded transition-all flex items-center gap-1.5 ${
                        simStep === 2 
                          ? 'bg-teal-500/20 text-teal-400/50 cursor-not-allowed' 
                          : 'bg-teal-500 text-slate-950 hover:bg-teal-400 font-extrabold shadow-md shadow-teal-500/15'
                      }`}
                    >
                      {simStep === 1 ? 'Hitung Hasil Akhir ✨' : 'Proses Penjabaran &rarr;'}
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Simulator info banner */}
              <div className="text-[11px] text-slate-500 text-center flex justify-center items-center gap-4">
                <span>🔄 Modifikasi basis & pangkat di panel kiri kapan saja untuk me-reset visualisasi penjabaran.</span>
                <span>•</span>
                <span>🔊 Efek suara akan berbunyi di setiap transisi langkah.</span>
              </div>
            </div>
          )}

          {/* TAB CONTENT: LKPD */}
          {activeTab === 'lkpd' && (
            <div className="flex-1 p-5 flex flex-col justify-between overflow-hidden">
              <div className="flex justify-between items-center shrink-0">
                <div>
                  <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <span className="text-teal-400">📝</span> Lembar Kerja Peserta Didik (LKPD)
                  </h2>
                  <p className="text-xs text-slate-400">Uji pemahamanmu tentang sifat eksponen dengan menyelesaikan latihan interaktif berikut.</p>
                </div>
                {lkpdSubmitted && (
                  <div className={`px-4 py-1.5 rounded-full text-sm font-extrabold flex items-center gap-2 border ${
                    lkpdScore >= 80 ? 'bg-teal-950/40 text-teal-400 border-teal-500/30' : 'bg-rose-950/40 text-rose-400 border-rose-500/30'
                  }`}>
                    SKOR KAMU: <span className="text-lg">{lkpdScore} / 100</span>
                  </div>
                )}
              </div>

              {/* LKPD Quiz Form with scrolling contained internally */}
              <div className="flex-1 overflow-y-auto my-3 pr-2 space-y-4">
                
                {/* Q1 */}
                <div className="bg-slate-950/80 p-3.5 rounded-lg border border-slate-800 hover:border-slate-700 transition-all">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-teal-400">Pertanyaan 1 (Sifat Perkalian)</span>
                    <span className="text-[10px] text-slate-500">Bobot: 20 Poin</span>
                  </div>
                  <p className="text-xs text-slate-200 mt-1">
                    Berapakah nilai <span className="font-mono text-teal-300 font-bold">x</span> yang memenuhi persamaan: <span className="font-mono bg-slate-900 px-2 py-0.5 rounded text-white font-semibold">2³ × 2⁴ = 2ˣ</span> ?
                  </p>
                  <input 
                    type="number" 
                    value={lkpdAnswers.q1}
                    disabled={lkpdSubmitted}
                    onChange={(e) => setLkpdAnswers({ ...lkpdAnswers, q1: e.target.value })}
                    placeholder="Tuliskan angka jawaban saja..."
                    className="mt-2 bg-slate-900 border border-slate-700 rounded p-1.5 text-xs text-white w-full max-w-xs focus:outline-none focus:ring-1 focus:ring-teal-400"
                  />
                </div>

                {/* Q2 */}
                <div className="bg-slate-950/80 p-3.5 rounded-lg border border-slate-800 hover:border-slate-700 transition-all">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-teal-400">Pertanyaan 2 (Sifat Perpangkatan)</span>
                    <span className="text-[10px] text-slate-500">Bobot: 20 Poin</span>
                  </div>
                  <p className="text-xs text-slate-200 mt-1">
                    Sederhanakan bentuk <span className="font-mono bg-slate-900 px-2 py-0.5 rounded text-white font-semibold">(3²)³</span> menjadi <span className="font-mono text-teal-300 font-bold">3ʸ</span>. Berapakah nilai <span className="font-mono text-teal-300 font-bold">y</span>?
                  </p>
                  <input 
                    type="number" 
                    value={lkpdAnswers.q2}
                    disabled={lkpdSubmitted}
                    onChange={(e) => setLkpdAnswers({ ...lkpdAnswers, q2: e.target.value })}
                    placeholder="Tuliskan angka jawaban saja..."
                    className="mt-2 bg-slate-900 border border-slate-700 rounded p-1.5 text-xs text-white w-full max-w-xs focus:outline-none focus:ring-1 focus:ring-teal-400"
                  />
                </div>

                {/* Q3 */}
                <div className="bg-slate-950/80 p-3.5 rounded-lg border border-slate-800 hover:border-slate-700 transition-all">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-teal-400">Pertanyaan 3 (Sifat Pembagian)</span>
                    <span className="text-[10px] text-slate-500">Bobot: 20 Poin</span>
                  </div>
                  <p className="text-xs text-slate-200 mt-1">
                    Berapakah hasil nilai desimal/angka bulat dari: <span className="font-mono bg-slate-900 px-2 py-0.5 rounded text-white font-semibold">5⁵ / 5³</span> ?
                  </p>
                  <input 
                    type="number" 
                    value={lkpdAnswers.q3}
                    disabled={lkpdSubmitted}
                    onChange={(e) => setLkpdAnswers({ ...lkpdAnswers, q3: e.target.value })}
                    placeholder="Tuliskan angka jawaban saja..."
                    className="mt-2 bg-slate-900 border border-slate-700 rounded p-1.5 text-xs text-white w-full max-w-xs focus:outline-none focus:ring-1 focus:ring-teal-400"
                  />
                </div>

                {/* Q4 */}
                <div className="bg-slate-950/80 p-3.5 rounded-lg border border-slate-800 hover:border-slate-700 transition-all">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-teal-400">Pertanyaan 4 (Sifat Pangkat Nol)</span>
                    <span className="text-[10px] text-slate-500">Bobot: 20 Poin</span>
                  </div>
                  <p className="text-xs text-slate-200 mt-1">
                    Berapakah hasil akhir dari <span className="font-mono bg-slate-900 px-2 py-0.5 rounded text-white font-semibold">4⁰</span> ?
                  </p>
                  <input 
                    type="number" 
                    value={lkpdAnswers.q4}
                    disabled={lkpdSubmitted}
                    onChange={(e) => setLkpdAnswers({ ...lkpdAnswers, q4: e.target.value })}
                    placeholder="Tuliskan angka jawaban saja..."
                    className="mt-2 bg-slate-900 border border-slate-700 rounded p-1.5 text-xs text-white w-full max-w-xs focus:outline-none focus:ring-1 focus:ring-teal-400"
                  />
                </div>

                {/* Q5 */}
                <div className="bg-slate-950/80 p-3.5 rounded-lg border border-slate-800 hover:border-slate-700 transition-all">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-teal-400">Pertanyaan 5 (Sifat Pangkat Negatif)</span>
                    <span className="text-[10px] text-slate-500">Bobot: 20 Poin</span>
                  </div>
                  <p className="text-xs text-slate-200 mt-1">
                    Berapakah nilai desimal (contoh: 0.5) atau bentuk pecahan (contoh: 1/2) dari <span className="font-mono bg-slate-900 px-2 py-0.5 rounded text-white font-semibold">2⁻²</span> ?
                  </p>
                  <input 
                    type="text" 
                    value={lkpdAnswers.q5}
                    disabled={lkpdSubmitted}
                    onChange={(e) => setLkpdAnswers({ ...lkpdAnswers, q5: e.target.value })}
                    placeholder="Tulis pecahan (1/4) atau desimal (0.25)..."
                    className="mt-2 bg-slate-900 border border-slate-700 rounded p-1.5 text-xs text-white w-full max-w-xs focus:outline-none focus:ring-1 focus:ring-teal-400"
                  />
                </div>

              </div>

              {/* Submit / Reset Section at the bottom */}
              <div className="shrink-0 bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                <span className="text-xs text-slate-400">
                  {lkpdSubmitted 
                    ? `Hasil evaluasi: ${lkpdScore === 100 ? 'Sempurna! Kamu memahami semua sifat eksponen!' : 'Perlu dipelajari lagi, gunakan simulator untuk membantu.'}` 
                    : 'Selesaikan semua soal terlebih dahulu sebelum mengirim.'}
                </span>
                
                {!lkpdSubmitted ? (
                  <button 
                    onClick={checkLkpdAnswers}
                    className="bg-teal-500 hover:bg-teal-600 text-slate-950 text-xs font-extrabold px-6 py-2 rounded-md transition-all shadow-md shadow-teal-500/10"
                  >
                    Kirim Jawaban & Cek Nilai 🚀
                  </button>
                ) : (
                  <button 
                    onClick={handleResetLkpd}
                    className="bg-rose-500 hover:bg-rose-600 text-white text-xs font-extrabold px-6 py-2 rounded-md transition-all"
                  >
                    Ulangi Latihan 🔄
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TAB CONTENT: PENGEMBANG */}
          {activeTab === 'pengembang' && (
            <div className="flex-1 p-6 flex flex-col justify-between overflow-hidden">
              <div className="mb-2">
                <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                  <span className="text-teal-400">👨‍💻</span> Informasi Pengembang & Landasan Pedagogis
                </h2>
                <p className="text-xs text-slate-400">Informasi di balik perancangan aplikasi laboratorium interaktif eksponen.</p>
              </div>

              <div className="grid grid-cols-12 gap-5 flex-1 my-auto overflow-hidden">
                {/* Developer Profile Card */}
                <div className="col-span-5 bg-slate-950/80 rounded-lg p-5 border border-slate-800 flex flex-col items-center justify-center text-center">
                  
                  {/* Foto Profil Pengembang dengan teknik Frame Putih & Neon Ring Glow */}
                  <div className="relative w-28 h-28 mb-3 group">
                    {/* Ring pendar neon di latar belakang */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-teal-400 to-emerald-400 rounded-full blur-md opacity-80 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
                    
                    {/* Wadah foto lingkaran utama dengan warna dasar putih */}
                    <div className="absolute inset-1 bg-white rounded-full overflow-hidden border-2 border-slate-950 flex items-center justify-center shadow-inner">
                      <img 
                        src="WhatsApp Image 2026-06-15 at 08.44.46.jpeg" 
                        alt="Yuliana Andriani" 
                        className="w-full h-full object-cover scale-110 translate-y-1 select-none"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.parentNode.innerHTML = '<span class="text-slate-800 font-black text-2xl">YA</span>';
                        }}
                      />
                    </div>
                    {/* Lencana status online aktif kecil */}
                    <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-900 rounded-full flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white tracking-wide">Yuliana Andriani</h3>
                  <span className="text-[11px] text-teal-400 font-medium">Pengembang Media Edukasi Interaktif</span>
                  
                  <div className="h-px bg-slate-800 w-full my-3" />
                  
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Berkomitmen untuk menghadirkan visualisasi konsep abstrak matematika yang intuitif, ramah siswa, dan bermakna.
                  </p>
                </div>

                {/* Pedagogical Design Card */}
                <div className="col-span-7 bg-slate-950/80 rounded-lg p-5 border border-slate-800 flex flex-col justify-center">
                  <h3 className="text-sm font-bold text-teal-300 mb-2">Pendekatan Pembelajaran (TPACK & Konseptual)</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    Aplikasi ini dirancang dengan pendekatan <strong>Contextual Teaching and Learning (CTL)</strong> untuk membantu siswa memahami <em>mengapa</em> sifat eksponen itu ada, bukan sekadar menghafal rumus.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-900 p-2 rounded border border-slate-800">
                      <span className="text-xs font-bold text-teal-400 block">Visualisasi Konseptual</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">Memecah pangkat menjadi barisan operasi perkalian berulang sesungguhnya.</p>
                    </div>
                    <div className="bg-slate-900 p-2 rounded border border-slate-800">
                      <span className="text-xs font-bold text-teal-400 block">Umpan Balik Instan</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">LKPD terintegrasi memberikan konfirmasi skor secara langsung disertai efek suara.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Version & Metadata */}
              <div className="bg-slate-900 p-2.5 rounded-lg text-center text-xs text-slate-500 border border-slate-800">
                Versi Aplikasi: <strong>1.2.0 (Stable-Prod)</strong> • Berjalan di semua perangkat modern (Laptop, Tablet, Chromebook, HP) • Desain Full Screen 16:9
              </div>
            </div>
          )}

        </div>
      </main>

      {/* FOOTER BAR (CREDIT & LICENSE) */}
      <footer className="h-8 bg-slate-900 border-t border-slate-800 flex items-center justify-between px-6 text-[10px] text-slate-500 shrink-0">
        <span>© 2026 Lab Maya Interaktif Eksponen. Hak Cipta Dilindungi.</span>
        <span>Dirancang khusus untuk mendukung Program Kurikulum Merdeka Fase E</span>
      </footer>

    </div>
  );
}