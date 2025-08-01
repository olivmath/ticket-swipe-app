import { Button } from "@/components/ui/button";
import { WalletStatus } from "@/components/WalletStatus";
import { TicketsList } from "@/components/TicketsList";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Cyber background pattern */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, hsl(var(--primary) / 0.1) 0%, transparent 20%),
                           radial-gradient(circle at 80% 80%, hsl(var(--accent) / 0.1) 0%, transparent 20%),
                           radial-gradient(circle at 40% 60%, hsl(var(--primary) / 0.05) 0%, transparent 20%)`,
        }} />
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--border) / 0.3) 2px, hsl(var(--border) / 0.3) 4px)`,
        }} />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 tracking-wider">
            ZK_PROOF_18+
          </h1>
          <p className="text-sm text-muted-foreground tracking-widest">
            ZERO KNOWLEDGE IDENTITY
          </p>
        </div>

        {/* Wallet Status */}
        <WalletStatus 
          address="UQBl...MBB" 
          isConnected={true} 
        />

        {/* Tickets List */}
        <div className="mb-8">
          <TicketsList />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4 max-w-md mx-auto">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-lg font-semibold">
            VERIFY PROOF
          </Button>
          <Button variant="secondary" className="h-12 text-lg font-semibold">
            GENERATE NEW PROOF
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
