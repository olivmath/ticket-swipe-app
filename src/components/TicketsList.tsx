import { TicketCard } from "./TicketCard";

// Mock data for demonstration
const generateMockTickets = () => {
  const baseDate = new Date();
  
  return Array.from({ length: 20 }, (_, i) => {
    const date = new Date(baseDate);
    date.setDate(date.getDate() - i);
    
    const blockNumber = 1756993 + i;
    const extrinsicIndex = Math.floor(Math.random() * 10);
    
    return {
      id: i + 1,
      proofSize: `${Math.floor(Math.random() * 9000) + 1000}`,
      txHash: `0x${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 42)}${Math.random().toString(16).substring(2, 26)}`,
      proofType: ['ultraplonk', 'plonk', 'groth16'][i % 3],
      blockNumber,
      extrinsicIndex,
      proofCode: `${blockNumber}-${extrinsicIndex}`,
      fee: `0.00${Math.floor(Math.random() * 999).toString().padStart(3, '0')}`,
      date: date.toLocaleDateString('en-GB') + ' ' + date.toLocaleTimeString('en-GB', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
    };
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const TicketsList = () => {
  const tickets = generateMockTickets();

  return (
    <div className="w-full">
      <h2 className="text-lg font-semibold text-foreground mb-4 px-4">
        Recent Proofs ({tickets.length})
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-4 px-4 scrollbar-hide touch-scroll snap-x">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="snap-start">
            <TicketCard
              proofSize={ticket.proofSize}
              txHash={ticket.txHash}
              proofType={ticket.proofType}
              blockNumber={ticket.blockNumber}
              extrinsicIndex={ticket.extrinsicIndex}
              proofCode={ticket.proofCode}
              fee={ticket.fee}
              date={ticket.date}
            />
          </div>
        ))}
      </div>
    </div>
  );
};