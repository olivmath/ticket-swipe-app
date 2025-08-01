interface BarcodeProps {
  value: string;
}

export const Barcode = ({ value }: BarcodeProps) => {
  // Generate barcode pattern based on the value
  const generateBarcodePattern = (text: string) => {
    const lines = [];
    const hash = text.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    
    // Generate 30 lines with varying widths based on hash
    for (let i = 0; i < 30; i++) {
      const seed = (hash + i) % 7;
      const width = seed < 2 ? 1 : seed < 4 ? 2 : seed < 6 ? 3 : 4;
      lines.push(width);
    }
    
    return lines;
  };

  const pattern = generateBarcodePattern(value);

  return (
    <div className="flex flex-col items-center h-full min-h-[120px] py-2">
      <div className="flex items-end justify-center gap-[1px] flex-1 px-1">
        {pattern.map((width, index) => (
          <div
            key={index}
            className="bg-foreground"
            style={{
              width: `${width}px`,
              height: `${20 + (index % 3) * 15}px`,
            }}
          />
        ))}
      </div>
      <div className="text-[8px] font-mono text-muted-foreground mt-1 transform -rotate-90 origin-center">
        {value}
      </div>
    </div>
  );
};