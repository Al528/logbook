interface SystemMoodProps {
  corruptionRate: number;
}

export default function SystemMood({ corruptionRate }: SystemMoodProps) {
  let mood = "Nominal";
  let color = "text-green-500";
  if (corruptionRate > 30 && corruptionRate <= 60) {
    mood = "Unstable";
    color = "text-yellow-400";
  } else if (corruptionRate > 60) {
    mood = "Corrupted";
    color = "text-red-500 flicker";
  }

  return (
    <div className={`font-mono mt-6 text-lg ${color}`}>
      <p>{`SYSTEM MOOD: ${mood}`}</p>
    </div>
  );
}
