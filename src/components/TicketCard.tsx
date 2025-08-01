import { Barcode } from "./Barcode";

interface TicketCardProps {
  proofSize: string;
  txHash: string;
  proofType: string;
  blockNumber: number;
  extrinsicIndex: number;
  proofCode: string;
  fee: string;
  date: string;
}

export const TicketCard = ({ proofSize, txHash, proofType, blockNumber, extrinsicIndex, proofCode, fee, date }: TicketCardProps) => {
  return (
    <div className="relative bg-card border border-border rounded-lg overflow-hidden min-w-[400px] max-w-[420px] h-[200px]">
      {/* Main content */}
      <div className="flex h-full">
        {/* Left content - Information */}
        <div className="flex-1 p-4 pr-2">
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 h-full">
            <div>
              <div className="text-xs text-muted-foreground mb-1">PROOF SIZE</div>
              <div className="text-sm font-mono text-foreground">{proofSize}</div>
            </div>
            
            <div>
              <div className="text-xs text-muted-foreground mb-1">PROOF TYPE</div>
              <div className="text-sm font-mono text-foreground uppercase">{proofType}</div>
            </div>
            
            <div className="col-span-2">
              <div className="text-xs text-muted-foreground mb-1">TX HASH</div>
              <div className="text-xs font-mono text-foreground">
                {txHash.slice(0, 20)}...{txHash.slice(-8)}
              </div>
            </div>
            
            <div>
              <div className="text-xs text-muted-foreground mb-1">BLOCK</div>
              <div className="text-sm font-mono text-foreground">{blockNumber}</div>
            </div>
            
            <div>
              <div className="text-xs text-muted-foreground mb-1">INDEX</div>
              <div className="text-sm font-mono text-foreground">{extrinsicIndex}</div>
            </div>
            
            <div>
              <div className="text-xs text-muted-foreground mb-1">FEE</div>
              <div className="text-sm font-mono text-foreground">{fee}</div>
            </div>
            
            <div>
              <div className="text-xs text-muted-foreground mb-1">DATE</div>
              <div className="text-xs font-mono text-foreground">{date}</div>
            </div>
          </div>
        </div>

        {/* Tear line */}
        <div className="w-px border-l border-dashed border-border mx-3"></div>

        {/* Right side - Barcode */}
        <div className="w-16 h-full flex flex-col items-center justify-center p-2">
          <div className="flex-1 flex items-center">
            <Barcode value={proofCode} />
          </div>
          <div className="text-xs font-mono text-muted-foreground mt-2 transform -rotate-90 whitespace-nowrap">
            {proofCode}
          </div>
        </div>
      </div>

      {/* Cyber glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 pointer-events-none" />
    </div>
  );
};