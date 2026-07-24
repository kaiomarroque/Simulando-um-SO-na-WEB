import { useState } from "react";
import { Explorador, type ItemArquivamento } from "./Explorador";
import { Janela } from "./Janela";

interface EditorProps {
    readonly arquivo: ItemArquivamento;
    readonly aoSalvar: (id: number, conteudo: string) => Promise<void>;
    readonly fechar: () => void;
    readonly janelas: () => void;
    readonly isAtiva: boolean;
    readonly isMinimizada: boolean;
    readonly minimizar: () => void;
    readonly diretorio: number[];    
    readonly setDiretorio: React.Dispatch<React.SetStateAction<number[]>>;
    readonly arquivos: ItemArquivamento[];
    readonly setArquivoAberto: React.Dispatch<React.SetStateAction<ItemArquivamento | null>>;
    readonly setArquivos: React.Dispatch<React.SetStateAction<ItemArquivamento[]>>;
}

export function EditarBloco({arquivo, aoSalvar, fechar, janelas, isAtiva, isMinimizada, minimizar, diretorio, setDiretorio, arquivos, setArquivoAberto, setArquivos}: EditorProps) {
    const [texto, setTexto] = useState(arquivo.conteudo);
    const [salvando, setSalvando] = useState(false);

    return arquivo.tipo === 'pasta' ?
        <Janela titulo={arquivo.nome} voltar={() => setDiretorio(prev => prev.slice(0, -1))} fechar={fechar} janelas={janelas} isAtiva={isAtiva} isMinimizada={isMinimizada} minimizar={minimizar}>
            <Explorador itens={arquivos} setItens={setArquivos} abriEditor={(arq) => setArquivoAberto(arq)} diretorio={diretorio} setDiretorio={setDiretorio}/>
        </Janela>
        :
        <Janela titulo={`Editando: ${arquivo.nome}`} desabilitarFechar={salvando} fechar={fechar} janelas={janelas} isAtiva={isAtiva} isMinimizada={isMinimizada} minimizar={minimizar}>
            <div className="flex flex-col h-full p-2 bg-[#1e1e1e] text-white">
                <textarea className="flex-1 bg-transparent outline-none resize-none font-mono p-2" value={texto} onChange={(e) => setTexto(e.target.value)} />
                <button 
                disabled={salvando}
                onClick={() =>{ setSalvando(true); aoSalvar(arquivo.id, texto).finally(() => setSalvando(false))}} 
                className="mt-2 bg-blue-600 hover:bg-blue-500 py-1 px-4 rounded self-end">
                    {salvando ? 'Salvando...' : 'Salvar'}
                </button>
            </div>
        </Janela>;
}