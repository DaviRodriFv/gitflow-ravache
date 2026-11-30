# gitflow-ravache

Aplicação Node.js "Hello World" com Docker e deploy via GitHub Actions, desenvolvida seguindo o modelo **GitFlow**.

## Como rodar

```bash
npm install
npm start          # http://localhost:3000
npm test
```

## Docker

```bash
docker build -t gitflow-ravache .
docker run -p 3000:3000 gitflow-ravache
```

## GitFlow

- `main`: código em produção (cada merge gera deploy)
- `develop`: integração das features
- `feature/*`: novas funcionalidades, criadas a partir de `develop`
- `release/*`: preparação de versão, mesclada em `main` e `develop`
- `hotfix/*`: correções urgentes a partir de `main`

## CI/CD

O workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) roda os testes em todo push/PR para `main` e `develop`. Em push para `main` ou tag `v*`, constrói a imagem Docker e publica no GitHub Container Registry (`ghcr.io`).
