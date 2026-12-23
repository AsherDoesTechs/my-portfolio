const snowflakes = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  delay: `${((i * 13) % 50) / 10}s`,
  duration: `${5 + ((i * 7) % 50) / 10}s`,
}));

export default function Snow() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="animate-snow absolute top-[-10px] h-2 w-2 rounded-full bg-white opacity-80"
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
        />
      ))}
    </div>
  );
}
