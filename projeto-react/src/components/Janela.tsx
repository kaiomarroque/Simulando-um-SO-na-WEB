import { useState } from "react";

interface JanelaProps {
  readonly titulo: string;
  readonly fechar: () => void;
  readonly isMinimizada: boolean;
  readonly minimizar: () => void;
  readonly children: React.ReactNode;
  readonly janelas: () => void;
  readonly isAtiva: boolean;
  readonly voltar?: () => void;
  readonly desabilitarFechar?: boolean;
}

export function Janela({ titulo, janelas, isAtiva, fechar, children, minimizar, isMinimizada, voltar, desabilitarFechar }: JanelaProps) {
    const [posicao, setPosicao] = useState(() => ({ x: 100 + (Math.random() * 50), y: 100 }));
    const [isDragging, setIsDragging] = useState(false);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const aoClicar = (e: React.MouseEvent) => {
        setIsDragging(true);
        setOffset({ x: e.clientX - posicao.x, y: e.clientY - posicao.y });
    }

    const aoMover = (e: React.MouseEvent) => {
        if (!isDragging) return;
        setPosicao({ x: e.clientX - offset.x, y: e.clientY - offset.y });
    }

    return (
        <div 
            onMouseMove={aoMover}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            style={{ 
                top: posicao.y, left: posicao.x, position: 'fixed',
                display: isMinimizada ? 'none' : 'block', zIndex: isAtiva ? 100 : 50
            }} 
            className="bg-[#1a1a1a] border border-white/10 w-[500px] rounded-2xl overflow-hidden shadow-2xl"
        >
            <nav onMouseDown={(e) => {aoClicar(e); janelas()}} className="flex items-center justify-between bg-white/5 p-4 border-b border-white/10 cursor-move">
                <div className="flex items-center gap-3">
                    {voltar && (
                        <button onClick={(e) => { e.stopPropagation(); voltar(); }} className="text-[10px] px-2 py-1 bg-white/10 hover:bg-white/20 rounded text-white transition-all active:scale-95">
                            ⬅ Voltar
                        </button>
                    )}
                    <h1 className="text-sm font-bold uppercase tracking-widest opacity-70 select-none">{titulo}</h1>
                </div>
                <div className="flex gap-2">
                    <button onClick={(e) => { e.stopPropagation(); minimizar(); }} className="w-6 h-6 rounded-full bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500 hover:text-white transition-all text-xs font-bold">-</button>
                    <button 
                        onClick={(e) => { e.stopPropagation(); fechar(); }} 
                        disabled={desabilitarFechar}
                        className={`w-6 h-6 rounded-full transition-all text-[10px] ${
                            desabilitarFechar 
                                ? 'bg-red-500/10 text-red-500/30 cursor-not-allowed' 
                                : 'bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white'
                        }`}
                    >✕</button>
                </div>
            </nav>
            <div className="p-6 text-white/90 font-light leading-relaxed">{children}</div>
        </div>
    )
}