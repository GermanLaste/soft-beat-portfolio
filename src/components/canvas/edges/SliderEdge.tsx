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
    <>
      {/* Borde exterior translúcido del Slider */}
      <path
        id={`${id}-outer`}
        className="react-flow__edge-path"
        d={edgePath}
        strokeWidth={28}
        stroke="#fbcfe8" /* Tailwind pink-200 */
        strokeOpacity={0.15}
        strokeLinecap="round"
        fill="none"
      />
      
      {/* Relleno interior sólido del Slider */}
      <path
        id={`${id}-inner`}
        d={edgePath}
        strokeWidth={14}
        stroke="#f472b6" /* Tailwind pink-400 */
        strokeOpacity={0.9}
        strokeLinecap="round"
        fill="none"
        style={style}
      />
      
      {/* Línea central punteada y animada indicando el flujo de lectura */}
      <path
        d={edgePath}
        strokeWidth={4}
        stroke="#ffffff"
        strokeOpacity={0.8}
        strokeLinecap="round"
        fill="none"
        strokeDasharray="12 18"
        className="animate-[flow_1s_linear_infinite]"
      />
    </>
  );
}