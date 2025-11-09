interface DecayStatusBarProps {
  level: number; // 0 to 3
}

export default function DecayStatusBar({ level }: DecayStatusBarProps) {
  const colors = [
    "bg-green-600",
    "bg-yellow-400",
    "bg-orange-500",
    "bg-red-600",
  ];
  const width = `${((level + 1) / 4) * 100}%`;

  return (
    <div className="w-full h-2 border border-black mt-2 bg-gray-200">
      <div
        className={`${colors[level]} h-full transition-all`}
        style={{ width }}
      ></div>
    </div>
  );
}
