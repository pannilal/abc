interface CircularTimerProps {
  timeInSeconds: number;
  maxTime: number;
}

export default function CircularTimer({ timeInSeconds, maxTime }: CircularTimerProps) {
  const progress = maxTime > 0 ? (timeInSeconds / maxTime) * 100 : 0;
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = timeInSeconds % 60;
  const displayTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  
  return (
    <div className="relative w-52 h-52 flex items-center justify-center">
      <svg className="transform -rotate-90 w-full h-full">
        <circle
          cx="104"
          cy="104"
          r={radius}
          stroke="hsl(var(--muted))"
          strokeWidth="8"
          fill="none"
        />
        <circle
          cx="104"
          cy="104"
          r={radius}
          stroke="hsl(var(--primary))"
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-300"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-6xl font-bold" data-testid="text-timer-display">
          {displayTime}
        </span>
      </div>
    </div>
  );
}
