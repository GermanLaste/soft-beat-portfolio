import { useMemo, useCallback } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  useNodesState, 
  useEdgesState,
  ConnectionMode,
  type Node
} from 'reactflow';
import 'reactflow/dist/style.css';
import SliderEdge from './edges/SliderEdge';
import HitCircle from './nodes/HitCircle';
import { initialNodes, initialEdges } from '@/data/portfolioData';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useAudio } from '@/hooks/useAudio'; // <-- 1. Importamos el hook

export default function CanvasBoard() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const resetCombo = usePortfolioStore((state) => state.resetCombo);
  const incrementCombo = usePortfolioStore((state) => state.incrementCombo);
  const setActiveProject = usePortfolioStore((state) => state.setActiveProject);
  const triggerParticleBurst = usePortfolioStore((state) => state.triggerParticleBurst);

  // <-- 2. Inicializamos el sonido apuntando a la carpeta public
  const playHitSound = useAudio('/sounds/hit-sound.mp3', 0.6); 

  const nodeTypes = useMemo(() => ({ hitCircle: HitCircle }), []);
  const edgeTypes = useMemo(() => ({ default: SliderEdge }), []);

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
      
      // <-- 3. Reproducimos el sonido al acertar el clic
      playHitSound(); 
    }
  }, [incrementCombo, setActiveProject, triggerParticleBurst, playHitSound]);

  return (
    <div className="w-full h-full bg-background relative cursor-crosshair">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onPaneClick={handlePaneClick}
        onNodeClick={handleNodeClick}
        connectionMode={ConnectionMode.Loose}
        fitView
        minZoom={0.5}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#E0F2F1" gap={24} size={2} />
        <Controls className="fill-primary border-none shadow-md" showInteractive={false} />
      </ReactFlow>
    </div>
  );
}