interface TicketCardProps {
  wallet: string;
  date: string;
  barcodeValue: string;
}

export const TicketCard = ({ wallet, date, barcodeValue }: TicketCardProps) => {
  return (
    <div className="relative bg-card border border-border rounded-lg overflow-hidden min-w-[280px] max-w-[300px] h-[180px]">
      {/* Main content */}
      <div className="flex h-full p-4">
        {/* Left content */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="text-xs text-muted-foreground mb-1">Wallet</div>
            <div className="text-sm font-mono text-foreground mb-3">
              {wallet.slice(0, 8)}...{wallet.slice(-4)}
            </div>
          </div>
          
          <div>
            <div className="text-xs text-muted-foreground mb-1">Status</div>
            <div className="text-sm font-medium text-primary mb-3">
              Verified
            </div>
          </div>
          
          <div>
            <div className="text-xs text-muted-foreground mb-1">Date</div>
            <div className="text-xs text-foreground">
              {date}
            </div>
          </div>
        </div>

        {/* Number on the right - vertical */}
        <div className="w-12 h-full border-l border-dashed border-border pl-2 flex items-center justify-center">
          <div className="text-xs font-mono text-muted-foreground transform -rotate-90 whitespace-nowrap">
            {barcodeValue}
          </div>
        </div>
      </div>

      {/* Cyber glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 pointer-events-none" />
    </div>
  );
};