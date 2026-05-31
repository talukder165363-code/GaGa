import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Coins, Gift, ShoppingCart, Sparkles } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

const WalletPage = () => {
  const navigate = useNavigate();
  const { user, addCoins, spendCoins } = useAuth();
  const balance = useMemo(() => user?.coins ?? 0, [user?.coins]);

  const handlePurchase = () => {
    addCoins(500);
    toast.success('Purchased 500 coins');
  };

  const handleGift = () => {
    if (balance < 100) {
      toast.error('Not enough coins to send a gift');
      return;
    }
    spendCoins(100);
    toast.success('Gift sent using 100 coins');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex items-center justify-between gap-4 px-4 pt-12 pb-4">
        <button type="button" onClick={() => navigate(-1)} className="rounded-full bg-white/5 p-2 hover:bg-white/10">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Wallet</h1>
        <div className="w-10" />
      </div>

      <div className="space-y-6 px-6 pb-24">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-white/50">Coin Balance</p>
              <p className="mt-2 text-4xl font-semibold text-white">{balance}</p>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#00ff88]/10 text-[#00ff88]">
              <Coins size={28} />
            </div>
          </div>
          <p className="mt-4 text-sm text-white/60">
            Your coins can be used for rewards, gifts, and premium chat experiences.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 space-y-4">
          <h2 className="text-sm uppercase tracking-[0.2em] text-white/50">Quick Actions</h2>
          <Button className="w-full flex items-center justify-between gap-3 px-4 py-4">
            <div>
              <p className="font-semibold">Buy coins</p>
              <p className="text-sm text-white/50">Add 500 coins instantly</p>
            </div>
            <ShoppingCart size={20} />
          </Button>
          <Button variant="secondary" className="w-full flex items-center justify-between gap-3 px-4 py-4" onClick={handleGift}>
            <div>
              <p className="font-semibold">Send a gift</p>
              <p className="text-sm text-white/50">Use 100 coins to reward a friend</p>
            </div>
            <Gift size={20} />
          </Button>
          <Button variant="outline" className="w-full flex items-center justify-between gap-3 px-4 py-4" onClick={handlePurchase}>
            <div>
              <p className="font-semibold">Top-up 500 coins</p>
              <p className="text-sm text-white/50">Instant balance credit</p>
            </div>
            <Sparkles size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WalletPage;
