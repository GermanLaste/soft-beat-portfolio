import { getBezierPath, type EdgeProps } from 'reactflow';

export default function SliderEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
}: EdgeProps) {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <path
      id={id}
      className="react-flow__edge-path"
      d={edgePath}
      strokeWidth={2} /* Bien finito */
      stroke="#cbd5e1" /* Color slate-300, gris clarito */
      strokeOpacity={0.3} /* Casi transparente para que no moleste */
      fill="none"
      strokeLinecap="round"
      strokeDasharray="4 8" /* Esto genera el efecto de "puntitos" separados */
      style={style}
    />
  );
}