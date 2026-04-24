# Valenno

Site institucional da Valenno com a página de notícias consumindo a API do bot.

## Configuração das notícias

Crie um arquivo `.env.local` com:

```bash
VITE_NEWS_API_BASE=http://147.15.36.147:8000
```

Esse valor aponta para a API FastAPI exposta pelo bot. Se o IP mudar, basta atualizar a variável sem mexer no código.
