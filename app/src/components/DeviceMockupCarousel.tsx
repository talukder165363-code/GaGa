import { useMemo } from 'react';

const screens = [
  { color: '#1a1a2e', label: 'Messages', icon: '💬' },
  { color: '#16213e', label: 'Timeline', icon: '📸' },
  { color: '#0f3460', label: 'Video Call', icon: '📹' },
  { color: '#1a1a2e', label: 'Stickers', icon: '🎭' },
  { color: '#16213e', label: 'Settings', icon: '⚙️' },
  { color: '#0f3460', label: 'Profile', icon: '👤' },
  { color: '#1a1a2e', label: 'Groups', icon: '👥' },
  { color: '#16213e', label: 'Discover', icon: '🔍' },
];

export default function DeviceMockupCarousel() {
  const panels = useMemo(() => {
    return screens.map((screen, i) => {
      const rotation = i * (360 / screens.length);
      return (
        <div
          key={i}
          className="absolute w-full h-full rounded-2xl overflow-hidden"
          style={{
            transform: `rotateY(${rotation}deg) translateZ(300px)`,
            backfaceVisibility: 'hidden',
            border: '2px solid rgba(255,255,255,0.1)',
            boxShadow: '0 0 15px rgba(0,255,136,0.2)',
          }}
        >
          <div
            className="w-full h-full flex flex-col items-center justify-center"
            style={{ backgroundColor: screen.color }}
          >
            <span className="text-4xl mb-4">{screen.icon}</span>
            <span className="text-white font-semibold text-lg">{screen.label}</span>
            <div className="mt-4 w-32 h-2 bg-white/20 rounded-full" />
            <div className="mt-2 w-24 h-2 bg-white/10 rounded-full" />
            <div className="mt-2 w-20 h-2 bg-white/10 rounded-full" />
          </div>
        </div>
      );
    });
  }, []);

  return (
    <div className="relative w-full h-[500px] flex items-center justify-center" style={{ perspective: '1000px' }}>
      <div
        className="relative w-[250px] h-[500px]"
        style={{
          transformStyle: 'preserve-3d',
          animation: 'spin-photo 30s linear infinite',
        }}
      >
        {panels}
      </div>
    </div>
  );
}
