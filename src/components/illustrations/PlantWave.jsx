// src/components/illustrations/PlantWave.jsx
export default function PlantWave() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
      <path
        d="M50 250 Q 200 50, 350 250"
        stroke="hsl(142, 76%, 36%)"
        strokeWidth="3"
        opacity="0.15"
      />
      <circle cx="200" cy="150" r="60" fill="hsl(142, 76%, 92%)" opacity="0.4" />
      <circle cx="200" cy="150" r="40" fill="hsl(142, 76%, 82%)" opacity="0.6" />
      <path
        d="M200 110 L 180 150 L 200 170 L 220 150 Z"
        fill="hsl(142, 76%, 36%)"
      />
    </svg>
  );
}