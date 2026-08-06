# 🖥️ Simulando um SO na Web

Um simulador de sistema operacional rodando no navegador, com gerenciamento real de arquivos e pastas, terminal interativo e interface inspirada em desktops modernos.

---

## 💡 Motivação

Sempre tive curiosidade sobre como sistemas operacionais funcionam por dentro. Decidi transformar essa curiosidade em um projeto real, construindo um SO no navegador, com todas as camadas de uma aplicação profissional: frontend, backend, banco de dados e infraestrutura.

---

## ✨ Funcionalidades

- 📁 Criar, renomear, mover e excluir arquivos e pastas
- 📝 Editor de texto integrado com salvamento automático
- 💻 Terminal interativo com comandos (`ls`, `cd`, `criar`, `rm`)
- 🪟 Janelas arrastáveis, minimizáveis e com foco independente
- 🔄 Persistência real de dados via API REST + PostgreSQL
- ⚡ Atualizações otimistas para resposta instantânea na UI

---

## 🛠️ Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Frontend | React + TypeScript + Tailwind CSS |
| Backend | Laravel (PHP) |
| Banco de Dados | PostgreSQL |
| Infraestrutura | Docker + Docker Compose |
| HTTP Client | Axios |

---

## 🏗️ Arquitetura

```
┌─────────────────┐       API REST        ┌─────────────────┐
│   React (Shell) │ ◄──────────────────► │ Laravel (Kernel) │
│   :5173         │                       │   :8000          │
└─────────────────┘                       └────────┬────────┘
                                                   │
                                          ┌────────▼────────┐
                                          │   PostgreSQL     │
                                          │   (Memória)      │
                                          └─────────────────┘
```

O projeto segue a metáfora de um sistema operacional real:
- **Shell** → React (interface gráfica)
- **Kernel** → Laravel (lógica e regras de negócio)
- **Memória** → PostgreSQL (persistência de dados)
- **Hardware** → Docker (ambiente isolado e reproduzível)

---

## 🚀 Como rodar localmente

### Pré-requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop)
- [Node.js 18+](https://nodejs.org)

### 1. Clone o repositório

```bash
git clone https://github.com/kaiomarroque/Simulando-um-SO-na-WEB.git
cd Simulando-um-SO-na-WEB
```

### 2. Suba o backend com Docker

```bash
docker-compose up --build
```

Aguarde a mensagem `Server running on [http://0.0.0.0:8000]`.

### 3. Configure e rode o frontend

```bash
cd projeto-react
cp .env.example .env
npm install
npm run dev
```

### 4. Acesse no navegador

```
http://localhost:5173
```

---

## 📁 Estrutura do Projeto

```
Simulando-um-SO-na-WEB/
├── backend/                  # Laravel (API REST)
│   ├── app/
│   │   ├── Http/Controllers/ # Controllers da API
│   │   └── Models/           # Models Eloquent
│   ├── database/
│   │   └── migrations/       # Migrações do banco
│   └── routes/
│       └── api.php           # Rotas da API
├── projeto-react/            # React (Frontend)
│   └── src/
│       ├── components/       # Componentes da UI
│       ├── api.ts            # Configuração do Axios
│       └── App.tsx           # Componente raiz
├── Dockerfile
└── docker-compose.yml
```

---

## 🔌 Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/arquivos` | Lista todos os arquivos |
| POST | `/api/arquivos` | Cria um novo arquivo ou pasta |
| PUT | `/api/arquivos/{id}` | Atualiza nome ou conteúdo |
| DELETE | `/api/arquivos/{id}` | Remove (com cascade nos filhos) |

---

## 📌 Próximas funcionalidades

- [ ] Autenticação de usuários
- [ ] Mover arquivos entre pastas via drag and drop
- [ ] Mais comandos no terminal (`cat`, `mv`, `cp`)
- [ ] Temas customizáveis

---

## 👨‍💻 Autor

**Kaio Marroque** — [LinkedIn](https://www.linkedin.com/in/kaio-marroque-b8b27924a/) · [GitHub](https://github.com/kaiomarroque)