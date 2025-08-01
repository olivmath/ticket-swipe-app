import { Button } from "@/components/ui/button";

interface WalletStatusProps {
  address: string;
  isConnected: boolean;
}

export const WalletStatus = ({ address, isConnected }: WalletStatusProps) => {
  return (
    <div className="flex items-center justify-between w-full max-w-md mx-auto mb-8 p-3 bg-card border border-border rounded-lg">
      <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-primary' : 'bg-accent'}`} />
        <div>
          <div className="text-sm text-foreground">
            TON WALLET {isConnected ? 'CONNECTED' : 'DISCONNECTED'}
          </div>
          <div className="text-xs text-muted-foreground font-mono">
            {address}
          </div>
        </div>
      </div>
      <Button size="sm" variant="outline" className="bg-accent text-accent-foreground">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M13 17h8l-8-8-8 8h8v-8" />
        </svg>
      </Button>
    </div>
  );
};