import { useEffect, useState } from "react";
import api from '../api';


export type ItemArquivamento =
  | { id: number; nome: string; tipo: 'arquivo'; conteudo: string; id_pai: number | null }
  | { id: number; nome: string; tipo: 'pasta'; conteudo: ''; id_pai: number | null };

interface ExploradorProps {
  itens: ItemArquivamento[];
  abriEditor: (arquivo: ItemArquivamento) => void;
  diretorio: number[];
  setDiretorio: React.Dispatch<React.SetStateAction<number[]>>;
  setItens: React.Dispatch<React.SetStateAction<ItemArquivamento[]>>;
}

export function Explorador({ itens, abriEditor, diretorio, setDiretorio, setItens }: ExploradorProps) {
  const arquivosNoDiretorio = itens.filter(arq => arq.id_pai === (diretorio.length > 0 ? diretorio[diretorio.length - 1] : null));

  const [menuContexto, setMenuContexto] = useState<{ id: number; x: number; y: number } | null>(null);
  const [renomeando, setRenomeando] = useState<number | null>(null);

  const deletarItem = (id: number) => {
    const itemRemovido = itens.find(item => item.id === id);

    setItens(prev => prev.filter(item => item.id !== id));

    api.delete(`/api/arquivos/${id}`)
        .catch(() => {
            if (itemRemovido) {
                setItens(prev => [...prev, itemRemovido]);
            }
        })
  };

  useEffect(() => {
    const fecharMenu = () => setMenuContexto(null);
    window.addEventListener("click", fecharMenu);
    return () => window.removeEventListener("click", fecharMenu);
  }, []);

  return (
    <div className="grid grid-cols-4 gap-4 p-4 select-none">
      {arquivosNoDiretorio.map((item) => (
        <div
          key={item.id}
          className="group flex flex-col items-center gap-1 cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors"
          onDoubleClick={() => {
            if (item.tipo === 'pasta') {
              setDiretorio(prev => [...prev, item.id]);
            } else {
              abriEditor(item);
            }
          }}

          onContextMenu={(e) => {
                e.preventDefault();
                setMenuContexto({ id: item.id, x: e.clientX, y: e.clientY });

            }}
        >

          <span className="text-4xl">
            {item.tipo === 'pasta' ? '📁' : '📄'}
          </span>
          <span className="text-[11px] text-center font-medium truncate w-full px-1">
            {renomeando === item.id
              ? <input 
                  className="bg-transparent text-center outline-none w-full text-[11px]"
                  autoFocus 
                  defaultValue={item.nome}
                  onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                          const nomeAntigo = item.nome;
                          const novoNome = e.currentTarget.value.trim();
                          setItens(prev => prev.map( arq => arq.id === item.id ? {...arq, nome: novoNome} : arq));

                          api.put("/api/arquivos/" + renomeando, { nome: novoNome })
                          .then(() => {
                            setRenomeando(null);
                          })
                          .catch((erro) => {
                            if (renomeando !== null) {
                              setItens(prev => prev.map(arg => arg.id === item.id ? {...arg, nome: nomeAntigo} : arg));
                            }

                            console.error("Erro ao renomear:", erro.response?.data);
                          })
                      }
                      if (e.key === 'Escape') setRenomeando(null);
                  }}
                />
              : <span>{item.nome}</span>
            }
          </span>
        </div>
      ))}

      {menuContexto && (
          <div 
            className="fixed bg-[#1a1a1a] border border-white/10 rounded-lg shadow-2xl z-[999] py-1 w-32"
            style={{ top: menuContexto.y, left: menuContexto.x }}
          >
            <button 
              onClick={() => {
                deletarItem(menuContexto.id)
                setMenuContexto(null)
                console.log("Deletando item:", menuContexto.id);
              }}
              className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-white/10 transition-colors"
            >
              Excluir
            </button>
            <button onClick={() => {
                setRenomeando(menuContexto.id);
                setMenuContexto(null);
            }}
            className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors">
                Renomear
            </button>
          </div>
        )}
    </div>
  );
}

