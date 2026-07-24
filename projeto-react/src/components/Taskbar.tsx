interface TaskbarProps {
  readonly hora: string;
  readonly janelasAbertas: string[]; 
  readonly janelasMinimizadas: string[];
  readonly minimizarJanela: (id: string) => void; 
  readonly abrirMenu: () => void;
}

export function Taskbar({ janelasAbertas, janelasMinimizadas, minimizarJanela, hora, abrirMenu }: TaskbarProps) {
    const emojis: Record<string, string> = { sobre: '👤', projetos: '💻', terminal: '📟' };

    return (
        <footer className="fixed bottom-0 w-full h-12 bg-white/10 backdrop-blur-md flex items-center justify-between px-4 border-t border-white/10 z-[100]">
            <button onClick={abrirMenu} className="hover:bg-white/10 p-2 rounded transition-all">🪟</button>

            <div className="flex gap-2 h-full items-center">
                {janelasAbertas.map((id) => (
                    <div 
                      key={id} 
                      onClick={() => minimizarJanela(id)}
                      className={`cursor-pointer transition-all px-2 h-8 flex items-center rounded-md hover:bg-white/5 ${
                        janelasMinimizadas.includes(id) ? 'opacity-40' : 'border-b-2 border-blue-500 bg-white/5'
                      }`}
                    >
                        <span className="text-2xl">{emojis[id] || '📄'}</span>
                    </div>
                ))}
            </div>

            <div className="text-sm font-medium opacity-80">{hora}</div>
        </footer>
    )
}