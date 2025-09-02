# React + TypeScript Study App

Projeto de estudo para a prova: Vite + React + TypeScript, com **componentes**, **rotas** (react-router), **hooks** (`useState`, `useEffect`, `useParams`, `useNavigate`), **props**, **listagem de dados**, **imagens estáticas e dinâmicas**, **versionamento** e **README**.

## Como usar este template

1. **Crie um projeto novo com Vite** (não use `-template` se preferir copiar os arquivos depois):
   ```bash
   npm create vite@latest meu-app -- --template react-ts
   cd meu-app
   npm install
   ```
2. **Copie** as pastas `src/` e `public/` deste template para dentro do seu projeto, **substituindo** as existentes.
3. Rode:
   ```bash
   npm run dev
   ```

## Estrutura
- `src/components` → `Header`, `Footer`
- `src/pages` → `Home`, `About`, `Contact`, `Users`, `UserDetails`, `NotFound`
- `src/data/users.ts` → tipos e dados de exemplo
- `src/assets/logo.svg` → imagem estática importada
- `public/` → pode armazenar imagens públicas acessíveis por URL
- `App.tsx` → rotas e navegação
- `main.tsx` → BrowserRouter + App

## Versão / Commits
Recomenda-se commits pequenos e frequentes:
- `chore: inicia projeto Vite React TS`
- `refactor: limpa boilerplate`
- `feat: cria componentes Header/Footer`
- `feat: configura rotas`
- `feat: lista usuários e detalhes`
- `docs: atualiza README`

### Comandos Git
```bash
git init
git add .
git commit -m "chore: inicia projeto"
git branch -M main
git remote add origin <url-do-seu-repo>
git push -u origin main
```

## Imagens
- **Estática**: `import logo from './assets/logo.svg'` e usar `<img src={logo} />`
- **Dinâmica**: URL no dado (ex.: `https://i.pravatar.cc/150?img=3`)

## Compactar / Descompactar (Manipulação)
- **Windows**: clique direito na pasta → *Send to* → *Compressed (zipped) folder*.
- **macOS**: clique direito → *Compress*.
- **Linux (CLI)**:
  ```bash
  zip -r projeto.zip .
  unzip projeto.zip -d destino/
  ```

## Dicas para Prova
- Verifique `useParams` e `useNavigate` em `/users/:id`.
- Cheque keys em listas (`key={user.id}`).
- Garanta imports corretos e tipagem dos dados (`User`).
- Rodar e testar a navegação antes de entregar.
