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
            <Janela titulo="Sobre Mim" janelas={() => janelaFrente('sobre')} isAtiva={janelaAtiva === 'sobre'} fechar={() => fecharJanela('sobre')} minimizar={() => setMinimizar('sobre')} isMinimizada={janelasMinimizadas.includes('sobre')}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(59,130,246,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 500, fontSize: 18, color: 'var(--text-accent)', flexShrink: 0 }}>KM</div>
                  <div>
                    <p style={{ fontSize: 17, fontWeight: 500, margin: 0 }}>Kaio Marroque</p>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: '4px 0 0' }}>Desenvolvedor Full Stack em formação · IFES</p>
                  </div>
                </div>

                <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.7, borderLeft: '2px solid #3b82f6', paddingLeft: 12 }}>
                  Comecei querendo ser físico, mas a programação me encontrou no meio do caminho. Troquei de curso, aprendi do zero e hoje trabalho no desenvolvimento de um sistema real para o Tribunal de Justiça do ES. Este projeto é a prova do que construí sozinho.
                </p>

                <div style={{ borderTop: '0.5px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                  <p style={{ fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,0.4)', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tecnologias</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {['React', 'TypeScript', 'Laravel', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker', 'Java', 'Python'].map(tech => (
                      <span key={tech} style={{ fontSize: 12, padding: '4px 10px', borderRadius: 6, background: 'rgba(59,130,246,0.1)', color: '#60a5fa', border: '0.5px solid rgba(59,130,246,0.3)' }}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div style={{ borderTop: '0.5px solid rgba(255,255,255,0.1)', paddingTop: '1rem', display: 'flex', gap: 12 }}>
                  <a href="https://github.com/kaiomarroque" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'rgba(255,255,255,0.6)', textDecoration: 'none', padding: '6px 12px', border: '0.5px solid rgba(255,255,255,0.2)', borderRadius: 6 }}>GitHub</a>
                  <a href="https://www.linkedin.com/in/kaio-marroque-b8b27924a/" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'rgba(255,255,255,0.6)', textDecoration: 'none', padding: '6px 12px', border: '0.5px solid rgba(255,255,255,0.2)', borderRadius: 6 }}>LinkedIn</a>
                </div>
              </div>
            </Janela>
          )}

          {id === 'projetos' && (
            <Janela 
                titulo={diretorioAtual.length > 0 ? "Pasta: " + arquivos.find(arq => arq.id === diretorioAtual[diretorioAtual.length - 1])?.nome || "Projetos" : 'Meus projetos'}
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