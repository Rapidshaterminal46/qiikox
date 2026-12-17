// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { SwapCard } from "@/components/SwapCard";
import { MarketPanel } from "@/components/MarketPanel";

export default function SwapPage() {
  return (
    <div className="swap-grid">
      <SwapCard />
      <MarketPanel />
    </div>
  );
}
