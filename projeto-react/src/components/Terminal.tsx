import { useState } from "react"
import type { ItemArquivamento } from "./Explorador";
import api from "../api";

interface TerminalProps {
    readonly arquivos: ItemArquivamento[];
    readonly setArquivos: React.Dispatch<React.SetStateAction<ItemArquivamento[]>>;
    readonly diretorio: number[];
    readonly setDiretorio: React.Dispatch<React.SetStateAction<number[]>>;
}

export function Terminal({ arquivos, setArquivos, diretorio, setDiretorio }: TerminalProps) {
    const [historico, setHistorico] = useState(["Bem-vindo", "Digite ajuda..."]);
    const [input, setInput] = useState("");
    const [caminho, setCaminho] = useState<string[]>([]);

    const executarComando = () => {
        const comandoLimpo = input.trim().toLowerCase(); 
        const partes = input.trim().split(" ");
        const acao = partes[0].toLowerCase();
        const subtipo = partes[1]?.toLowerCase();
        const nome = partes[2];
                
        if (comandoLimpo === "") return; 

        const novasLinhas = [`$ ${input}`]; 

        if (comandoLimpo === "ajuda") {
            novasLinhas.push("COMANDOS DISPONÍVEIS:", "- ajuda", "- limpar", "- criar pasta nome", "- criar pasta nome", "- sobre");
        } 
        else if (comandoLimpo === "limpar") {
            setHistorico([]); 
            setInput("");
            return; 
        }
        if (acao === "criar") {
            if (!subtipo || !nome) {
                novasLinhas.push("Erro: Use 'criar pasta [nome]' ou 'criar arquivo [nome]'");
            } else if (subtipo === "pasta" || subtipo === "arquivo") {
                novasLinhas.push('Criando...');
                api.post('/api/arquivos', {
                    nome: nome,
                    tipo: subtipo,
                    conteudo: "",
                    id_pai: diretorio.length > 0 ? diretorio[diretorio.length - 1] : null
                })
                .then(response => {
                    setArquivos(prev => [...prev, response.data]); 
                    setHistorico(prev => [...prev, `✅ '${nome}' criado com sucesso!`]);
                })
                .catch(() => {
                    setHistorico(prev => [...prev, `❌ Erro ao criar '${nome}'.`]);
                })
            } else {
                novasLinhas.push("Erro: Tipo inválido. Escolha 'pasta' ou 'arquivo'.");
            }
        }
        else if (acao === "ls") {
            const arquivosNoDiretorio = arquivos.filter(arq => arq.id_pai == (diretorio.length > 0 ? diretorio[diretorio.length - 1] : null));
        
            if (arquivosNoDiretorio.length === 0) {
                novasLinhas.push("Diretório vazio.");
            }
            else {
                const documentos = arquivosNoDiretorio.map(f => f.tipo === 'pasta' ? `📁${f.nome}` : `📄${f.nome}`).join("   ");
                novasLinhas.push(documentos);
            }
        }
        else if (acao === "rm") {
            if (!subtipo) {
                novasLinhas.push("Erro: Informe o nome do arquivo a ser excluído!");
            }   
            else {
                const alvo = arquivos.find(arq => 
                arq.nome === subtipo && 
                arq.id_pai === (diretorio.length > 0 ? diretorio[diretorio.length - 1] : null)
                );

                if (!alvo) {
                    novasLinhas.push(`Erro: '${subtipo}' não encontrado nesta pasta.`);
                } 
                else {
                    api.delete('/api/arquivos/' + alvo.id)
                    .then(() => {
                        setArquivos(prev => prev.filter(arq => arq.id !== alvo.id));
                        setHistorico(prev => [...prev, `✅ '${subtipo}' excluído com sucesso!`]);
                    
                    })
                    .catch(() => {
                        setHistorico(prev => [...prev, `❌ Erro ao excluir '${subtipo}'.`]);
                    });
                }
            }
        } else if (acao === "cd") {
            if (subtipo === "..") {
                if (caminho.length > 0) {
                    setCaminho(prev => prev.slice(0, -1));
                    setDiretorio(prev => prev.slice(0, -1));
                }
            } 
            else if (subtipo) {
                const pastaEncontrada = arquivos.find(arq => 
                    arq.nome.toLowerCase() === subtipo && arq.tipo === "pasta"
                );

                if (pastaEncontrada) {
                    setCaminho(prev => [...prev, pastaEncontrada.nome]);
                    setDiretorio([...diretorio, pastaEncontrada.id]);
                } else {
                    novasLinhas.push(`Erro: O diretório '${subtipo}' não existe ou é um arquivo.`);
                }
            } 
            else {
                novasLinhas.push("Erro: Informe o nome da pasta.");
            }
        } else if (acao === "cat") {
            const arquivoEncontrado = arquivos.find(arq => arq.tipo === "arquivo" && arq.nome.toLowerCase() === subtipo);
            if (arquivoEncontrado) {
                novasLinhas.push(arquivoEncontrado.conteudo || ("Arquivo vazio."));
            } else {
                novasLinhas.push(`Erro: O arquivo '${subtipo}' não existe.`);
            }
        } else if (acao === "mv") {
            const arquivoEncontrado = arquivos.find(arq => arq.tipo === "arquivo" && arq.nome.toLowerCase() === subtipo?.toLowerCase());
            const pastaEncontrada = arquivos.find(arq => arq.tipo === "pasta" && arq.nome.toLowerCase() === nome?.toLowerCase());

            if (arquivoEncontrado ) {
                if (pastaEncontrada){
                    api.put("/api/arquivos/" + arquivoEncontrado.id, {id_pai: pastaEncontrada.id}).
                    then(() => {
                        setArquivos(prev => prev.map(arq => arq.id === arquivoEncontrado.id ? {...arq, id_pai: pastaEncontrada.id} : arq));
                        setHistorico(prev => [...prev, `✅ '${subtipo}' movido para '${nome}' com sucesso!`]);
                    })
                    .catch(() => {
                        novasLinhas.push(`Erro: Não foi possível mover '${subtipo}'.`);
                    });
                } else {
                    novasLinhas.push("Erro: Pasta de destino não especificada.");
                }
            } else {
                novasLinhas.push(`Erro: O arquivo ou pasta '${subtipo}' não existe.`);
            }
        }

        setHistorico([...historico, ...novasLinhas]);
        setInput("");
    } 

    return (
        <div className="font-mono text-green-500 p-2 h-64 overflow-y-auto">
            {historico.map((linha, i) => <div key={i}>{linha}</div>)}
            
            <div className="flex gap-2">
                <span>{caminho.length === 0 ? "~" : caminho.join("/")}$</span>
                <input 
                value={input} 
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && executarComando()}
                className="bg-transparent outline-none flex-1"
                autoFocus
                />
            </div>
        </div>
    )
}