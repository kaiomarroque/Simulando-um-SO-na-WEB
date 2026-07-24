interface IconeProps {
    label: string;
    emoji: string;
    aoClicar: () => void; 
    isMinimizada: boolean;
}

export function Icone({ label, emoji, aoClicar, isMinimizada }: IconeProps) {
    return (
        <div 
          onClick={aoClicar} 
          className={`group flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 cursor-pointer hover:bg-white/10 active:scale-95 ${isMinimizada ? 'grayscale' : ''}`}
        >
            <span className="text-4xl drop-shadow-lg group-hover:scale-110 transition-transform">{emoji}</span>
            {label && <span className="text-[11px] font-semibold text-white/80 uppercase mt-1">{label}</span>}
        </div>
    );
}