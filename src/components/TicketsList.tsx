import { TicketCard } from "./TicketCard";

// Mock data for demonstration
const generateMockTickets = () => {
  const statuses = ["Verified", "Pending", "Failed"] as const;
  const baseDate = new Date();
  
  return Array.from({ length: 20 }, (_, i) => {
    const date = new Date(baseDate);
    date.setDate(date.getDate() - i);
    
    return {
      id: i + 1,
      wallet: `UQBl${Math.random().toString(36).substring(2, 8)}...MBB`,
      status: statuses[i % 3],
      date: date.toLocaleDateString('en-GB') + ' ' + date.toLocaleTimeString('en-GB', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      barcodeValue: `${Math.floor(Math.random() * 9999999)}-${Math.floor(Math.random() * 9)}`,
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
              wallet={ticket.wallet}
              status={ticket.status}
              date={ticket.date}
              barcodeValue={ticket.barcodeValue}
            />
          </div>
        ))}
      </div>
    </div>
  );
};