// src/components/canvas/CanvasBoard.tsx
import { useMemo, useCallback, useEffect, useState } from 'react';
import ReactFlow, { 
  Background,
  BackgroundVariant,
  useNodesState, 
  useEdgesState,
  type Node
} from 'reactflow';
import { motion } from 'framer-motion';
import 'reactflow/dist/style.css';

import SliderEdge from './edges/SliderEdge';
import HoldNode from './nodes/HoldNode';
import HitCircle from './nodes/HitCircle';
import SliderNode from './nodes/SliderNode';
import DecorativeNode from './nodes/DecorativeNode'; // <-- Importamos el nuevo nodo
import CameraController from './CameraController';

import { initialNodes, initialEdges, projectNodes, projectEdges } from '@/data/portfolioData';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useAudio } from '@/hooks/useAudio';

export default function CanvasBoard() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const incrementCombo = usePortfolioStore((state) => state.incrementCombo);
  const setActiveProject = usePortfolioStore((state) => state.setActiveProject);
  const triggerParticleBurst = usePortfolioStore((state) => state.triggerParticleBurst);
  const isProjectsUnlocked = usePortfolioStore((state) => state.unlockedSections.projects);

  const playHitSound = useAudio('/sounds/hit-sound.mp3', 0.6); 

  // Registramos el DecorativeNode en React Flow
  const nodeTypes = useMemo(() => ({ 
    hitCircle: HitCircle, 
    sliderNode: SliderNode,
    holdNode: HoldNode,
    decorative: DecorativeNode 
  }), []);
  const edgeTypes = useMemo(() => ({ default: SliderEdge }), []);

  // --- LÓGICA DE PARALLAX ---
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    // Desplazamiento sutil (max ~15px) para dar sensación 3D sin marear ni perder elementos
    const x = (e.clientX / window.innerWidth - 0.5) * 15;
    const y = (e.clientY / window.innerHeight - 0.5) * 15;
    setMousePos({ x, y });
  }, []);

  // --- DESBLOQUEO DE PROYECTOS ---
  useEffect(() => {
    if (isProjectsUnlocked) {
      setNodes((nds) => {
        if (nds.find((n) => n.id === 'proj-tubit')) return nds; 
        return [...nds, ...projectNodes];
      });
      setEdges((eds) => {
        if (eds.find((e) => e.id === 'edge-p1')) return eds;
        return [...eds, ...projectEdges];
      });
    }
  }, [isProjectsUnlocked, setNodes, setEdges]);

  // --- GENERADOR DE NODOS DECORATIVOS INFINITOS ---
  // --- GENERADOR DE NODOS DECORATIVOS (GHOST NOTES) ---
  useEffect(() => {
    // Genera un nodo cada 1 segundo exacto (ajusta el ritmo aquí)
    const interval = setInterval(() => {
      setNodes((currentNodes) => {
        const decoNodes = currentNodes.filter((n) => n.type === 'decorative');
        
        // Mantenemos un máximo de 6 en pantalla para que no se vea desordenado
        if (decoNodes.length >= 1) return currentNodes;

        const uniqueId = `deco-${Date.now()}`;
        
        // ÁREA DE JUEGO RESTRINGIDA: Aseguramos que caigan donde la cámara está mirando
        // X: entre -100 y 1300 | Y: entre 50 y 600
        const randomX = Math.floor(Math.random() * 1400) - 100; 
        const randomY = Math.floor(Math.random() * 550) + 50;
        
        // Paleta pastel brillante (Rosa, Menta, Lavanda, Amarillo suave)
        const hitColors = ['#FFD1DC', '#A7FFEB', '#E1BEE7', '#FFF59D'];
        const randomColor = hitColors[Math.floor(Math.random() * hitColors.length)];
        
        // UX: Tamaños clickeables reales (entre 40px y 65px)
        const randomSize = 40 + Math.random() * 25;

        const newNode: Node = {
          id: uniqueId,
          type: 'decorative',
          position: { x: randomX, y: randomY },
          // Colores más fuertes para que se vean bien
          data: { size: randomSize, color: randomColor }, 
          draggable: false,
          selectable: false,
          zIndex: -1 // <--- ESTO ES VITAL: Fuerza al nodo a estar en el fondo
        };

        return [...currentNodes, newNode];
      });
    }, 1000); // 1000ms = 1 beat por segundo

    return () => clearInterval(interval);
  }, [setNodes]);

  const handleNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    const projectId = node.data.projectId;
    // Solo disparamos sonido fuerte y abrimos modal si es un proyecto principal
    if (projectId) {
      incrementCombo();
      setActiveProject(projectId);
      triggerParticleBurst(event.clientX, event.clientY);
      playHitSound(); 
    }
  }, [incrementCombo, setActiveProject, triggerParticleBurst, playHitSound]);

  return (
    <div 
      className="w-full h-full bg-background relative cursor-crosshair overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="w-full h-full"
        animate={{ x: mousePos.x, y: mousePos.y }}
        transition={{ type: "spring", stiffness: 40, damping: 25, mass: 0.5 }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={handleNodeClick}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          
          // --- MAGIA RESPONSIVE ---
          // Esto auto-escala y centra el mapa entero dependiendo del monitor
          fitView
          fitViewOptions={{ padding: 0.15, minZoom: 0.2, maxZoom: 1.2 }}
          
          panOnDrag={false}          
          panOnScroll={false}         
          zoomOnScroll={false}       
          zoomOnPinch={false}        
          zoomOnDoubleClick={false}  
          nodesDraggable={false}     
          nodesConnectable={false}   
          
          proOptions={{ hideAttribution: true }} 
        >
          <CameraController /> 
          
          <Background 
            variant={BackgroundVariant.Dots} 
            gap={24} 
            size={2} 
            color="#334155" 
            style={{ backgroundColor: 'transparent' }} 
          />
        </ReactFlow>
      </motion.div>

      {isProjectsUnlocked && (
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 1.5 }} 
          className="absolute bottom-12 right-12 flex items-center gap-3 text-pink-400 font-bold z-40 pointer-events-none drop-shadow-[0_0_10px_rgba(244,143,177,0.8)]"
        >
          <span className="uppercase tracking-widest text-sm bg-slate-900/80 px-4 py-2 rounded-full border border-pink-400/30 backdrop-blur-sm">
            Selecciona un proyecto
          </span>
        </motion.div>
      )}
    </div>
  );
}