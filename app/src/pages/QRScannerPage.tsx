import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QrCode, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';

const QRScannerPage = () => {
  const navigate = useNavigate();
  const [result, setResult] = useState<string>('No scan yet.');

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex items-center justify-between gap-4 px-4 pt-12 pb-4">
        <button type="button" onClick={() => navigate(-1)} className="rounded-full bg-white/5 p-2 hover:bg-white/10">
          Back
        </button>
        <h1 className="text-xl font-bold">QR Scanner</h1>
        <div className="w-10" />
      </div>

      <div className="mx-auto flex max-w-xl flex-col items-center gap-6 px-5 pb-24">
        <div className="flex h-80 w-full items-center justify-center rounded-3xl border border-white/10 bg-white/5">
          <div className="flex flex-col items-center gap-3 text-white/60">
            <Camera size={48} />
            <p>Point your camera at a QR code.</p>
          </div>
        </div>
        <div className="w-full rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/70">
          <p className="font-semibold text-white">Scan result</p>
          <p className="mt-2">{result}</p>
        </div>
        <Button onClick={() => setResult('gagachat:user-1')} className="w-full">
          <QrCode size={16} className="mr-2" /> Simulate Scan
        </Button>
      </div>
    </div>
  );
};

export default QRScannerPage;
