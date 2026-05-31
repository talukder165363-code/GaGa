import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Camera, CameraOff, Volume2, RotateCcw } from 'lucide-react';
import type { User } from '@/types';
import { cn } from '@/lib/utils';

interface CallModalProps {
  user: User;
  type: 'voice' | 'video';
  onEnd: () => void;
}

const CallModal = ({ user, type, onEnd }: CallModalProps) => {
  const [callState, setCallState] = useState<'ringing' | 'connected' | 'ended'>('ringing');
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(false);
  const [frontCamera, setFrontCamera] = useState(true);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (callState === 'connected') {
      intervalRef.current = window.setInterval(() => setDuration((prev) => prev + 1), 1000);
    }
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [callState]);

  const formatDuration = () => {
    const minutes = Math.floor(duration / 60).toString().padStart(2, '0');
    const seconds = (duration % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="w-full max-w-2xl rounded-3xl bg-slate-950 p-6 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase text-white/40">{type === 'video' ? 'Video Call' : 'Voice Call'}</p>
            <p className="text-2xl font-semibold">{user.name}</p>
          </div>
          {callState === 'connected' && <span className="text-sm text-white/50">{formatDuration()}</span>}
        </div>

        <div className="mt-6 flex items-center gap-4">
          <img src={user.avatar} alt={user.name} className="h-28 w-28 rounded-full object-cover" />
          <div>
            <p className="text-sm text-white/60">{callState === 'ringing' ? 'Ringing...' : 'Connected'}</p>
            <p className="mt-2 text-sm text-white/70">{type === 'video' ? 'Awaiting response' : 'Calling your friend'}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-4">
          <CallControl active={isMuted} onClick={() => setIsMuted((current) => !current)} icon={isMuted ? <MicOff size={18} /> : <Mic size={18} />} label={isMuted ? 'Unmute' : 'Mute'} />
          {type === 'video' && <CallControl active={cameraOff} onClick={() => setCameraOff((current) => !current)} icon={cameraOff ? <CameraOff size={18} /> : <Camera size={18} />} label={cameraOff ? 'Camera Off' : 'Camera'} />}
          <CallControl active={speakerOn} onClick={() => setSpeakerOn((current) => !current)} icon={<Volume2 size={18} />} label={speakerOn ? 'Speaker' : 'Speaker'} />
          <CallControl active={frontCamera} onClick={() => setFrontCamera((current) => !current)} icon={<RotateCcw size={18} />} label={frontCamera ? 'Front' : 'Rear'} />
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <button type="button" onClick={() => setCallState('connected')} className="rounded-3xl bg-green-500 px-6 py-3 text-sm font-semibold text-black hover:bg-green-400">
            Connect
          </button>
          <button type="button" onClick={onEnd} className="rounded-3xl bg-red-500 px-6 py-3 text-sm font-semibold text-white hover:bg-red-400">
            End Call
          </button>
        </div>
      </div>
    </div>
  );
};

const CallControl = ({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active?: boolean; onClick: () => void }) => (
  <button type="button" onClick={onClick} className={cn('rounded-3xl border border-white/10 p-4 text-sm text-white transition', active ? 'bg-white text-slate-950' : 'bg-white/5 hover:bg-white/10')}>
    <div className="mb-2 flex items-center justify-center">{icon}</div>
    <div>{label}</div>
  </button>
);

export default CallModal;
