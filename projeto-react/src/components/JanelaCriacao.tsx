import { useState } from "react";
import type { ItemArquivamento } from "./Explorador";

interface JanelaCriacaoProps {
    fechar: () => void;
    diretorioAtual: number[];
    aoCriar: (novoItem: { nome: string; tipo: 'arquivo' | 'pasta'; conteudo: string; id_pai: number | null }) => Promise<void>;
    arquivos: ItemArquivamento[];
}


export function JanelaCriacao({ fechar, diretorioAtual, aoCriar, arquivos }: JanelaCriacaoProps) {
    const [nome, setNome] = useState("");
    const [tipo, setTipo] = useState<'arquivo' | 'pasta'>("arquivo");
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);

    return (
        // Overlay para bloquear a tela e centralizar o modal
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[200]">
            
            {/* Caixa da Janela */}
            <div className="bg-[#1a1a1a] border border-white/10 w-[350px] rounded-2xl shadow-2xl p-6 flex flex-col gap-4">
                
                <h2 className="text-lg font-bold text-white/80 uppercase tracking-widest text-sm">Criar novo item</h2>

                {/* Input de Nome */}
                <input 
                    type="text" 
                    placeholder="Nome do arquivo ou pasta..." 
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/20 outline-none focus:border-blue-500/50 transition-all"
                />

                {erro && (
                    <p className="text-red-400 text-xs mt-1">⚠️ {erro}</p>
                )}

                {/* Select de Tipo */}
                <select 
                    value={tipo} 
                    onChange={(e) => setTipo(e.target.value as 'arquivo' | 'pasta')}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-3 text-white outline-none cursor-pointer hover:bg-white/20 transition-all [&>option]:bg-[#1a1a1a] [&>option]:text-white"
                >
                    <option value="arquivo" className="bg-[#1a1a1a] text-white">📄 Arquivo</option>
                    <option value="pasta" className="bg-[#1a1a1a] text-white">📁 Pasta</option>
                </select>

                {/* Botões de Ação */}
                <div className="flex gap-3 mt-2">
                    <button 
                        onClick={fechar}
                        disabled={salvando}
                        className="flex-1 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 transition-all disabled:opacity-50"
                    >
                        Cancelar
                    </button>
                    <button 
                        disabled={salvando}
                        onClick={() => {
                            if (!arquivos.some(arq => arq.nome === nome && arq.id_pai === (diretorioAtual.length > 0 ? diretorioAtual[diretorioAtual.length - 1] : null)) && nome.trim() !== "") {
                                setSalvando(true);
                                aoCriar({
                                    nome: nome,
                                    tipo: tipo,
                                    conteudo: "",
                                    id_pai: diretorioAtual.length > 0 ? diretorioAtual[diretorioAtual.length - 1] : null
                                }).catch((erroApi) => {
                                    const mensagem = erroApi.response?.data?.errors?.nome?.[0];
                                    setErro(mensagem || "Erro ao criar. Tente novamente.");
                                }).finally(() => setSalvando(false));
                            } else {
                                setErro("Nome inválido ou já existente.");
                            }
                        }}
                        className={`flex-1 py-2 rounded-lg text-white font-bold transition-all active:scale-95 ${
                            salvando ? 'bg-blue-800 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500'
                        }`}
                    >
                        {salvando ? "Salvando..." : "Criar"}
                    </button>
                </div>
            </div>
        </div>
    );
}