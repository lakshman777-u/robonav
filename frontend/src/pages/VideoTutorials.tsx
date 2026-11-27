import { useState } from 'react';
import { SlamVideoGuide } from '../components/SlamVideoGuide';
import { Video, Shield, Info, Navigation, Compass, Flag, Sliders, Play, Layers, Cpu, Scale, Disc } from 'lucide-react';

export const VideoTutorials = () => {
  const [activeTab, setActiveTab] = useState<'video' | 'guide'>('video');

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12 font-sans">
      {/* Top Banner with Cool Eyes Aesthetic */}
      <div className="glass-panel border border-cyan-500/20 p-6 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-wider mb-1 font-mono">
            <Video size={16} /> Official 2D SLAM Video Guide with Voice Assistant
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            2D SLAM Mapping, Pin Connections & Room A–D Voice Guide
          </h2>
          <p className="text-sm text-gray-400 mt-1 max-w-3xl">
            Interactive step-by-step tutorial with built-in voice narration: Learn necessary hardware equipment, ESP32 pin connections, LiDAR scans, marking Room A through D flags, speed tracking, and balance stabilization.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex bg-slate-900/80 border border-white/10 p-1.5 rounded-2xl self-stretch md:self-auto font-mono">
          <button
            onClick={() => setActiveTab('video')}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'video' ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-950/50' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Video size={16} /> Interactive Voice Video
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'guide' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/50' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Shield size={16} /> Step-by-Step Manual
          </button>
        </div>
      </div>

      {/* Main Video Guide */}
      <div className="space-y-6">
        <SlamVideoGuide />

        {/* 6 Essential Operational Summary Cards */}
        <div className="glass-panel border border-white/10 p-6 rounded-3xl space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <h4 className="text-lg font-black text-white flex items-center gap-2">
                <Info className="text-cyan-400" size={20} />
                Mastering the Autonomous 2D SLAM & Multi-Room Navigation System
              </h4>
              <p className="text-xs text-gray-400 mt-0.5 font-mono">
                Complete operational guide addressing equipment, wiring, scanning, Room A–D marking, speed & balance.
              </p>
            </div>
            <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              6 STAGES • VOICE ASSISTANT ENABLED
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-mono">
            {/* 1. Necessary Equipment */}
            <div className="p-4 bg-slate-950/70 border border-white/10 rounded-2xl space-y-2 hover:border-cyan-500/40 transition-colors">
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <Cpu size={16} />
                <span>1. NECESSARY EQUIPMENT</span>
              </div>
              <p className="text-gray-300 font-sans text-xs">
                Requires: <strong>ESP32-S3</strong> controller, <strong>YDLIDAR X2</strong> 360° laser, <strong>L298N</strong> motor driver, <strong>MPU9250</strong> 9-axis IMU, optical wheel encoders, ultrasonic sensor, USB camera, and 12V LiPo battery.
              </p>
            </div>

            {/* 2. Pin Connections */}
            <div className="p-4 bg-slate-950/70 border border-white/10 rounded-2xl space-y-2 hover:border-cyan-500/40 transition-colors">
              <div className="flex items-center gap-2 text-purple-400 font-bold">
                <Sliders size={16} />
                <span>2. PIN CONNECTIONS & WIRING</span>
              </div>
              <p className="text-gray-300 font-sans text-xs">
                Motors: <strong>GPIO 25, 26, 27</strong> (Left) & <strong>GPIO 14, 12, 13</strong> (Right). Encoders: <strong>GPIO 34 & 35</strong>. MPU9250 I2C: <strong>GPIO 21 (SDA) & 22 (SCL)</strong> with VCC facing East. LiDAR on <strong>/dev/ttyUSB0</strong>.
              </p>
            </div>

            {/* 3. Non-Overlapping Walls */}
            <div className="p-4 bg-slate-950/70 border border-white/10 rounded-2xl space-y-2 hover:border-cyan-500/40 transition-colors">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <Layers size={16} />
                <span>3. LIDAR & ZERO WALL OVERLAP</span>
              </div>
              <p className="text-gray-300 font-sans text-xs">
                Laser sweeps 360° at 11.9 Hz. Walls do not shift or duplicate because all hits are converted into a fixed physical world frame anchored at origin <code className="text-emerald-300">(-15, -15)m</code>.
              </p>
            </div>

            {/* 4. Marking Flags Room A, B, C, D */}
            <div className="p-4 bg-slate-950/70 border border-white/10 rounded-2xl space-y-2 hover:border-cyan-500/40 transition-colors">
              <div className="flex items-center gap-2 text-amber-400 font-bold">
                <Flag size={16} />
                <span>4. MARKING ROOM A, B, C, D</span>
              </div>
              <p className="text-gray-300 font-sans text-xs">
                Two marking methods: <strong>Method 1</strong>: Click directly on the 2D SLAM grid. <strong>Method 2</strong>: Drive robot to room door with W/S/A/D and click &quot;Set Flag at Robot Position&quot;.
              </p>
            </div>

            {/* 5. Speed & Balance */}
            <div className="p-4 bg-slate-950/70 border border-white/10 rounded-2xl space-y-2 hover:border-cyan-500/40 transition-colors">
              <div className="flex items-center gap-2 text-blue-400 font-bold">
                <Scale size={16} />
                <span>5. SPEED & BALANCE</span>
              </div>
              <p className="text-gray-300 font-sans text-xs">
                Odometer measures linear velocity <code className="text-blue-300">v = Δs/Δt</code>. Accelerometer gravity vector and gyroscope rates actively balance chassis pitch and roll on inclines.
              </p>
            </div>

            {/* 6. Navigation & 5-Step Order */}
            <div className="p-4 bg-slate-950/70 border border-white/10 rounded-2xl space-y-2 hover:border-cyan-500/40 transition-colors">
              <div className="flex items-center gap-2 text-pink-400 font-bold">
                <Navigation size={16} />
                <span>6. AUTONOMOUS NAV & 5 STEPS</span>
              </div>
              <p className="text-gray-300 font-sans text-xs">
                A* path planner generates collision-free ribbon, guides to destination, waits 5 minutes, and auto-docks home. Follow: <strong>1. Start Mapping</strong> → <strong>2. Pause</strong> → <strong>3. Stop</strong> → <strong>4. Save</strong> → <strong>5. Clear</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
