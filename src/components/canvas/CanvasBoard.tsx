import { useMemo, useCallback, useEffect } from 'react';
import ReactFlow, { 
  Background,
  BackgroundVariant,
  Controls, 
  useNodesState, 
  useEdgesState,
  ConnectionMode,
  PanOnScrollMode,
  type Node
} from 'reactflow';
import { motion } from 'framer-motion'; // <-- IMPORTANTE: Importamos framer-motion para la flecha
import 'reactflow/dist/style.css';
import SliderEdge from './edges/SliderEdge';
import HoldNode from './nodes/HoldNode'; // <-- Agrega esta importación
import HitCircle from './nodes/HitCircle';
import SliderNode from './nodes/SliderNode';

import { initialNodes, initialEdges, projectNodes, projectEdges } from '@/data/portfolioData';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useAudio } from '@/hooks/useAudio';

export default function CanvasBoard() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const resetCombo = usePortfolioStore((state) => state.resetCombo);
  const incrementCombo = usePortfolioStore((state) => state.incrementCombo);
  const setActiveProject = usePortfolioStore((state) => state.setActiveProject);
  const triggerParticleBurst = usePortfolioStore((state) => state.triggerParticleBurst);
  const isProjectsUnlocked = usePortfolioStore((state) => state.unlockedSections.projects);

  const playHitSound = useAudio('/sounds/hit-sound.mp3', 0.6); 

  const nodeTypes = useMemo(() => ({ 
    hitCircle: HitCircle, 
    sliderNode: SliderNode,
    holdNode: HoldNode // <-- Lo registramos aquí
  }), []);
  const edgeTypes = useMemo(() => ({ default: SliderEdge }), []);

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

  const handlePaneClick = useCallback(() => {
    resetCombo();
    setActiveProject(null);
  }, [resetCombo, setActiveProject]);

  const handleNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    const projectId = node.data.projectId;
    if (projectId) {
      incrementCombo();
      setActiveProject(projectId);
      triggerParticleBurst(event.clientX, event.clientY);
      playHitSound(); 
    }
  }, [incrementCombo, setActiveProject, triggerParticleBurst, playHitSound]);

  return (
    <div className="w-full h-full bg-background relative cursor-crosshair overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        
        // BLOQUEAMOS LA CÁMARA
        panOnDrag={false}          
        panOnScroll={false}         
        zoomOnScroll={false}       
        zoomOnPinch={false}        
        zoomOnDoubleClick={false}  
        nodesDraggable={false}     
        nodesConnectable={false}   
        
        // TRUCO CINEMÁTICO: Solo enfoca los 3 nodos iniciales al cargar
        fitView                    
        fitViewOptions={{ 
          padding: 0.5, 
          nodes: [{ id: 'sobre-mi' }, { id: 'proyectos-slider' }, { id: 'contacto' }] 
        }} 
        proOptions={{ hideAttribution: true }} 
      >
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={24} 
          size={2} 
          color="#334155" 
          style={{ backgroundColor: 'transparent' }} 
        />
      </ReactFlow>

      {/* --- EL INDICADOR VISUAL PARA IR A LA DERECHA --- */}
      {isProjectsUnlocked && (
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="absolute bottom-12 right-12 flex items-center gap-3 text-pink-400 font-bold z-40 pointer-events-none drop-shadow-[0_0_10px_rgba(244,143,177,0.8)]"
        >
          <span className="uppercase tracking-widest text-sm bg-slate-900/80 px-4 py-2 rounded-full border border-pink-400/30 backdrop-blur-sm">
            Desliza para explorar
          </span>
          <motion.div
            animate={{ x: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="text-4xl"
          >
            »
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}