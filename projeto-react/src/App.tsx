import { useEffect, useState } from 'react'
import { Icone } from './components/Icone';
import { Janela } from './components/Janela';
import { Terminal } from './components/Terminal';
import { Taskbar } from './components/Taskbar';
import { Explorador, type ItemArquivamento } from './components/Explorador';
import { EditarBloco } from './components/Editor';
import { JanelaCriacao } from './components/JanelaCriacao';
import api from './api';

function App() {
  const [hora, setHora] = useState(new Date());
  const [arquivoAberto, setArquivoAberto] = useState<ItemArquivamento | null>(null);
  const [janelasAbertas, setJanelasAbertas] = useState<string[]>([]);
  const [janelasMinimizadas, setJanelasMinimizadas] = useState<string[]>([]);
  const [janelaAtiva, setJanelaAtiva] = useState<string | null>(null);
  const [diretorioAtual, setDiretorioAtual] = useState<number[]>([]);
  const [abrirCriacao, setAbrindoCriacao] = useState(false); 

  const [arquivos, setArquivos] = useState<ItemArquivamento[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    api.get('/api/arquivos')
      .then(response => {
        setArquivos(response.data);
      })
      .finally(() => {
        setCarregando(false);
      });
  }, []);

  const abrirJanela = (id: string) => {
    if (!janelasAbertas.includes(id)) {
      setJanelasAbertas([...janelasAbertas, id]);
    }
    if (janelasMinimizadas.includes(id)) {
      setMinimizar(id);
    }
  };

  const fecharJanela = (id: string) => {
    if (id === 'projetos') {
      setDiretorioAtual([]);
    }
    setJanelasAbertas(janelasAbertas.filter(j => j !== id));
    setJanelasMinimizadas(janelasMinimizadas.filter(m => m !== id));
  };

  const setMinimizar = (id: string) => {
    if (janelasMinimizadas.includes(id)) {
      setJanelasMinimizadas(janelasMinimizadas.filter(m => m !== id));
    } else {
      setJanelasMinimizadas([...janelasMinimizadas, id]);
    }
  }

  const janelaFrente = (id: string) => {
    if (janelaAtiva === null || janelaAtiva !== id) {
      setJanelaAtiva(id);
    }
  }

  useEffect(() => {
    const intervalo = setInterval(() => setHora(new Date()), 1000);
    return () => clearInterval(intervalo);
  }, []);

  const horaFormatada = hora.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  if (carregando) {
    return (
        <main className="h-screen w-full bg-black flex items-center justify-center text-white">
            <p>Carregando...</p>
        </main>
    );
  }

  return (
    <main className="h-screen w-full bg-black flex items-center justify-center text-white overflow-hidden font-sans">
      <section className="fixed top-10 left-6 flex flex-col gap-8">
          <Icone label="Sobre" emoji="👤" aoClicar={() => {abrirJanela('sobre'); janelaFrente('sobre')}} isMinimizada={false}/>
          <Icone label="Projetos" emoji="💻" aoClicar={() => {abrirJanela('projetos'); janelaFrente('projetos')}} isMinimizada={false}/>
          <Icone label="Terminal" emoji="📟" aoClicar={() => {abrirJanela('terminal'); janelaFrente('terminal')}} isMinimizada={false}/>
      </section>

      {janelasAbertas.map((id) => (
        <div key={id}>
          {id === 'sobre' && (
            // MUDANÇA: Removido o 'voltar' aqui. O Sobre não precisa de navegação.
            <Janela titulo="Sobre Mim" janelas={() => janelaFrente('sobre')} isAtiva={janelaAtiva === 'sobre'} fechar={() => fecharJanela('sobre')} minimizar={() => setMinimizar('sobre')} isMinimizada={janelasMinimizadas.includes('sobre')}>
              <p className="text-lg">Olá! Eu sou o Kaio, desenvolvedor Full Stack...</p>
            </Janela>
          )}

          {id === 'projetos' && (
            <Janela 
                titulo={diretorioAtual.length > 0 ? "Pasta: " + arquivos.find(arq => arq.id === diretorioAtual[diretorioAtual.length - 1])?.nome || "Projetos" : 'Meus projetos'}
                // MUDANÇA: O voltar agora só existe se diretorioAtual.length > 0. 
                // Se for undefined, o botão desaparece visualmente na Janela.
                voltar={diretorioAtual.length > 0 ? () => setDiretorioAtual(prev => prev.slice(0, -1)) : undefined} 
                janelas={() => janelaFrente('projetos')} 
                isAtiva={janelaAtiva === 'projetos'} 
                fechar={() => fecharJanela('projetos')} 
                minimizar={() => setMinimizar('projetos')} 
                isMinimizada={janelasMinimizadas.includes('projetos')}
            >
                <Explorador
                    itens={arquivos} 
                    setItens={(novaLista) => setArquivos(typeof novaLista === 'function' ? novaLista(arquivos) : novaLista)}
                    abriEditor={(arq) => setArquivoAberto(arq)} 
                    diretorio={diretorioAtual} 
                    setDiretorio={setDiretorioAtual}
                />
                <div className="mt-4 pt-4 border-t border-white/10 flex justify-end">
                    <button 
                        onClick={() => setAbrindoCriacao(true)} // 'setAbrindoCriacao' é o novo estado que você criará
                        className="text-xs bg-white/5 hover:bg-blue-600/20 text-blue-400 border border-blue-600/30 px-3 py-1.5 rounded transition-all active:scale-95 flex items-center gap-2"
                    >
                        <span>+</span> Novo Item
                    </button>
                </div>           
            </Janela>
          )}

          {id === 'terminal' && (
            // MUDANÇA: Removido o 'voltar' do terminal, pois ele não deve navegar nas pastas de projetos.
            <Janela titulo="Terminal" janelas={() => janelaFrente('terminal')} isAtiva={janelaAtiva === 'terminal'} fechar={() => fecharJanela('terminal')} minimizar={() => setMinimizar('terminal')} isMinimizada={janelasMinimizadas.includes('terminal')}>
              <Terminal arquivos={arquivos} setArquivos={setArquivos} diretorio={diretorioAtual} setDiretorio={setDiretorioAtual}/>
            </Janela>
          )}
        </div>
      ))}

      {abrirCriacao && (
        <JanelaCriacao 
            fechar={() => setAbrindoCriacao(false)}
            diretorioAtual={diretorioAtual}
            aoCriar={(novoItem) => {
              const itemTemporario = { ...novoItem, id: -Date.now() } as ItemArquivamento;
              setArquivos(prev => [...prev, itemTemporario]);
              setAbrindoCriacao(false);

              api.post('/api/arquivos', novoItem)
                  .then(response => {
                      setArquivos(prev => prev.map(arq => arq.id === itemTemporario.id ? response.data : arq));
                  })
                  .catch(() => {
                      setArquivos(prev => prev.filter(arq => arq.id !== itemTemporario.id));
                  })                                  
              }}
            arquivos={arquivos}
            />
      )}

      {arquivoAberto !== null && (
        <EditarBloco
          setArquivos={setArquivos}
          arquivo={arquivoAberto}
          isAtiva={janelaAtiva === 'editor'}
          janelas={() => janelaFrente('editor')}
          isMinimizada={janelasMinimizadas.includes('editor')}
          minimizar={() => setMinimizar('editor')}
          fechar={() => setArquivoAberto(null)}
          aoSalvar={(id, cont) => 
            api.put(`/api/arquivos/${id}`, { conteudo: cont })
              .then(response => {
                setArquivos(prev => prev.map(arq => 
                  arq.id === id ? response.data : arq
                ));
                setArquivoAberto(null);
              })
          }
          diretorio={diretorioAtual}
          setDiretorio={setDiretorioAtual}
          arquivos={arquivos}
          setArquivoAberto={setArquivoAberto}
        />
      )}
      
      <Taskbar
        janelasAbertas={janelasAbertas}
        janelasMinimizadas={janelasMinimizadas}
        minimizarJanela={setMinimizar}
        hora={horaFormatada}
        abrirMenu={() => abrirJanela('sobre')}
      />
    </main>
  )
}

export default App