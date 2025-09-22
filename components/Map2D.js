import { useEffect, useMemo, useState } from 'react'
import { TruckSVG, WeighbridgeSVG } from './Icons'

const createPath = (startX, startY) => {
  const step = 6;
  const pts = [];
  for (let x = startX; x <= startX + 140; x += step) pts.push([x, startY]);
  for (let y = startY; y <= startY + 80; y += step) pts.push([startX + 140, y]);
  for (let x = startX + 140; x >= startX; x -= step) pts.push([x, startY + 80]);
  for (let y = startY + 80; y >= startY; y -= step) pts.push([startX, y]);
  return pts;
};

function useMovingTruck(path, speed = 1) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + speed) % path.length), 180);
    return () => clearInterval(id);
  }, [path, speed]);
  return path[idx | 0];
}

export default function Map2D({ t }){
  const stores = [
    { id: "A", x: 60, y: 40 },
    { id: "B", x: 200, y: 40 },
    { id: "C", x: 340, y: 40 },
    { id: "D", x: 120, y: 150 },
    { id: "E", x: 280, y: 150 },
  ];
  const weigh = { x: 420, y: 190 };
  const path1 = useMemo(() => createPath(40, 220), []);
  const truck1 = useMovingTruck(path1, 1);

  return (
    <div className="relative w-full h-[360px] rounded-2xl bg-slate-100 dark:bg-slate-800 overflow-hidden border border-white/10 map-grid">
      {stores.map((s)=>(
        <div key={s.id} className="absolute w-20 h-14 bg-white dark:bg-slate-700 shadow-lg flex items-center justify-center text-[11px] font-bold rounded" style={{ left:s.x, top:s.y }}>{t.warehouses_singular} {s.id}</div>
      ))}
      <div className="absolute flex items-center gap-1" style={{ left:weigh.x, top:weigh.y }}>
        <WeighbridgeSVG /><span className="text-xs">{t.weighbridge}</span>
      </div>
      <div className="absolute" style={{ left:truck1?.[0], top:truck1?.[1] }}><TruckSVG/></div>
    </div>
  )
}
