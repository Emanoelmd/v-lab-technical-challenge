# CourseSphere - Plataforma de Gestão de Cursos

Este projeto é uma aplicação Front-end desenvolvida como parte de um desafio técnico. O objetivo foi criar uma plataforma de listagem e gerenciamento de cursos, com foco em arquitetura limpa, performance e uso de **React Hooks**.

---

## 🎯 Destaque Técnico: Uso de React Hooks e Atomic Design

O núcleo da aplicação foi construído baseando-se inteiramente em componentes funcionais onde foi utilizado do **Atomic Design** e **React Hooks**, garantindo um código limpo e moderno. Abaixo, detalho como os hooks foram empregados para gerenciar a lógica do sistema:

### 1. Gerenciamento de Estado (`useState`)
Utilizado amplamente para controlar a interatividade da UI e dados locais.
* **Controle de Modais:** Abertura e fechamento de modais (`isModalOpen`).
* **Dados de Formulários:** Captura de inputs de login e criação de cursos (`email`, `password`, `courseData`).
* **Listas e Filtros:** Armazenamento de cursos, aulas e termos de busca (`lessons`, `searchTerm`).

### 2. Efeitos Colaterais e Ciclo de Vida (`useEffect`)
Essencial para sincronização com o "mundo externo" (API e DOM).
* **Data Fetching:** Carregamento inicial de cursos e aulas ao montar os componentes.
* **Event Listeners:** Detecção de cliques fora de menus dropdown para fechá-los automaticamente.
* **Sincronização:** Atualização da lista de notificações quando o usuário logado muda.

### 3. Contexto Global e Autenticação (`useContext`)
Para evitar *prop drilling*, utilizei a Context API combinada com hooks.
* **AuthContext:** Gerencia o estado global do usuário (logado/deslogado) e fornece funções como `login` e `logout` para toda a árvore de componentes.

### 4. Referências Mutáveis (`useRef`)
Utilizado para acessar elementos do DOM diretamente sem forçar re-renderizações desnecessárias.
* **Click Outside Logic:** Referência aos containers de dropdown (Perfil e Notificações) para detectar cliques externos e fechar os menus.

### 5. Custom Hooks (`useAuth`)
Criação de hooks próprios para encapsular lógica complexa e reutilizável.
* **`useAuth`:** Abstrai o uso do `useContext(AuthContext)`, facilitando a importação e uso dos dados do usuário em qualquer página (ex: `const { user } = useAuth()`).

Adotei a metodologia **Atomic Design** para organizar os componentes. Isso permite isolar responsabilidades e facilita a reutilização de código.
* **Atoms:** Componentes indivisíveis e sem lógica de negócio complexa (ex: `Button`, `Input`).
* **Molecules:** Agrupamento de átomos que formam uma unidade funcional (ex: `LessonCard`, `FormField`).
* **Organisms:** Componentes complexos que formam seções distintas da interface (ex: `TopBar`, `CourseInfoPanel`, `CourseDetailsPanel`).
* **Pages:** Onde os organismos são organizados para formar a tela final (ex: `Dashboard`, `Login`).

**Arquitetura de Diretorios:**

```text
src/
├── components/          # Atomic Design
│   ├── atoms/           # Componentes base (Botões, Inputs, Labels)
│   ├── molecules/       # Componentes compostos (Cards, Campos de Form)
│   └── organisms/       # Seções complexas (TopBar, Sidebars, Modais)
│
├── contexts/            # Gerenciamento de estado global (AuthContext)
├── hooks/               # Custom Hooks reutilizáveis (useAuth)
├── pages/               # Telas da aplicação (Login, Dashboard)
└── services/            # Integração com API/Backend (Axios)
```
---

## 🛠 Tecnologias Utilizadas

* **React** (Vite)
* **Tailwind CSS** (Estilização responsiva e moderna)
* **JSON Server** (Simulação de API RESTful)
* **React Router DOM** (Navegação e proteção de rotas)
* **Axios** (Requisições HTTP)

---

## 🚀 Instalação e Execução

Para rodar o projeto localmente, você precisará de **dois terminais** abertos (um para o Front-end e outro para o Back-end simulado).

### 1. Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### 2. Instalação das Dependências
No terminal, na raiz do projeto, execute:

```bash
npm install
```

### 3. Executando a API (JSON Server)
Em um terminal, inicie o servidor na porta 3000:
```bash
npx json-server db.json --port 3000
```
**Importante**: Mantenha este terminal aberto. O sistema não funcionará sem ele.

### 4. Executando o Frontend
Em um segundo terminal, inicie a aplicação React:
```bash
npm run dev
```
Acesse o link gerado (geralmente http://localhost:5173).

## 👥 Guia de Uso e Funcionalidades
O sistema possui controle de permissão granular. Utilize as credenciais abaixo para testar os diferentes fluxos.

**Senha Padrão**: A senha para todos os usuários é `123456`.

### Cenário 1: O Criador (Admin) ###

**Login:** `criador@email.com`

Este usuário possui permissão total sobre seus cursos.

1. **Dashboard:** Visualize seus cursos (Badge "CRIADOR").

2. **Gerenciamento:**

- Abra o painel lateral de um curso.

- Edite informações ou exclua o curso (somente o criador pode fazer isso).

- Convide instrutores digitando o e-mail (ex: `instrutor@email.com`).

3. **Aulas:** Crie, edite e exclua qualquer aula dentro do seu curso.

### Cenário 2: O Instrutor Convidado ###

**Login:** `instrutor@email.com`

Este usuário colabora em cursos de terceiros.

1. **Dashboard:** Visualize os cursos onde foi adicionado (Badge "INSTRUTOR").

2. **Limitações:**

- Tente excluir um curso que não é seu: Ação Bloqueada.

- Tente remover outro instrutor: Ação Bloqueada.

3. **Colaboração:**

- Entre na sala de aula.

- Crie uma nova aula.

- Tente editar/excluir uma aula feita pelo Criador: Bloqueado (Você só gerencia suas próprias aulas).

## 🤖 Observação sobre Desenvolvimento ##

Este sistema foi desenvolvido com o auxílio de ferramentas de **Inteligência Artificial Generativa** para otimização do processo de codificação, prototipação, refatoração de componentes, implementação de responsividade e documentação, visando agilidade e aplicação de boas práticas de Clean Code.

## 👨‍💻 Autor
Desenvolvido por **Elinaldo Emanoel de Melo Macedo**.

Contatos: 
* **E-mail Educacional:** eemm@cin.ufpe.br 
* **E-mail Profissional:** emanoelmacedo.ctt@gmail.com
* **Linkedin:** https://www.linkedin.com/in/emanoel-macedo-3aa490149/
