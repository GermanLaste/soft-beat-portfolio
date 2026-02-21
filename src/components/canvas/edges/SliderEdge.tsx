import { getBezierPath, type EdgeProps } from 'reactflow';

/**
 * * PATRÓN DE DISEÑO: Custom SVG Edge
 * Reemplazamos la línea estática por un grupo de elementos SVG.
 * Un path para el fondo (el riel) y otro para la animación (la energía).
 */
export default function SliderEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
}: EdgeProps) {
  // Calculamos el camino curvo tipo Bezier automáticamente
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      {/* El "Riel": La línea base de color pastel muy suave */}
      <path
        id={id}
        style={style}
        className="react-flow__edge-path stroke-secondary/30 stroke-[4px] fill-none"
        d={edgePath}
        markerEnd={markerEnd}
      />
      
      {/* La "Energía": Una línea punteada que se desplaza */}
      <path
        d={edgePath}
        fill="none"
        strokeWidth={4}
        strokeDasharray="10, 15" // Define el largo de los puntos y el espacio entre ellos
        strokeLinecap="round"
        className="stroke-primary animate-edge-flow" // Clase personalizada de CSS
      />
    </>
  );
}