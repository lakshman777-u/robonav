import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { 
  LayoutDashboard, Scan, Gamepad2, Navigation as NavIcon, 
  Wifi, ScrollText, Settings as SettingsIcon, LogOut, Video, 
  Sliders, Camera, Compass, Activity, Disc, Scale, RotateCw
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useRobotStatus } from '../hooks/useRobotStatus';
import { useCarTrim } from '../context/CarTrimContext';
import { CarTrimSelector } from '../components/CarTrimSelector';
import { CockpitGauges } from '../components/CockpitGauges';
import { MapCanvas } from '../components/MapCanvas';
import { LiveCamera } from '../components/LiveCamera';
import { HardwareIndicators } from '../components/HardwareIndicators';
import { RobotStatus } from '../components/RobotStatus';
import { ManualControl } from '../components/ManualControl';
import { EmergencyStop } from '../components/EmergencyStop';
import { AutonomousNavigationPanel } from '../components/AutonomousNavigationPanel';
import { DirectionalRobotEyes } from '../components/DirectionalRobotEyes';
import { Mapping } from './Mapping';
import { Settings } from './Settings';
import { RobotConnection } from './RobotConnection';
import { ApiDocs } from './ApiDocs';
import { VideoTutorials } from './VideoTutorials';
import { PaganiSimulatorGame } from './PaganiSimulatorGame';
import { RobotLiveCamera } from './RobotLiveCamera';
import { HardwareConfigPanel } from '../components/HardwareConfigPanel';

const SidebarLink = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => {
  const location = useLocation();
  const { config } = useCarTrim();
  const isActive = location.pathname === to || location.pathname === to + '/';

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 text-xs font-bold ${
        isActive
          ? 'text-white shadow-lg border border-cyan-500/40'
          : 'text-gray-400 hover:bg-slate-900/60 hover:text-white'
      }`}
      style={{
        backgroundColor: isActive ? `${config.primaryColor}20` : undefined,
        borderColor: isActive ? `${config.primaryColor}50` : undefined,
        boxShadow: isActive ? `0 0 16px ${config.primaryColor}25` : undefined
      }}
    >
      <Icon size={17} style={{ color: isActive ? config.primaryColor : undefined }} />
      <span>{label}</span>
    </Link>
  );
};

const DashboardHome = () => {
  const { robotStatus } = useRobotStatus();
  const { config } = useCarTrim();

  const speed = robotStatus?.velocity ?? 0.0;
  const mpu = robotStatus?.mpu9250 || {
    accelerometer: { magnitude: 9.81, tilt: 0.3 },
    gyroscope: { z: 0.0 },
    magnetometer: { heading: 90.0, direction: 'N' },
    orientation: { roll: 0.4, pitch: -0.2 }
  };
  const roll = mpu.orientation?.roll ?? 0.4;
  const pitch = mpu.orientation?.pitch ?? -0.2;
  const isBalanced = Math.abs(roll) < 5.0 && Math.abs(pitch) < 5.0;

  return (
    <div className="space-y-5 pb-8 max-w-7xl mx-auto">
      {/* 1. Hardware Link Indicators */}
      <HardwareIndicators />

      {/* 2. Side-by-Side: Robot Live Camera (Left) & 2D SLAM Map (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left: Robot View Camera */}
        <div className="h-[460px] rounded-2xl overflow-hidden glass-panel border border-cyan-500/20 shadow-xl">
          <LiveCamera />
        </div>

        {/* Right: Live 2D SLAM Map Canvas */}
        <div className="h-[460px] rounded-2xl overflow-hidden glass-panel border border-cyan-500/20 shadow-xl relative">
          <MapCanvas />
        </div>
      </div>

      {/* 3. Center Robot Face & 4/6 Core Telemetry Hub (Robot Eyes, Speed, Balance, Sensors) */}
      <div className="glass-panel p-5 rounded-2xl border border-white/10 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-white/10 gap-2 font-mono">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-sm font-black text-white tracking-wide uppercase">
              Robot Core Intelligence, Eyes & Balance Telemetry
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className={`px-2.5 py-0.5 rounded-full font-bold border ${
              isBalanced 
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' 
                : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
            }`}>
              {isBalanced ? '● CHASSIS BALANCED' : '▲ INCLINE STABILIZING'}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-bold">
              SPEED: {Math.abs(speed).toFixed(2)} M/S
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
          {/* Left: Directional Robot Eye Animation */}
          <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-950/70 border border-white/5 space-y-1">
            <DirectionalRobotEyes
              expression={robotStatus?.oled_expression || 'HAPPY'}
              direction={robotStatus?.direction || 'STOPPED'}
              size="md"
              showLabel={true}
              showOledBezel={true}
            />
          </div>

          {/* Center: Speed, RPM & Chassis Balance Level */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-white/5 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="font-bold text-gray-300 flex items-center gap-1.5">
                <Scale size={14} className="text-cyan-400" />
                SPEED & CHASSIS BALANCE
              </span>
              <span className="text-cyan-300 font-bold">
                Pitch: {pitch.toFixed(1)}° | Roll: {roll.toFixed(1)}°
              </span>
            </div>

            {/* Linear Speed Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-gray-400">
                <span>Forward Velocity:</span>
                <span className="text-white font-bold">{Math.abs(speed).toFixed(2)} m/s ({Math.min(8500, Math.floor(Math.abs(speed) * 17000))} RPM)</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-white/10">
                <div 
                  className="h-full bg-cyan-400 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (Math.abs(speed) / 0.6) * 100)}%` }}
                />
              </div>
            </div>

            {/* Chassis Balance Tilt Level Indicator */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-gray-400">
                <span>Chassis Tilt Stabilization:</span>
                <span className="text-emerald-400 font-bold">{isBalanced ? 'Stable Horizon' : 'Compensating'}</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-white/10 relative">
                <div 
                  className="h-full bg-emerald-400 rounded-full transition-all duration-200"
                  style={{ 
                    width: '30%',
                    marginLeft: `${Math.max(0, Math.min(70, 35 + pitch * 3))}%`
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right: 4 & 6 Components Quick Telemetry Cluster */}
          <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
            {/* Magnetometer */}
            <div className="p-3 rounded-xl bg-slate-950/70 border border-white/5 space-y-1">
              <div className="text-[10px] text-amber-400 font-bold flex items-center gap-1">
                <Compass size={12} /> MAGNETOMETER
              </div>
              <div className="text-sm font-black text-white">
                {mpu.magnetometer?.heading?.toFixed(0) || '90'}° {mpu.magnetometer?.direction || 'N'}
              </div>
              <div className="text-[9px] text-gray-400">VCC East Aligned</div>
            </div>

            {/* Gyroscope */}
            <div className="p-3 rounded-xl bg-slate-950/70 border border-white/5 space-y-1">
              <div className="text-[10px] text-purple-400 font-bold flex items-center gap-1">
                <RotateCw size={12} /> GYROSCOPE
              </div>
              <div className="text-sm font-black text-white">
                {mpu.gyroscope?.z?.toFixed(2) || '0.00'} <span className="text-[9px] text-gray-400">rad/s</span>
              </div>
              <div className="text-[9px] text-gray-400">Drift Compensated</div>
            </div>

            {/* Accelerometer */}
            <div className="p-3 rounded-xl bg-slate-950/70 border border-white/5 space-y-1">
              <div className="text-[10px] text-cyan-400 font-bold flex items-center gap-1">
                <Activity size={12} /> ACCELEROMETER
              </div>
              <div className="text-sm font-black text-white">
                {mpu.accelerometer?.magnitude?.toFixed(2) || '9.81'} <span className="text-[9px] text-gray-400">m/s²</span>
              </div>
              <div className="text-[9px] text-gray-400">Tilt: {mpu.accelerometer?.tilt?.toFixed(1) || '0.3'}°</div>
            </div>

            {/* Odometer */}
            <div className="p-3 rounded-xl bg-slate-950/70 border border-white/5 space-y-1">
              <div className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <Disc size={12} /> ODOMETER
              </div>
              <div className="text-sm font-black text-white">
                {Math.abs(speed).toFixed(2)} <span className="text-[9px] text-gray-400">m/s</span>
              </div>
              <div className="text-[9px] text-gray-400">v = Δs/Δt Active</div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Autonomous Room Navigation & Waypoint Dispatch (Room A, Room B, Room C, Room D) */}
      <AutonomousNavigationPanel />

      {/* 5. House Simulation 3-Timer Banner */}
      <div className="p-4 rounded-2xl glass-panel border border-cyan-500/30 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
            <Gamepad2 size={22} />
          </div>
          <div>
            <div className="text-sm font-black text-white tracking-wide flex items-center gap-2">
              <span>PAGANI ARCHITECTURAL HOUSE SIMULATOR (3-TIMER ACTIVE)</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono font-bold">
                1X / 2X / 3X SPEED • 5 ROOMS
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Mission trip timer, 5-min standby timer, and 3x simulation acceleration with collision avoidance.
            </p>
          </div>
        </div>

        <Link
          to="/admin/simulator-game"
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-black text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] active:scale-95 flex items-center gap-2 font-mono"
        >
          <Gamepad2 size={16} /> Launch House Simulator
        </Link>
      </div>

      {/* 6. Cockpit Gauges & Manual Steering Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <div className="lg:col-span-2">
          <CockpitGauges />
        </div>

        <div className="flex flex-col gap-4">
          <RobotStatus />
          <ManualControl />
          <EmergencyStop />
        </div>
      </div>
    </div>
  );
};

export const AdminDashboard = () => {
  const { logout, isAdmin } = useAuth();
  const { config } = useCarTrim();
  const { robotStatus } = useRobotStatus();

  if (!isAdmin) return <Navigate to="/user" replace />;

  const isBridgeConnected = Boolean(robotStatus?.bridge?.active);
  const isBridgeStreaming = isBridgeConnected && Boolean((robotStatus?.bridge?.scans_published || 0) > 0 || (robotStatus?.bridge?.scan_hz || 0) > 0 || robotStatus?.hardware?.udp_bridge === 'STREAMING');
  const bridgeHz = robotStatus?.bridge?.scan_hz ? robotStatus.bridge.scan_hz.toFixed(1) : '10.0';

  return (
    <div className="h-screen flex text-slate-100 overflow-hidden relative">
      {/* Streamlined Sidebar with Cool Eyes Glassmorphic Styling */}
      <div className="w-64 bg-[#0a0f1d]/90 backdrop-blur-md border-r border-cyan-500/15 flex flex-col z-20 shadow-2xl">
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
              AUTONOMOUS NAV
            </span>
          </div>

          <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
            <span>ROBONAV</span>
            <span
              className="text-[10px] px-2 py-0.5 rounded uppercase font-mono font-black"
              style={{ backgroundColor: `${config.primaryColor}20`, color: config.primaryColor }}
            >
              V12
            </span>
          </h1>

          <div className="text-[10px] text-gray-400 font-mono mt-1">
            {config.name}
          </div>
        </div>

        {/* 9 Essential Channels Only */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <SidebarLink to="/admin" icon={LayoutDashboard} label="Grid Dashboard" />
          <SidebarLink to="/admin/live-camera" icon={Camera} label="Robot View Camera" />
          <SidebarLink to="/admin/mapping" icon={Scan} label="2D SLAM Mapping" />
          <SidebarLink to="/admin/hardware" icon={Sliders} label="Hardware & 4/6 Sensors" />
          <SidebarLink to="/admin/simulator-game" icon={Gamepad2} label="House Simulator (3-Timer)" />
          <SidebarLink to="/admin/connection" icon={Wifi} label="Robot Link" />
          <SidebarLink to="/admin/tutorials" icon={Video} label="Video Guide (Voice)" />
          <SidebarLink to="/admin/settings" icon={SettingsIcon} label="Settings & API Keys" />
          <SidebarLink to="/admin/api-docs" icon={ScrollText} label="API Documentation" />
        </div>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={logout}
            className="flex items-center gap-3 p-3 w-full rounded-xl text-red-400 hover:bg-red-950/40 hover:text-red-300 border border-transparent hover:border-red-800/50 transition-all text-xs font-bold"
          >
            <LogOut size={16} /> <span>Disconnect Pilot</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative z-10">
        {/* Cockpit Top Bar */}
        <div className="h-16 bg-[#0a0f1d]/80 backdrop-blur-md border-b border-cyan-500/15 flex items-center px-6 justify-between shadow-lg z-10">
          {/* Left: Trim Switcher & Video Guides & Game Button */}
          <div className="flex items-center gap-3">
            <CarTrimSelector />

            <Link
              to="/admin/simulator-game"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-600/30 rounded-xl text-xs font-bold transition-all shadow-sm"
            >
              <Gamepad2 size={14} /> 🎮 Play Pagani Sim
            </Link>

            <Link
              to="/admin/tutorials"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-purple-600/20 text-purple-300 border border-purple-600/40 hover:bg-purple-600/30 rounded-xl text-xs font-bold transition-all shadow-sm"
            >
              <Video size={14} /> ▶ Video Guide
            </Link>
          </div>

          {/* Right: Real-time Hardware & UDP Bridge Telemetry */}
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono transition-all ${
              isBridgeStreaming 
                ? 'bg-cyan-950/60 border-cyan-500/50 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.3)]' 
                : isBridgeConnected
                  ? 'bg-sky-950/60 border-sky-500/50 text-sky-300'
                  : 'bg-slate-900 border-white/10 text-gray-400'
            }`}>
              <span className={`w-2 h-2 rounded-full ${
                isBridgeStreaming 
                  ? 'bg-cyan-400 animate-ping' 
                  : isBridgeConnected 
                    ? 'bg-sky-400' 
                    : 'bg-gray-500'
              }`} />
              <span className="font-bold">ROBOT LINK:</span>
              <span className={isBridgeStreaming ? 'text-cyan-300 font-black' : 'text-gray-400'}>
                {isBridgeStreaming ? 'STREAMING' : isBridgeConnected ? 'CONNECTED' : 'STANDBY'}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-xs font-mono text-gray-300">
              <span>SCAN RATE:</span>
              <span className="font-bold text-cyan-300">{bridgeHz} HZ</span>
            </div>
          </div>
        </div>

        {/* Dynamic Route View */}
        <div className="flex-1 p-6 overflow-auto">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/live-camera" element={<RobotLiveCamera />} />
            <Route path="/mapping" element={<Mapping />} />
            <Route path="/hardware" element={<HardwareConfigPanel />} />
            <Route path="/simulator-game" element={<PaganiSimulatorGame />} />
            <Route path="/connection" element={<RobotConnection />} />
            <Route path="/tutorials" element={<VideoTutorials />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/api-docs" element={<ApiDocs />} />

            {/* Seamless Fallbacks for Legacy Sub-Routes */}
            <Route path="/tracking" element={<Navigate to="/admin/mapping" replace />} />
            <Route path="/map" element={<Navigate to="/admin/mapping" replace />} />
            <Route path="/sensor-monitor" element={<Navigate to="/admin/hardware" replace />} />
            <Route path="/sensors" element={<Navigate to="/admin/hardware" replace />} />
            <Route path="/control" element={<Navigate to="/admin" replace />} />
            <Route path="/destinations" element={<Navigate to="/admin/mapping" replace />} />
            <Route path="/navigation" element={<Navigate to="/admin/mapping" replace />} />
            <Route path="/logs" element={<Navigate to="/admin/settings" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};
