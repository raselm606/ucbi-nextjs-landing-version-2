export default function StakingLineArtwork({ className }) {
  const contours = Array.from({ length: 24 }, (_, index) => {
    const offset = index * 5;
    return `M -35 ${178 + offset} C 65 ${178 + offset}, 85 ${40 + offset}, 190 ${58 + offset} S 318 ${154 + offset}, 405 ${65 + offset} S 500 ${-5 + offset}, 530 ${4 + offset}`;
  });
  const arcs = Array.from({ length: 12 }, (_, index) => {
    const offset = index * 7;
    return `M ${290 + offset} -30 C ${240 + offset} 45, ${375 + offset} 66, ${350 + offset} 130 S ${330 + offset} 214, ${470 + offset} 270`;
  });
  return <svg className={className} viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice"
    fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden="true" focusable="false">
    {contours.map((path, index) => <path key={index} d={path} vectorEffect="non-scaling-stroke" />)}
    <g opacity=".55">{arcs.map((path, index) => <path key={index} d={path} vectorEffect="non-scaling-stroke" />)}</g>
  </svg>;
}
