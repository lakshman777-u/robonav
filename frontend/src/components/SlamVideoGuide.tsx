import { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, RotateCcw, Video, Scan, Gamepad2, 
  Flag, Compass, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Layers,
  Volume2, VolumeX, Cpu, Sliders, CheckCircle2, Scale, Disc, 
  Sparkles, Info, ShieldAlert, MapPin, Zap
} from 'lucide-react';

export interface EquipmentItem {
  id: number;
  name: string;
  role: string;
  specs: string;
  status: string;
  color: string;
}

export const NECESSARY_EQUIPMENT: EquipmentItem[] = [
  { id: 1, name: 'ESP32 / ESP32-S3 Microcontroller', role: 'Main Robot Controller', specs: '240 MHz Dual-Core, 8MB PSRAM, Wi-Fi & BLE', status: 'REQUIRED', color: '#38bdf8' },
  { id: 2, name: 'YDLIDAR X2 360° Laser Scanner', role: '2D SLAM Mapping & Obstacles', specs: '360° Sweep, 11.9 Hz, 8m Range, /dev/ttyUSB0', status: 'REQUIRED', color: '#ef4444' },
  { id: 3, name: 'L298N Dual H-Bridge Motor Driver', role: 'Wheel Motor Actuation', specs: 'Dual DC Motors, PWM Speed & Direction Control', status: 'REQUIRED', color: '#a855f7' },
  { id: 4, name: 'MPU9250 / MPU6050 6/9-Axis IMU', role: 'Magnetometer, Gyro & Accelerometer', specs: 'Chassis Balance, Tilt & Heading (VCC East)', status: 'REQUIRED', color: '#f59e0b' },
  { id: 5, name: 'Optical Wheel Encoders', role: 'Odometer Speed & Distance', specs: 'Dual Interrupt Pins, v = Δs/Δt Velocity', status: 'REQUIRED', color: '#10b981' },
  { id: 6, name: 'HC-SR04 Ultrasonic Sensor', role: 'Front Proximity Watchdog', specs: '2cm–400cm Detection, Hardware Auto-Brake', status: 'REQUIRED', color: '#06b6d4' },
  { id: 7, name: 'USB / CSI Camera Module', role: 'Live First-Person Video Feed', specs: '640x480 @ 24 FPS, Low Latency Stream', status: 'REQUIRED', color: '#ec4899' },
  { id: 8, name: '11.1V/12V LiPo Battery + 5V Buck', role: 'High-Current Clean Power Bus', specs: 'Separate 12V Motor & 5V Logic Power Rails', status: 'REQUIRED', color: '#eab308' },
  { id: 9, name: 'Host Laptop / Raspberry Pi 5', role: 'ROS 2 SLAM Toolbox & Backend', specs: 'Ubuntu Linux, ROS 2 Humble, FastAPI Hub', status: 'REQUIRED', color: '#3b82f6' },
];

export interface PinConnection {
  component: string;
  pinOnComponent: string;
  esp32Pin: string;
  wireColor: string;
  purpose: string;
}

export const PIN_CONNECTIONS: PinConnection[] = [
  // Motors
  { component: 'L298N Driver', pinOnComponent: 'ENA (Left PWM)', esp32Pin: 'GPIO 25', wireColor: '#a855f7', purpose: 'Left Motor Speed PWM' },
  { component: 'L298N Driver', pinOnComponent: 'IN1', esp32Pin: 'GPIO 26', wireColor: '#a855f7', purpose: 'Left Motor Forward' },
  { component: 'L298N Driver', pinOnComponent: 'IN2', esp32Pin: 'GPIO 27', wireColor: '#a855f7', purpose: 'Left Motor Reverse' },
  { component: 'L298N Driver', pinOnComponent: 'IN3', esp32Pin: 'GPIO 14', wireColor: '#a855f7', purpose: 'Right Motor Forward' },
  { component: 'L298N Driver', pinOnComponent: 'IN4', esp32Pin: 'GPIO 12', wireColor: '#a855f7', purpose: 'Right Motor Reverse' },
  { component: 'L298N Driver', pinOnComponent: 'ENB (Right PWM)', esp32Pin: 'GPIO 13', wireColor: '#a855f7', purpose: 'Right Motor Speed PWM' },
  // Wheel Encoders (Odometer)
  { component: 'Wheel Encoders', pinOnComponent: 'Left Encoder Signal', esp32Pin: 'GPIO 34', wireColor: '#10b981', purpose: 'Odometer Left Wheel Tick Interrupt' },
  { component: 'Wheel Encoders', pinOnComponent: 'Right Encoder Signal', esp32Pin: 'GPIO 35', wireColor: '#10b981', purpose: 'Odometer Right Wheel Tick Interrupt' },
  // IMU MPU9250
  { component: 'MPU9250 IMU', pinOnComponent: 'SDA (Data)', esp32Pin: 'GPIO 21', wireColor: '#f59e0b', purpose: 'I2C Data (Compass, Gyro, Accel)' },
  { component: 'MPU9250 IMU', pinOnComponent: 'SCL (Clock)', esp32Pin: 'GPIO 22', wireColor: '#f59e0b', purpose: 'I2C 400kHz Clock Bus' },
  { component: 'MPU9250 IMU', pinOnComponent: 'VCC / GND', esp32Pin: '3.3V / GND', wireColor: '#ef4444', purpose: 'VCC Mounted Facing East (Robot Right)' },
  // Ultrasonic HC-SR04
  { component: 'HC-SR04 Sonar', pinOnComponent: 'TRIG', esp32Pin: 'GPIO 5', wireColor: '#06b6d4', purpose: '10μs Ultrasound Trigger Pulse' },
  { component: 'HC-SR04 Sonar', pinOnComponent: 'ECHO', esp32Pin: 'GPIO 18', wireColor: '#06b6d4', purpose: '3.3V Divided Echo Return' },
  // YDLIDAR X2
  { component: 'YDLIDAR X2', pinOnComponent: 'USB Serial Data', esp32Pin: '/dev/ttyUSB0', wireColor: '#ef4444', purpose: 'Plugs directly into Host PC / Pi, Facing North' },
];

export interface RoomFlag {
  id: string;
  name: string;
  flagNumber: number;
  label: string;
  color: string;
  x: number;
  y: number;
  desc: string;
}

export const ROOM_FLAGS: RoomFlag[] = [
  { id: 'ROOM-A', name: 'Room A', flagNumber: 1, label: 'Flag A (Room A)', color: '#10b981', x: 80, y: 190, desc: 'Reception & Welcome Hallway' },
  { id: 'ROOM-B', name: 'Room B', flagNumber: 2, label: 'Flag B (Room B)', color: '#06b6d4', x: 190, y: 70, desc: 'Central Conference & Meeting Room' },
  { id: 'ROOM-C', name: 'Room C', flagNumber: 3, label: 'Flag C (Room C)', color: '#a855f7', x: 340, y: 80, desc: 'Robotics Lab & Electronics Testing' },
  { id: 'ROOM-D', name: 'Room D', flagNumber: 4, label: 'Flag D (Room D)', color: '#f59e0b', x: 330, y: 220, desc: 'Kitchen & Dining Lounge' },
];

export const SlamVideoGuide = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [currentTime, setCurrentTime] = useState(0); // 0 to 72 seconds
  const totalDuration = 72;
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [activeChapter, setActiveChapter] = useState(1);
  const [selectedRoomId, setSelectedRoomId] = useState<string>('ROOM-A');
  const [voiceTranscript, setVoiceTranscript] = useState<string>('Welcome to the Autonomous Robot Guide. I will narrate all required equipment, pin connections, LiDAR scans, and Room A through D flag marking step-by-step.');
  const lastSpokenChapterRef = useRef<number>(0);

  // Chapters Definition (12s each = 72s total)
  const chapters = [
    { 
      id: 1, 
      start: 0, 
      end: 12, 
      title: '1. Necessary Equipment & Parts', 
      icon: Cpu, 
      narration: 'Chapter 1: Necessary Equipment. You will need an ESP32 or ESP32-S3 microcontroller, a YDLIDAR X2 laser scanner, an L298N motor driver, an MPU9250 nine-axis sensor for magnetometer, gyroscope and accelerometer, optical wheel encoders for odometer speed, an ultrasonic sensor, a USB camera, and a 12-volt battery.' 
    },
    { 
      id: 2, 
      start: 12, 
      end: 24, 
      title: '2. Pin Connections & Wiring', 
      icon: Sliders, 
      narration: 'Chapter 2: Pin Connections. Connect motor pins to GPIO 25, 26, 27 on the left and GPIO 14, 12, 13 on the right. Wire optical wheel encoders to GPIO 34 and 35 for odometer feedback. Connect the MPU9250 IMU to I2C pins GPIO 21 and 22 with VCC facing East. Plug the YDLIDAR X2 into your host USB port at dev ttyUSB0 facing North.' 
    },
    { 
      id: 3, 
      start: 24, 
      end: 36, 
      title: '3. LiDAR Scans & Non-Overlapping Walls', 
      icon: Scan, 
      narration: 'Chapter 3: LiDAR Scans and Non-Overlapping Walls. The YDLIDAR pulses 360 rays at 11.9 Hertz across the scan topic. Walls do not overlap because all points are anchored to a fixed physical world coordinate frame at origin minus 15, minus 15 meters. As the robot moves, existing walls stay locked in place.' 
    },
    { 
      id: 4, 
      start: 36, 
      end: 48, 
      title: '4. Marking Flags: Room A, B, C, D', 
      icon: Flag, 
      narration: 'Chapter 4: Marking Flags for Room A, Room B, Room C, and Room D. You can mark flags in two ways: first, click directly on the 2D SLAM coordinate map to place the flag. Second, drive the robot manually to the room door using W, S, A, D controls, and click Fix Flag at Robot Position. Each flag registers with exact coordinates.' 
    },
    { 
      id: 5, 
      start: 48, 
      end: 60, 
      title: '5. Speed & Balance Stabilization', 
      icon: Scale, 
      narration: 'Chapter 5: Robot Speed and Balance. The wheel encoders measure linear speed as delta s over delta t, shown on your speedometer in meters per second. Meanwhile, the accelerometer and gyroscope continuously monitor chassis pitch and roll to maintain balance on inclines and prevent tipping.' 
    },
    { 
      id: 6, 
      start: 60, 
      end: 72, 
      title: '6. Autonomous Nav & Master Order', 
      icon: Compass, 
      narration: 'Chapter 6: Navigation and Master Order. Click any room button to dispatch the robot. The A-star planner generates a cyan path ribbon around obstacles. Upon arrival, the robot waits for 5 minutes before auto-docking home. Follow the five-step order: Start Mapping, Pause, Stop Mapping, Save Map, and Clear Map.' 
    },
  ];

  // Voice Narration Function (Web Speech API)
  const speakText = (text: string) => {
    if (!voiceEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0 * playbackSpeed;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch {}
  };

  // Synchronize Voice Assistant with Chapters
  useEffect(() => {
    const ch = chapters.find(c => currentTime >= c.start && currentTime < c.end) || chapters[0];
    if (ch.id !== activeChapter) {
      setActiveChapter(ch.id);
      setVoiceTranscript(ch.narration);
      if (voiceEnabled && ch.id !== lastSpokenChapterRef.current) {
        lastSpokenChapterRef.current = ch.id;
        speakText(ch.narration);
      }
    }
  }, [currentTime, voiceEnabled, activeChapter, playbackSpeed]);

  // Animation Loop for 60 FPS Canvas
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (isPlaying) {
        setCurrentTime(prev => {
          const next = prev + dt * playbackSpeed;
          return next >= totalDuration ? 0 : next;
        });
      }

      drawGuideCanvas();
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed, activeChapter, selectedRoomId]);

  // Jump to Chapter Helper
  const jumpToChapter = (chId: number) => {
    const ch = chapters.find(c => c.id === chId);
    if (ch) {
      setCurrentTime(ch.start);
      setIsPlaying(true);
      setActiveChapter(ch.id);
      setVoiceTranscript(ch.narration);
      lastSpokenChapterRef.current = ch.id;
      if (voiceEnabled) {
        speakText(ch.narration);
      }
    }
  };

  // Replay Current Audio
  const handleReplayVoice = () => {
    const ch = chapters.find(c => c.id === activeChapter) || chapters[0];
    speakText(ch.narration);
  };

  // Canvas Drawing Engine
  const drawGuideCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Background: Calm Cool-Eyes Slate (#070b14)
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, w, h);

    // Subtle Grid Lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Top Header on Canvas
    const ch = chapters.find(c => c.id === activeChapter) || chapters[0];
    ctx.fillStyle = 'rgba(11, 18, 32, 0.9)';
    ctx.fillRect(15, 12, w - 30, 42);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(15, 12, w - 30, 42);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 13px monospace';
    ctx.fillText(`STAGE ${ch.id} / 6: ${ch.title.toUpperCase()}`, 28, 37);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px monospace';
    ctx.fillText(`${currentTime.toFixed(1)}s / ${totalDuration}s`, w - 120, 37);

    // Render Canvas based on Active Chapter
    switch (activeChapter) {
      case 1:
        drawChapter1Equipment(ctx, w, h);
        break;
      case 2:
        drawChapter2PinConnections(ctx, w, h);
        break;
      case 3:
        drawChapter3LidarAndWalls(ctx, w, h);
        break;
      case 4:
        drawChapter4RoomFlags(ctx, w, h);
        break;
      case 5:
        drawChapter5SpeedAndBalance(ctx, w, h);
        break;
      case 6:
        drawChapter6AutonomousNav(ctx, w, h);
        break;
      default:
        drawChapter1Equipment(ctx, w, h);
    }
  };

  // Chapter 1: Necessary Equipment Display
  const drawChapter1Equipment = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.save();

    // Central Robot Chassis Wireframe
    const cx = w * 0.32;
    const cy = h * 0.54;

    // Robot Puck Body
    ctx.beginPath();
    ctx.arc(cx, cy, 55, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Wheels
    ctx.fillStyle = '#10b981';
    ctx.fillRect(cx - 68, cy - 25, 10, 50); // Left Wheel
    ctx.fillRect(cx + 58, cy - 25, 10, 50); // Right Wheel

    // LiDAR on top
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#ef4444';
    ctx.fill();
    ctx.strokeStyle = '#fca5a5';
    ctx.lineWidth = 2;
    ctx.stroke();

    // North Indicator Arrow
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 10);
    ctx.lineTo(cx, cy - 40);
    ctx.lineTo(cx - 5, cy - 32);
    ctx.moveTo(cx, cy - 40);
    ctx.lineTo(cx + 5, cy - 32);
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('▲ NORTH', cx - 22, cy - 46);

    // Equipment Labels Box on the Right
    const startX = w * 0.54;
    let startY = 75;

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('NECESSARY HARDWARE CHECKLIST:', startX, startY);
    startY += 20;

    NECESSARY_EQUIPMENT.slice(0, 7).forEach((eq, idx) => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
      ctx.fillRect(startX, startY - 14, w * 0.42, 24);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.strokeRect(startX, startY - 14, w * 0.42, 24);

      ctx.fillStyle = eq.color;
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`✓ ${eq.name}`, startX + 8, startY + 2);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '9px monospace';
      ctx.fillText(eq.role, startX + 18, startY + 16);

      startY += 30;
    });

    ctx.restore();
  };

  // Chapter 2: Pin Connections Diagram
  const drawChapter2PinConnections = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.save();

    // Central ESP32 Chip Illustration
    const espX = w * 0.28;
    const espY = h * 0.52;
    const espW = 110;
    const espH = 160;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(espX - espW/2, espY - espH/2, espW, espH);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(espX - espW/2, espY - espH/2, espW, espH);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('ESP32-S3', espX - 30, espY - 45);

    ctx.fillStyle = '#38bdf8';
    ctx.font = '9px monospace';
    ctx.fillText('DUAL CORE', espX - 28, espY - 30);
    ctx.fillText('240 MHz', espX - 22, espY - 15);

    // Pin List on Right
    const listX = w * 0.50;
    let listY = 75;

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('PIN CONNECTIONS & WIRING ARCHITECTURE:', listX, listY);
    listY += 20;

    PIN_CONNECTIONS.slice(0, 7).forEach((pin) => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(listX, listY - 14, w * 0.46, 24);
      ctx.strokeStyle = `${pin.wireColor}50`;
      ctx.strokeRect(listX, listY - 14, w * 0.46, 24);

      // Colored Indicator Dot
      ctx.fillStyle = pin.wireColor;
      ctx.beginPath();
      ctx.arc(listX + 12, listY - 2, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(`${pin.component}: ${pin.pinOnComponent}`, listX + 24, listY + 1);

      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`➔ ${pin.esp32Pin}`, listX + 220, listY + 1);

      listY += 29;
    });

    ctx.restore();
  };

  // Chapter 3: LiDAR Scans & Non-overlapping 2D Map
  const drawChapter3LidarAndWalls = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.save();

    // Map Outer Border Box (Fixed World Frame)
    const mapX = 40;
    const mapY = 70;
    const mapW = w - 80;
    const mapH = h - 90;

    ctx.fillStyle = '#06080e';
    ctx.fillRect(mapX, mapY, mapW, mapH);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.strokeRect(mapX, mapY, mapW, mapH);

    // Interior Partition Walls (Red Lines)
    ctx.beginPath();
    // Wall 1
    ctx.moveTo(mapX + 180, mapY);
    ctx.lineTo(mapX + 180, mapY + 120);
    // Wall 2
    ctx.moveTo(mapX + 180, mapY + 180);
    ctx.lineTo(mapX + 180, mapY + mapH);
    // Horizontal Wall
    ctx.moveTo(mapX, mapY + 150);
    ctx.lineTo(mapX + 180, mapY + 150);
    // East Wall
    ctx.moveTo(mapX + 360, mapY + 80);
    ctx.lineTo(mapX + 360, mapY + mapH);
    ctx.stroke();

    // Robot Position in Fixed World Coordinates
    const rx = mapX + 100 + Math.sin(currentTime * 0.8) * 40;
    const ry = mapY + 80 + Math.cos(currentTime * 0.8) * 30;

    // 360° Laser Scan Rays with Glowing Reflection Dots
    const numRays = 36;
    for (let i = 0; i < numRays; i++) {
      const angle = (i * Math.PI * 2) / numRays + currentTime * 2.5;
      const rayLen = 50 + Math.abs(Math.sin(angle * 3 + currentTime)) * 40;
      const hitX = rx + Math.cos(angle) * rayLen;
      const hitY = ry + Math.sin(angle) * rayLen;

      ctx.strokeStyle = 'rgba(239, 68, 68, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(hitX, hitY);
      ctx.stroke();

      // Glowing hit dot
      ctx.fillStyle = '#ff2222';
      ctx.beginPath();
      ctx.arc(hitX, hitY, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Robot Puck
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(rx, ry, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Fixed World Frame Banner
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(mapX + 15, mapY + 15, 320, 48);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
    ctx.strokeRect(mapX + 15, mapY + 15, 320, 48);

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 11px monospace';
    ctx.fillText('FIXED WORLD FRAME: ORIGIN (-15, -15)m', mapX + 25, mapY + 34);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px monospace';
    ctx.fillText('Zero wall drift • No duplicate overlapping lines', mapX + 25, mapY + 49);

    ctx.restore();
  };

  // Chapter 4: Marking Flags (Room A, Room B, Room C, Room D)
  const drawChapter4RoomFlags = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.save();

    const mapX = 40;
    const mapY = 70;
    const mapW = w - 80;
    const mapH = h - 90;

    // Floor Plan
    ctx.fillStyle = '#090d16';
    ctx.fillRect(mapX, mapY, mapW, mapH);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(mapX, mapY, mapW, mapH);

    // Partition walls
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(mapX + mapW * 0.45, mapY);
    ctx.lineTo(mapX + mapW * 0.45, mapY + mapH * 0.4);
    ctx.moveTo(mapX + mapW * 0.45, mapY + mapH * 0.6);
    ctx.lineTo(mapX + mapW * 0.45, mapY + mapH);
    ctx.moveTo(mapX, mapY + mapH * 0.5);
    ctx.lineTo(mapX + mapW * 0.45, mapY + mapH * 0.5);
    ctx.stroke();

    // Draw Room A, B, C, D Flags with Visual Markers
    ROOM_FLAGS.forEach((room) => {
      const rx = mapX + (room.x / 420) * mapW;
      const ry = mapY + (room.y / 280) * mapH;

      // Flag Pin Marker
      ctx.fillStyle = room.color;
      ctx.beginPath();
      ctx.arc(rx, ry, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Flag Label Banner
      ctx.fillStyle = 'rgba(11, 18, 32, 0.85)';
      ctx.fillRect(rx - 45, ry - 32, 90, 20);
      ctx.strokeStyle = room.color;
      ctx.lineWidth = 1;
      ctx.strokeRect(rx - 45, ry - 32, 90, 20);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px monospace';
      ctx.fillText(room.name, rx - 35, ry - 18);
    });

    // Instructions Box on Bottom-Left
    ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
    ctx.fillRect(mapX + 15, mapY + mapH - 75, 420, 60);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.strokeRect(mapX + 15, mapY + mapH - 75, 420, 60);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 11px monospace';
    ctx.fillText('HOW TO MARK ROOM A, B, C, D FLAGS:', mapX + 25, mapY + mapH - 55);

    ctx.fillStyle = '#ffffff';
    ctx.font = '10px monospace';
    ctx.fillText('METHOD 1: Click directly on the 2D grid to place flag', mapX + 25, mapY + mapH - 38);
    ctx.fillText('METHOD 2: Drive robot to room door & click "Set Flag at Robot"', mapX + 25, mapY + mapH - 22);

    ctx.restore();
  };

  // Chapter 5: Speed & Balance Stabilization
  const drawChapter5SpeedAndBalance = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.save();

    // Left: Speedometer Gauge Simulation
    const dialX = w * 0.28;
    const dialY = h * 0.54;

    ctx.beginPath();
    ctx.arc(dialX, dialY, 65, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.stroke();

    const simSpeed = 0.35 + Math.sin(currentTime * 2) * 0.15;
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px monospace';
    ctx.fillText(`${simSpeed.toFixed(2)}`, dialX - 28, dialY + 5);

    ctx.fillStyle = '#38bdf8';
    ctx.font = '10px monospace';
    ctx.fillText('M / S', dialX - 15, dialY + 22);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '9px monospace';
    ctx.fillText('ODOMETER VELOCITY', dialX - 50, dialY + 45);

    // Right: Chassis Incline & Balance Level Simulation
    const balX = w * 0.65;
    const balY = h * 0.54;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(balX - 140, balY - 70, 280, 140);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.strokeRect(balX - 140, balY - 70, 280, 140);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('CHASSIS BALANCE STABILIZATION', balX - 120, balY - 45);

    // Artificial Horizon / Tilt Bar
    const tiltAngle = Math.sin(currentTime * 1.5) * 4;
    ctx.save();
    ctx.translate(balX, balY);
    ctx.rotate((tiltAngle * Math.PI) / 180);

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-90, 0);
    ctx.lineTo(90, 0);
    ctx.stroke();

    // Center Level Marker
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px monospace';
    ctx.fillText(`PITCH: ${tiltAngle.toFixed(1)}° | ROLL: 0.2°`, balX - 70, balY + 40);
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('✓ GRAVITY VECTOR COMPENSATED (9.81 m/s²)', balX - 125, balY + 58);

    ctx.restore();
  };

  // Chapter 6: Autonomous Navigation & Order
  const drawChapter6AutonomousNav = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.save();

    const mapX = 40;
    const mapY = 70;
    const mapW = w - 80;
    const mapH = h - 90;

    // Floor Plan
    ctx.fillStyle = '#090d16';
    ctx.fillRect(mapX, mapY, mapW, mapH);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(mapX, mapY, mapW, mapH);

    // Home Base
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(mapX + 50, mapY + 60, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px monospace';
    ctx.fillText('HOME (0,0)', mapX + 65, mapY + 64);

    // Room A Target
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(mapX + mapW - 70, mapY + mapH - 60, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText('ROOM A DEST', mapX + mapW - 145, mapY + mapH - 56);

    // A* Path Ribbon (Cyan dashed line)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.moveTo(mapX + 50, mapY + 60);
    ctx.lineTo(mapX + mapW * 0.4, mapY + 60);
    ctx.lineTo(mapX + mapW * 0.4, mapY + mapH - 60);
    ctx.lineTo(mapX + mapW - 70, mapY + mapH - 60);
    ctx.stroke();
    ctx.setLineDash([]);

    // 5-Step Order Box
    ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
    ctx.fillRect(mapX + 20, mapY + 100, 360, 100);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.strokeRect(mapX + 20, mapY + 100, 360, 100);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 11px monospace';
    ctx.fillText('THE 5-STEP OPERATIONAL ORDER:', mapX + 32, mapY + 120);

    ctx.fillStyle = '#ffffff';
    ctx.font = '10px monospace';
    ctx.fillText('1. START MAPPING  -> Initialize SLAM & odometry', mapX + 32, mapY + 138);
    ctx.fillText('2. PAUSE          -> Freeze walls for inspection', mapX + 32, mapY + 154);
    ctx.fillText('3. STOP MAPPING   -> Conclude room exploration', mapX + 32, mapY + 170);
    ctx.fillText('4. SAVE MAP       -> Freeze & commit to SQLite DB', mapX + 32, mapY + 186);

    ctx.restore();
  };

  return (
    <div className="glass-panel border border-cyan-500/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col font-sans">
      {/* 1. Top Control Bar with Voice Assistant Unmute/Toggle */}
      <div className="bg-[#0a0f1d] border-b border-cyan-500/15 px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-cyan-500/20 text-cyan-400 rounded-2xl border border-cyan-500/30">
            <Video size={22} />
          </div>
          <div>
            <h3 className="font-black text-white text-base tracking-wide flex items-center gap-2">
              <span>Interactive 2D SLAM Video Guide with Voice Assistant</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono font-bold">
                60 FPS
              </span>
            </h3>
            <p className="text-xs text-gray-400 font-mono">
              Equipment Checklist • Pin Connections • LiDAR Scans • Room A, B, C, D Flags • Speed & Balance
            </p>
          </div>
        </div>

        {/* Voice Assistant Controls */}
        <div className="flex items-center gap-2 font-mono">
          <button
            onClick={() => {
              const next = !voiceEnabled;
              setVoiceEnabled(next);
              if (next) {
                const ch = chapters.find(c => c.id === activeChapter) || chapters[0];
                speakText(ch.narration);
              } else if (typeof window !== 'undefined' && window.speechSynthesis) {
                window.speechSynthesis.cancel();
              }
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-md ${
              voiceEnabled 
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-[0_0_15px_rgba(6,182,212,0.3)]' 
                : 'bg-slate-900 border border-white/10 text-gray-400 hover:text-white'
            }`}
          >
            {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span>{voiceEnabled ? 'Voice Assistant ON' : 'Voice Assistant Muted'}</span>
          </button>

          <button
            onClick={handleReplayVoice}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-gray-300 transition-colors"
            title="Replay Audio Narration"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      {/* 2. Main 60 FPS HTML5 Video Canvas */}
      <div className="relative bg-[#070b14] flex items-center justify-center p-3 sm:p-5">
        <canvas
          ref={canvasRef}
          width={880}
          height={440}
          className="w-full h-auto max-h-[480px] aspect-[2/1] object-contain rounded-2xl border border-cyan-500/15 shadow-inner"
        />
      </div>

      {/* 3. Live Voice Assistant Speech Transcript Bar */}
      <div className="px-6 py-3 bg-[#0a0f1d] border-t border-cyan-500/15 flex items-center gap-3">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold shrink-0">
          <Sparkles size={16} className="animate-spin-slow" />
          <span>VOICE ASSISTANT:</span>
        </div>
        <div className="text-xs text-gray-200 font-mono italic leading-relaxed truncate">
          "{voiceTranscript}"
        </div>
      </div>

      {/* 4. Timeline Scrubber & Player Controls */}
      <div className="px-6 py-3 bg-[#070b14] border-t border-cyan-500/10 flex flex-col gap-3 font-mono">
        {/* Scrubber Bar */}
        <div 
          className="relative w-full h-2.5 bg-slate-950 rounded-full overflow-hidden cursor-pointer border border-white/10"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            const newT = pct * totalDuration;
            setCurrentTime(newT);
            const targetCh = chapters.find(c => newT >= c.start && newT < c.end) || chapters[0];
            speakText(targetCh.narration);
          }}
        >
          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-75"
            style={{ width: `${(currentTime / totalDuration) * 100}%` }}
          />
        </div>

        {/* Control Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 bg-cyan-500 hover:bg-cyan-400 text-black rounded-xl font-bold transition-all shadow-md"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>

            <button
              onClick={() => {
                setCurrentTime(0);
                setIsPlaying(true);
                speakText(chapters[0].narration);
              }}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-gray-300 rounded-xl border border-white/10 transition-colors"
              title="Restart Tutorial"
            >
              <RotateCcw size={16} />
            </button>

            <span className="text-gray-400 font-bold ml-2">
              {Math.floor(currentTime)}s / {totalDuration}s
            </span>
          </div>

          {/* Direct Chapter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1">
            {chapters.map(c => (
              <button
                key={c.id}
                onClick={() => jumpToChapter(c.id)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all border ${
                  activeChapter === c.id
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                    : 'bg-slate-900/60 text-gray-400 border-white/10 hover:text-white'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>

          {/* Speed Selector */}
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <span>Speed:</span>
            {[1, 1.25, 1.5, 2].map((s) => (
              <button
                key={s}
                onClick={() => setPlaybackSpeed(s)}
                className={`px-2 py-0.5 rounded-lg font-bold transition-colors ${
                  playbackSpeed === s ? 'bg-cyan-500 text-black' : 'bg-slate-900 text-gray-400 hover:text-white'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Interactive Room A, Room B, Room C, Room D Flag Testing Section */}
      <div className="p-6 bg-[#0a0f1d] border-t border-cyan-500/15 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono">
          <div className="flex items-center gap-2">
            <Flag size={18} className="text-cyan-400" />
            <h4 className="text-sm font-black text-white uppercase">
              Interactive Room A, Room B, Room C, Room D Dispatcher
            </h4>
          </div>
          <span className="text-xs text-gray-400">
            Click any room to test autonomous pathing & voice announcement
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono">
          {ROOM_FLAGS.map((room) => (
            <button
              key={room.id}
              onClick={() => {
                setSelectedRoomId(room.id);
                speakText(`Selecting ${room.name}. Robot will calculate collision-free A-star trajectory to coordinates.`);
              }}
              className={`p-3.5 rounded-2xl border text-left transition-all ${
                selectedRoomId === room.id
                  ? 'bg-cyan-500/15 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                  : 'bg-slate-950/70 border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-xs text-white">{room.name}</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: `${room.color}25`, color: room.color }}>
                  Flag {room.flagNumber}
                </span>
              </div>
              <p className="text-[11px] text-gray-400">{room.desc}</p>
              <div className="text-[10px] text-cyan-400 mt-2 font-bold flex items-center gap-1">
                <MapPin size={11} /> Waypoint: ({room.x / 40}m, {room.y / 40}m)
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SlamVideoGuide;
