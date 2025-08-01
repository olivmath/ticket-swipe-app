import { Barcode } from "./Barcode";

interface TicketCardProps {
  wallet: string;
  status: "Verified" | "Pending" | "Failed";
  date: string;
  barcodeValue: string;
}

export const TicketCard = ({ wallet, status, date, barcodeValue }: TicketCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Verified":
        return "text-primary";
      case "Pending":
        return "text-yellow-400";
      case "Failed":
        return "text-accent";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="relative bg-card border border-border rounded-lg overflow-hidden min-w-[280px] max-w-[300px] h-[180px]">
      {/* Ticket perforations */}
      <div className="absolute left-0 top-0 bottom-0 w-3 flex flex-col justify-around">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-3 h-3 bg-background rounded-full -ml-1.5" />
        ))}
      </div>
      
      {/* Ticket perforations right */}
      <div className="absolute right-0 top-0 bottom-0 w-3 flex flex-col justify-around">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-3 h-3 bg-background rounded-full -mr-1.5" />
        ))}
      </div>

      {/* Main content */}
      <div className="flex h-full p-4 pl-6 pr-2">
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
            <div className={`text-sm font-medium ${getStatusColor(status)} mb-3`}>
              {status}
            </div>
          </div>
          
          <div>
            <div className="text-xs text-muted-foreground mb-1">Date</div>
            <div className="text-xs text-foreground">
              {date}
            </div>
          </div>
        </div>

        {/* Barcode on the right */}
        <div className="w-12 h-full border-l border-dashed border-border pl-2">
          <Barcode value={barcodeValue} />
        </div>
      </div>

      {/* Cyber glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 pointer-events-none" />
    </div>
  );
};