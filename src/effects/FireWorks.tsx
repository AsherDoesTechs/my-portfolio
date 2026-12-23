const fireworks = [
  {
    id: 1,
    position: "left-1/4 top-1/3",
    delay: "0s",
    duration: "2.5s",
  },
  {
    id: 2,
    position: "left-2/3 top-1/4",
    delay: "1.2s",
    duration: "2.8s",
  },
  {
    id: 3,
    position: "left-1/2 top-2/3",
    delay: "2s",
    duration: "3s",
  },
];

export default function Fireworks() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {fireworks.map((firework) => (
        <div
          key={firework.id}
          className={`firework ${firework.position}`}
          style={{
            animationDelay: firework.delay,
            animationDuration: firework.duration,
          }}
        />
      ))}
    </div>
  );
}
