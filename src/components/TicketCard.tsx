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
    <div className="relative bg-white border-2 border-black rounded-lg overflow-hidden min-w-[400px] max-w-[420px] h-[200px] shadow-lg font-retro">
      {/* Main content */}
      <div className="flex h-full">
        {/* Left content - Information */}
        <div className="flex-1 p-4 pr-2">
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 h-full text-black">
            <div>
              <div className="text-xs text-gray-600 mb-1 font-retro">PROOF SIZE</div>
              <div className="text-sm font-retro text-black font-bold">{proofSize}</div>
            </div>
            
            <div>
              <div className="text-xs text-gray-600 mb-1 font-retro">PROOF TYPE</div>
              <div className="text-sm font-retro text-black font-bold uppercase">{proofType}</div>
            </div>
            
            <div className="col-span-2">
              <div className="text-xs text-gray-600 mb-1 font-retro">TX HASH</div>
              <div className="text-xs font-retro text-black font-bold">
                {txHash.slice(0, 20)}...{txHash.slice(-8)}
              </div>
            </div>
            
            <div>
              <div className="text-xs text-gray-600 mb-1 font-retro">BLOCK</div>
              <div className="text-sm font-retro text-black font-bold">{blockNumber}</div>
            </div>
            
            <div>
              <div className="text-xs text-gray-600 mb-1 font-retro">INDEX</div>
              <div className="text-sm font-retro text-black font-bold">{extrinsicIndex}</div>
            </div>
            
            <div>
              <div className="text-xs text-gray-600 mb-1 font-retro">FEE</div>
              <div className="text-sm font-retro text-black font-bold">{fee}</div>
            </div>
            
            <div>
              <div className="text-xs text-gray-600 mb-1 font-retro">DATE</div>
              <div className="text-xs font-retro text-black font-bold">{date}</div>
            </div>
          </div>
        </div>

        {/* Tear line */}
        <div className="w-px border-l border-dashed border-black mx-3"></div>

        {/* Right side - Barcode */}
        <div className="w-16 h-full flex flex-col items-center justify-center p-2 bg-gray-50">
          <div className="flex-1 flex items-center">
            <Barcode value={proofCode} />
          </div>
          <div className="text-xs font-retro text-black mt-2 transform -rotate-90 whitespace-nowrap font-bold">
            {proofCode}
          </div>
        </div>
      </div>
    </div>
  );
};