import { useMemo, useCallback } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  useNodesState, 
  useEdgesState,
  ConnectionMode,
  type Node // Importamos el tipo Node
} from 'reactflow';
import 'reactflow/dist/style.css';
import SliderEdge from './edges/SliderEdge';
import HitCircle from './nodes/HitCircle';
import { initialNodes, initialEdges } from '@/data/portfolioData';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export default function CanvasBoard() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Extraemos ambas acciones del store
  const resetCombo = usePortfolioStore((state) => state.resetCombo);
  const incrementCombo = usePortfolioStore((state) => state.incrementCombo);
  const setActiveProject = usePortfolioStore((state) => state.setActiveProject);

  const nodeTypes = useMemo(() => ({ hitCircle: HitCircle }), []);
const edgeTypes = useMemo(() => ({
    default: SliderEdge, // Sobrescribimos el cable por defecto
  }), []);
  // Penalización por fallar
  const handlePaneClick = useCallback(() => {
    resetCombo();
    setActiveProject(null);
  }, [resetCombo, setActiveProject]);

  /**
   * * SOLUCIÓN DE ARQUITECTURA: Delegación de Eventos
   * React Flow intercepta este clic de forma segura, garantizando que
   * un arrastre (drag) no dispare accidentalmente la apertura de un proyecto.
   */
  const handleNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    // Leemos el projectId de la data del nodo que React Flow nos devuelve
    const projectId = node.data.projectId;
    if (projectId) {
      incrementCombo();
      setActiveProject(projectId);
    }
  }, [incrementCombo, setActiveProject]);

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
        onNodeClick={handleNodeClick} // <--- Conectamos el nuevo manejador aquí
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