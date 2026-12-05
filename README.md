# React Advanced Explorer

Aplicação modular desenvolvida como atividade prática do curso Full Stack Web Development da Master D, com foco na exploração de funcionalidades avançadas do React.

## Objetivos

Explorar conceitos de desempenho, modularização, reutilização de componentes, tratamento de erros e integração com APIs externas.

## Funcionalidades

- Navegação entre Dashboard, Reports e Settings.
- Code Splitting e Lazy Loading.
- Suspense para carregamento de componentes.
- Error Boundaries com simulação de erros e recuperação.
- Modal reutilizável através de React Portals.
- Controle de foco utilizando referências.
- Custom Hook useFetch.
- Integração com a API JSONPlaceholder.
- Gerenciamento de loading, dados e erros.
- Cancelamento de requisições com AbortController.
- Interface responsiva com tema escuro e dourado.

## Tecnologias

- React
- React Router
- JavaScript
- JSX
- HTML5
- CSS3
- Vite
- ESLint
- JSONPlaceholder API
- Git e GitHub

## Estrutura do projeto

```text
src/
├── components/
│   ├── Dashboard.jsx
│   ├── Reports.jsx
│   ├── Settings.jsx
│   ├── Navigation.jsx
│   ├── Modal.jsx
│   ├── FocusedInput.jsx
│   └── UserList.jsx
├── errors/
│   └── ErrorBoundary.jsx
├── hooks/
│   └── useFetch.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Como executar

Instale as dependências:

```bash
npm install
```

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

## Verificação do código

```bash
npm run lint
npm run build
```

## Conceitos praticados

- Componentes funcionais e componentes de classe.
- Props, children e gerenciamento de estado.
- Importações dinâmicas.
- React.lazy e Suspense.
- getDerivedStateFromError e componentDidCatch.
- ReactDOM.createPortal.
- useState, useEffect, useRef e useImperativeHandle.
- ForwardRef e Custom Hooks.
- Fetch API, async/await e AbortController.
- CSS Grid, Flexbox e Media Queries.
- Versionamento incremental com Git.

## API utilizada

https://jsonplaceholder.typicode.com/users

## Autor

**Samyr de Andrade Benício da Silva**

Estudante de Full Stack Web Development - Master D.

## Estado do projeto

Funcionalidades do exercício implementadas. Lint e build executados com sucesso.
