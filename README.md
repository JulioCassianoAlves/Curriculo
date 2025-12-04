# Currículo Profissional

Este projeto é um site de currículo profissional moderno, construído com HTML, CSS e JavaScript, servido por Deno e containerizado com Docker.

## Funcionalidades

- Design responsivo e moderno (Glassmorphism).
- Ícones de redes sociais e certificações.
- Seções para Experiência, Educação, Certificações e Projetos.
- Efeito de "glow" nos cards.

## Desenvolvimento Local

### Pré-requisitos

- [Deno](https://deno.land/) instalado.

### Rodando o projeto

1. Clone o repositório.
2. Navegue até a pasta do projeto.
3. Execute o comando:

```bash
deno task dev
```

O servidor iniciará em `http://localhost:8080`.

## Deploy com Docker

### Pré-requisitos

- [Docker](https://www.docker.com/) e Docker Compose instalados.

### Rodando com Docker Compose (Desenvolvimento/Simples)

```bash
docker-compose up -d --build
```

O site estará acessível em `http://localhost:8080`.

## Deploy em Produção (Cloudflare Tunnel)

Para um ambiente de produção mais robusto e seguro, utilizamos um segundo arquivo compose `docker-compose.prod.yml` que configura o Cloudflare Tunnel para expor o serviço sem abrir portas no firewall.

### Estrutura do docker-compose.prod.yml

- **curriculo_web**: O container da aplicação (seu currículo).
- **cloudflared**: Cria um túnel seguro entre sua infraestrutura e a rede da Cloudflare.


### Cloudflare Tunnel (ou Connectors)

Para configurar o Cloudflare Tunnel, siga os passos abaixo:

1. Acesse o [painel da Cloudflare Zero Trust](https://one.dash.cloudflare.com/).
2. Vai na aba Network depois Connectors.
3. Clique no botão "Create tunnel".
4. Select Cloudflared.
5. Dê um nome ao seu túnel (ex: `curriculo`).
6. Clique em "Create tunnel".
7. Copie o token que está dentro do comando que aparece na tela.
8. Clique Proximo.
9. Adicione o subdomínio que deseja usar (ex: `curriculo`) (opcional).
10. Altere o domínio para o seu domínio (ex: `curriculo.seudominio.com`).
11. Em service coloque `http`
12. **Na URL Coloque o `HOSTNAME` ou o IP do conteiner com a porta (ex: `curriculo_web:8080` ou `172.30.0.2:8080`).**
13. Clique em "Complete setup".

### Environment Variables

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

|Variável|Descrição|Default|
|---|---|---|
|TUNNEL_TOKEN|Token do Cloudflare Tunnel (obrigatório para o tunnel funcionar)|N/A|
PORT|Porta que o container vai escutar|8080|

Exemplo:
```env
TUNNEL_TOKEN=seu_token_aqui
PORT=8080
```

### Rodando em Produção

```bash
docker-compose -f docker-compose.prod.yml up -d --build
```

**Nota:** Certifique-se de ter configurado o túnel no painel da Cloudflare Zero Trust para obter o `TUNNEL_TOKEN` e definido o serviço do túnel para o `HOSTNAME` ou `IP` do conteiner (ex: `curriculo_web:8080` ou `172.30.0.2:8080`).
