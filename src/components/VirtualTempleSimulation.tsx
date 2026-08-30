import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Plus, 
  Minus, 
  Compass, 
  Zap, 
  SlidersHorizontal,
  Maximize2,
  Eye,
  AlertCircle
} from 'lucide-react';
import { PilgrimParticle } from '../types';

export const VirtualTempleSimulation: React.FC = () => {
  const { 
    stages, 
    isPlaying, 
    setIsPlaying, 
    simSpeed, 
    setSimSpeed, 
    triggerCrowdSurge, 
    resetSimulation,
    metrics,
    isAiActive,
    toggleAiControl,
    viewMode3D,
    setViewMode3D
  } = useSimulation();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1.0);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Waypoints for pilgrim movement along the temple flow path (Normalized 0-1 coordinates)
  // Stage 0: Outer Entry (bottom plaza)
  // Stage 1: Maha Dwaram Entry Gate
  // Stage 2: Security Checkpoint
  // Stage 3: Serpentine Queue Zone (Q-Complex)
  // Stage 4: Mandapam Holding Area
  // Stage 5: Golden Sanctum Sanctorum (Darshan)
  // Stage 6: Exit Pathway
  const waypoints = [
    { x: 0.50, y: 0.94 }, // 0: Outer Entry start
    { x: 0.50, y: 0.85 }, // 1: Outer Plaza
    { x: 0.50, y: 0.74 }, // 2: Maha Dwaram Entry Gate
    { x: 0.50, y: 0.65 }, // 3: Security screening
    // Queue Zone Serpentine
    { x: 0.42, y: 0.60 }, // 4: Queue turn 1
    { x: 0.58, y: 0.55 }, // 5: Queue turn 2
    { x: 0.42, y: 0.50 }, // 6: Queue turn 3
    { x: 0.58, y: 0.45 }, // 7: Queue turn 4
    // Holding Area Mandapam
    { x: 0.50, y: 0.40 }, // 8: Holding area entry
    { x: 0.45, y: 0.34 }, // 9: Holding area chamber
    { x: 0.55, y: 0.28 }, // 10: Sanctum approach
    // Sanctum Darshan
    { x: 0.50, y: 0.20 }, // 11: Sanctum Sanctorum
    // Exit
    { x: 0.64, y: 0.24 }, // 12: Exit side
    { x: 0.68, y: 0.50 }, // 13: Exit corridor
    { x: 0.70, y: 0.85 }, // 14: Exit complete
  ];

  // Pilgrim particles state in ref for animation frame efficiency
  const particlesRef = useRef<PilgrimParticle[]>([]);

  // Initialize particles
  useEffect(() => {
    const particleCount = 120;
    const initialParticles: PilgrimParticle[] = [];
    const colors = ['#f8fafc', '#fef08a', '#fed7aa', '#fde047', '#fbcfe8', '#e2e8f0'];

    for (let i = 0; i < particleCount; i++) {
      const stageIdx = Math.floor(Math.random() * (waypoints.length - 1));
      const groupSize = (Math.floor(Math.random() * 4) + 1) as 1 | 2 | 3 | 4;
      const progress = Math.random();
      const p1 = waypoints[stageIdx];
      const p2 = waypoints[stageIdx + 1] || waypoints[stageIdx];

      const x = p1.x + (p2.x - p1.x) * progress;
      const y = p1.y + (p2.y - p1.y) * progress;

      initialParticles.push({
        id: i,
        x,
        y,
        targetX: p2.x,
        targetY: p2.y,
        stageIndex: stageIdx,
        groupSize,
        speed: 0.0015 + Math.random() * 0.001,
        progress,
        color: colors[Math.floor(Math.random() * colors.length)],
        stalled: false,
        lane: (Math.random() - 0.5) * 0.02,
      });
    }
    particlesRef.current = initialParticles;
  }, []);

  // Main Canvas Render Loop
  useEffect(() => {
    let animationFrameId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let lastTime = performance.now();

    const render = (time: number) => {
      const deltaTime = (time - lastTime) / 1000;
      lastTime = time;

      const width = canvas.width;
      const height = canvas.height;

      // Clear Canvas
      ctx.clearRect(0, 0, width, height);

      // Save context for pan/zoom & 3D tilt
      ctx.save();
      ctx.translate(width / 2 + panOffset.x, height / 2 + panOffset.y);
      ctx.scale(zoomLevel, zoomLevel);
      if (viewMode3D) {
        // Subtle 2.5D perspective simulation
        ctx.transform(1, 0, -0.04, 0.94, 0, 0);
      }
      ctx.translate(-width / 2, -height / 2);

      // --- 1. Background Ground & Temple Courtyard Stone Pavement ---
      const bgGrad = ctx.createRadialGradient(width * 0.5, height * 0.45, 50, width * 0.5, height * 0.5, width * 0.7);
      bgGrad.addColorStop(0, '#101d3b');
      bgGrad.addColorStop(0.5, '#0a1428');
      bgGrad.addColorStop(1, '#050a16');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Decorative temple grid & granite courtyard tiles
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.06)';
      ctx.lineWidth = 1;
      const gridSize = 32;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Outer Prakaram (Temple Enclosure Walls)
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
      ctx.lineWidth = 3;
      ctx.strokeRect(width * 0.16, height * 0.08, width * 0.68, height * 0.84);

      // Inner Prakaram Wall
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(width * 0.24, height * 0.12, width * 0.52, height * 0.76);

      // --- 2. Temple Architectural Zones & Mandapams ---

      // Zone 1: Golden Sanctum Sanctorum (Ananda Nilayam Vimana) at Top
      const sanctumX = width * 0.5;
      const sanctumY = height * 0.18;
      const sanctumWidth = width * 0.26;
      const sanctumHeight = height * 0.14;

      // Sanctum Base & Golden Glow Aura
      const sanctumAura = ctx.createRadialGradient(sanctumX, sanctumY, 10, sanctumX, sanctumY, sanctumWidth * 0.8);
      sanctumAura.addColorStop(0, 'rgba(251, 191, 36, 0.35)');
      sanctumAura.addColorStop(0.6, 'rgba(217, 119, 6, 0.12)');
      sanctumAura.addColorStop(1, 'transparent');
      ctx.fillStyle = sanctumAura;
      ctx.beginPath();
      ctx.arc(sanctumX, sanctumY, sanctumWidth * 0.8, 0, Math.PI * 2);
      ctx.fill();

      // Bottleneck highlight if Sanctum is bottleneck
      if (metrics.bottleneck.includes('Darshan')) {
        ctx.strokeStyle = isAiActive ? 'rgba(56, 189, 248, 0.6)' : 'rgba(239, 68, 68, 0.75)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(sanctumX - sanctumWidth / 2 - 8, sanctumY - sanctumHeight / 2 - 8, sanctumWidth + 16, sanctumHeight + 16);
        ctx.setLineDash([]);
      }

      // Golden Vimana Building
      const goldGrad = ctx.createLinearGradient(sanctumX - sanctumWidth / 2, sanctumY, sanctumX + sanctumWidth / 2, sanctumY);
      goldGrad.addColorStop(0, '#78350f');
      goldGrad.addColorStop(0.3, '#d97706');
      goldGrad.addColorStop(0.5, '#fbbf24');
      goldGrad.addColorStop(0.7, '#d97706');
      goldGrad.addColorStop(1, '#78350f');

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(sanctumX - sanctumWidth / 2, sanctumY - sanctumHeight / 2, sanctumWidth, sanctumHeight);
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 2;
      ctx.strokeRect(sanctumX - sanctumWidth / 2, sanctumY - sanctumHeight / 2, sanctumWidth, sanctumHeight);

      // Golden Tiered Shikhara / Kalasam
      ctx.fillStyle = goldGrad;
      ctx.beginPath();
      ctx.moveTo(sanctumX - sanctumWidth * 0.35, sanctumY + sanctumHeight * 0.2);
      ctx.lineTo(sanctumX - sanctumWidth * 0.2, sanctumY - sanctumHeight * 0.35);
      ctx.lineTo(sanctumX + sanctumWidth * 0.2, sanctumY - sanctumHeight * 0.35);
      ctx.lineTo(sanctumX + sanctumWidth * 0.35, sanctumY + sanctumHeight * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.stroke();

      // Kalasam Pinnacle
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(sanctumX, sanctumY - sanctumHeight * 0.42, 6, 0, Math.PI * 2);
      ctx.fill();

      // Sanctum Label
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 11px Cinzel, serif';
      ctx.textAlign = 'center';
      ctx.fillText('ANANDA NILAYAM (SANCTUM)', sanctumX, sanctumY + 24);

      // Zone 2: Mandapam Holding Area (Middle Upper)
      const holdX = width * 0.5;
      const holdY = height * 0.36;
      const holdW = width * 0.38;
      const holdH = height * 0.12;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(holdX - holdW / 2, holdY - holdH / 2, holdW, holdH);
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(holdX - holdW / 2, holdY - holdH / 2, holdW, holdH);

      // Pillars in holding mandapam
      ctx.fillStyle = '#d4af37';
      for (let px = holdX - holdW / 2 + 16; px < holdX + holdW / 2; px += 28) {
        ctx.fillRect(px - 2, holdY - holdH / 2 + 6, 4, 6);
        ctx.fillRect(px - 2, holdY + holdH / 2 - 12, 4, 6);
      }
      ctx.fillStyle = 'rgba(226, 232, 240, 0.6)';
      ctx.font = '10px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HOLDING MANDAPAM (COMPARTMENTS)', holdX, holdY - 14);

      // Zone 3: Queue Zone (Serpentine Q-Complex)
      const qX = width * 0.5;
      const qY = height * 0.54;
      const qW = width * 0.44;
      const qH = height * 0.16;

      ctx.fillStyle = 'rgba(10, 18, 34, 0.9)';
      ctx.fillRect(qX - qW / 2, qY - qH / 2, qW, qH);
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
      ctx.strokeRect(qX - qW / 2, qY - qH / 2, qW, qH);

      // Barricade Lines / Zig-Zag lanes
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
      ctx.lineWidth = 1;
      const laneYOffsets = [-24, -8, 8, 24];
      laneYOffsets.forEach((off, idx) => {
        ctx.beginPath();
        if (idx % 2 === 0) {
          ctx.moveTo(qX - qW / 2 + 15, qY + off);
          ctx.lineTo(qX + qW / 2 - 35, qY + off);
        } else {
          ctx.moveTo(qX - qW / 2 + 35, qY + off);
          ctx.lineTo(qX + qW / 2 - 15, qY + off);
        }
        ctx.stroke();
      });
      ctx.fillStyle = 'rgba(226, 232, 240, 0.6)';
      ctx.fillText('SERPENTINE QUEUE COMPLEX', qX, qY - qH / 2 + 14);

      // Zone 4: Security & Bag Scanning Stations
      const secX = width * 0.5;
      const secY = height * 0.66;
      ctx.fillStyle = 'rgba(30, 41, 59, 0.8)';
      ctx.fillRect(secX - 80, secY - 12, 160, 24);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.strokeRect(secX - 80, secY - 12, 160, 24);

      // Laser scanning line animation
      const scanOffset = (Math.sin(time * 0.005) * 0.5 + 0.5) * 160;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.8)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(secX - 80 + scanOffset, secY - 12);
      ctx.lineTo(secX - 80 + scanOffset, secY + 12);
      ctx.stroke();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.8)';
      ctx.font = '9px Outfit, sans-serif';
      ctx.fillText('SECURITY SCAN', secX, secY + 4);

      // Zone 5: Maha Dwaram Entry Gate
      const gateX = width * 0.5;
      const gateY = height * 0.76;
      ctx.fillStyle = '#b45309';
      ctx.fillRect(gateX - 70, gateY - 15, 30, 30);
      ctx.fillRect(gateX + 40, gateY - 15, 30, 30);
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 2;
      ctx.strokeRect(gateX - 70, gateY - 15, 30, 30);
      ctx.strokeRect(gateX + 40, gateY - 15, 30, 30);
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 10px Cinzel, serif';
      ctx.fillText('MAHA DWARAM', gateX, gateY - 20);

      // Zone 6: Outer Circular Plaza (Bottom)
      const outerY = height * 0.89;
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.25)';
      ctx.beginPath();
      ctx.arc(width * 0.5, outerY, width * 0.25, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
      ctx.font = '10px Outfit, sans-serif';
      ctx.fillText('OUTER CONCENTRIC PLAZA', width * 0.5, outerY + 18);

      // --- 3. Flow Pathways (Glowing Guided Paths) ---
      ctx.strokeStyle = isAiActive ? 'rgba(56, 189, 248, 0.35)' : 'rgba(245, 158, 11, 0.35)';
      ctx.lineWidth = 3;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let i = 0; i < waypoints.length; i++) {
        const px = waypoints[i].x * width;
        const py = waypoints[i].y * height;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // --- 4. Render and Update Moving Pilgrims ---
      const particles = particlesRef.current;
      const speedMultiplier = isPlaying ? simSpeed : 0;

      // Adjust density congestion factor: if surge or high queue, pilgrims in Q-complex slow down
      const queueSlowdown = Math.min(0.85, (metrics.currentQueue / 4000) * 0.7);

      particles.forEach((p) => {
        if (isPlaying) {
          let currentSpeed = p.speed * speedMultiplier;
          // In queue zone (stage 3 to 7), speed drops if queue is heavy and AI is not active
          if (p.stageIndex >= 3 && p.stageIndex <= 8 && !isAiActive) {
            currentSpeed *= Math.max(0.15, 1 - queueSlowdown);
          }
          p.progress += currentSpeed;

          if (p.progress >= 1) {
            p.progress = 0;
            p.stageIndex += 1;
            if (p.stageIndex >= waypoints.length - 1) {
              p.stageIndex = 0;
              p.x = waypoints[0].x;
              p.y = waypoints[0].y;
            }
          }

          const wp1 = waypoints[p.stageIndex];
          const wp2 = waypoints[p.stageIndex + 1] || waypoints[p.stageIndex];
          p.x = wp1.x + (wp2.x - wp1.x) * p.progress + p.lane;
          p.y = wp1.y + (wp2.y - wp1.y) * p.progress;
        }

        const screenX = p.x * width;
        const screenY = p.y * height;

        // Draw Pilgrim Avatars (Lightweight groups)
        const groupCount = p.groupSize;
        for (let g = 0; g < groupCount; g++) {
          const offsetX = (g % 2 === 0 ? 0 : 4) * (g === 1 ? -1 : 1);
          const offsetY = (g > 1 ? 4 : 0);
          const px = screenX + offsetX;
          const py = screenY + offsetY;

          // Pilgrim Body / Silhouette
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2); // head
          ctx.fill();

          // Dhoti/Sari clothes
          ctx.fillStyle = g % 2 === 0 ? '#d4af37' : '#e2e8f0';
          ctx.fillRect(px - 1.5, py + 2.2, 3, 4);

          // Subtle shadow
          ctx.fillStyle = 'rgba(0,0,0,0.35)';
          ctx.beginPath();
          ctx.ellipse(px, py + 7, 2.5, 1.2, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, simSpeed, zoomLevel, panOffset, viewMode3D, metrics, isAiActive]);

  // Handle Canvas Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        const container = canvasRef.current.parentElement;
        if (container) {
          canvasRef.current.width = container.clientWidth;
          canvasRef.current.height = container.clientHeight;
        }
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Zoom and Pan Handlers
  const handleZoomIn = () => setZoomLevel(prev => Math.min(2.2, prev + 0.15));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(0.6, prev - 0.15));
  const handleResetView = () => {
    setZoomLevel(1.0);
    setPanOffset({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPanOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  // Status Marker Positions (matched to UI overlay coordinates)
  const markerPositions = [
    {
      id: 'DARSHAN',
      top: '12%',
      left: '12%',
      targetX: '42%',
      targetY: '18%',
      stage: stages.find(s => s.id === 'DARSHAN') || stages[0],
    },
    {
      id: 'HOLDING_AREA',
      top: '25%',
      left: '12%',
      targetX: '38%',
      targetY: '34%',
      stage: stages.find(s => s.id === 'HOLDING_AREA') || stages[1],
    },
    {
      id: 'QUEUE_ZONE',
      top: '39%',
      left: '12%',
      targetX: '36%',
      targetY: '52%',
      stage: stages.find(s => s.id === 'QUEUE_ZONE') || stages[2],
    },
    {
      id: 'SECURITY',
      top: '53%',
      left: '12%',
      targetX: '42%',
      targetY: '66%',
      stage: stages.find(s => s.id === 'SECURITY') || stages[3],
    },
    {
      id: 'ENTRY_GATE',
      top: '67%',
      left: '12%',
      targetX: '44%',
      targetY: '76%',
      stage: stages.find(s => s.id === 'ENTRY_GATE') || stages[4],
    },
    {
      id: 'OUTER_ENTRY',
      top: '80%',
      left: '12%',
      targetX: '45%',
      targetY: '88%',
      stage: stages.find(s => s.id === 'OUTER_ENTRY') || stages[5],
    },
  ];

  return (
    <div className="relative flex-1 h-full min-h-[480px] lg:min-h-[580px] rounded-2xl bg-[#030712] border border-amber-500/25 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.7)] flex flex-col">
      
      {/* Title & Subtitle in Virtual Temple */}
      <div className="absolute top-3 left-4 z-20 pointer-events-none">
        <h2 className="font-cinzel text-base lg:text-lg font-bold text-amber-200 tracking-wider flex items-center gap-2 drop-shadow">
          <span>LIVE PILGRIM FLOW</span>
          <span className="text-[10px] font-outfit uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
            Digital Twin
          </span>
        </h2>
        <p className="text-[11px] text-slate-400 font-outfit">
          Tirumala Temple Flow Simulation (Prototype)
        </p>
      </div>

      {/* 2D / 3D & View Controls (Top Right) */}
      <div className="absolute top-3 right-4 z-20 flex items-center gap-2">
        <div className="bg-[#091329]/90 backdrop-blur-md rounded-xl border border-amber-500/30 p-1 flex items-center gap-1 shadow-lg">
          <button
            id="btn-toggle-2d"
            onClick={() => setViewMode3D(false)}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono-numbers transition cursor-pointer ${
              !viewMode3D
                ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            2D
          </button>
          <button
            id="btn-toggle-3d"
            onClick={() => setViewMode3D(true)}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono-numbers transition cursor-pointer ${
              viewMode3D
                ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            3D
          </button>
        </div>

        {/* Compass Widget */}
        <div className="w-8 h-8 rounded-full bg-[#091329]/90 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-md">
          <Compass className="w-4 h-4 animate-spin-slow" />
        </div>
      </div>

      {/* Floating Zoom & Pan Controls (Right Side) */}
      <div className="absolute right-4 top-20 z-20 flex flex-col gap-1.5 bg-[#091329]/90 backdrop-blur-md rounded-xl border border-amber-500/30 p-1 shadow-lg">
        <button
          id="btn-zoom-in"
          onClick={handleZoomIn}
          className="p-2 rounded-lg text-slate-300 hover:text-amber-300 hover:bg-slate-800 transition cursor-pointer"
          title="Zoom In"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          id="btn-zoom-out"
          onClick={handleZoomOut}
          className="p-2 rounded-lg text-slate-300 hover:text-amber-300 hover:bg-slate-800 transition cursor-pointer"
          title="Zoom Out"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          id="btn-reset-view"
          onClick={handleResetView}
          className="p-2 rounded-lg text-slate-300 hover:text-amber-300 hover:bg-slate-800 transition cursor-pointer"
          title="Reset View"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Main Interactive Canvas */}
      <div
        className="w-full flex-1 relative cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Floating Stage Status Markers (Matching Reference Image) */}
        <div className="absolute inset-0 pointer-events-none hidden md:block">
          {markerPositions.map((pos) => {
            const isBottleneck = pos.stage.id === 'DARSHAN';
            const colorClass = 
              pos.stage.statusColor === 'red'
                ? 'border-red-500/50 bg-red-950/70 text-red-300 shadow-[0_0_12px_rgba(239,68,68,0.25)]'
                : pos.stage.statusColor === 'amber'
                ? 'border-amber-500/50 bg-amber-950/70 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                : 'border-emerald-500/50 bg-emerald-950/70 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.25)]';

            const dotColor =
              pos.stage.statusColor === 'red'
                ? 'bg-red-400'
                : pos.stage.statusColor === 'amber'
                ? 'bg-amber-400'
                : 'bg-emerald-400';

            return (
              <div
                key={pos.id}
                style={{ top: pos.top, left: pos.left }}
                className="absolute transform -translate-y-1/2 pointer-events-auto transition-all duration-300"
              >
                {/* Connecting Dashed Line with Anchor Dot */}
                <div className="flex items-center gap-2">
                  <div className={`px-2.5 py-1.5 rounded-xl border backdrop-blur-md flex flex-col gap-0.5 min-w-[130px] ${colorClass}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-cinzel text-[11px] font-bold tracking-wider text-slate-100">
                        {pos.stage.shortName}
                      </span>
                      {isBottleneck && (
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                      )}
                    </div>
                    <div className="font-mono-numbers text-xs font-bold text-amber-200">
                      {pos.stage.metricValue}
                    </div>
                    <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-300">
                      {pos.stage.densityStatus}
                    </span>
                  </div>

                  {/* Dashed connector line to temple structure */}
                  <div className="hidden xl:flex items-center">
                    <div className="w-12 h-[1.5px] border-b border-dashed border-amber-400/60" />
                    <div className={`w-3 h-3 rounded-full border-2 border-white ${dotColor} shadow-md animate-pulse`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Floating Simulation Control Bar */}
      <div className="w-full bg-[#050b18]/95 backdrop-blur-md border-t border-amber-500/20 px-4 py-2.5 z-20 flex flex-wrap items-center justify-between gap-3 shadow-2xl">
        
        {/* Left: Play/Pause & Status */}
        <div className="flex items-center gap-3">
          <button
            id="btn-play-pause"
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-8 h-8 rounded-full bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 flex items-center justify-center text-amber-300 transition shadow-sm cursor-pointer"
            title={isPlaying ? 'Pause Simulation' : 'Play Simulation'}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>

          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <span className="text-xs font-medium text-slate-200 font-outfit">
              {isPlaying ? 'Simulation Running...' : 'Simulation Paused'}
            </span>
          </div>
        </div>

        {/* Center: Speed Controls */}
        <div className="flex items-center gap-2 bg-[#091329] px-3 py-1 rounded-xl border border-amber-500/20">
          <span className="text-[11px] text-slate-400 font-outfit uppercase">Speed:</span>
          {[0.5, 1.0, 2.0].map((speed) => (
            <button
              key={speed}
              id={`btn-speed-${speed}x`}
              onClick={() => setSimSpeed(speed)}
              className={`px-2 py-0.5 rounded text-xs font-mono-numbers font-semibold transition cursor-pointer ${
                simSpeed === speed
                  ? 'bg-amber-500/30 text-amber-200 border border-amber-400/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {speed}x
            </button>
          ))}
        </div>

        {/* Right: Reset & Quick Surge Actions */}
        <div className="flex items-center gap-2">
          <button
            id="btn-reset-sim"
            onClick={resetSimulation}
            className="px-3 py-1 rounded-lg text-xs text-slate-300 hover:text-amber-200 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-600/40 flex items-center gap-1.5 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            id="btn-bottom-crowd-surge"
            onClick={triggerCrowdSurge}
            className="px-3.5 py-1 rounded-lg text-xs font-bold text-red-200 bg-red-950/70 hover:bg-red-900 border border-red-500/50 flex items-center gap-1.5 shadow-[0_0_12px_rgba(239,68,68,0.25)] transition cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-red-400 animate-pulse" />
            <span>Simulate Surge</span>
          </button>
        </div>

      </div>

    </div>
  );
};
