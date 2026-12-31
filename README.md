# NambaloChat

O **NambaloChat** é uma aplicação web de comunicação e marketplace criada por **Mário Nambalo**, estudante universitário de Engenharia Informática em Angola.

A aplicação permite conversar com amigos e familiares, partilhar histórias e publicações multimédia num feed único e publicar produtos numa loja integrada.

**Aplicação:** https://marionambalo-coder.github.io/NambaloChat/

## Funcionalidades

- Conta com registo, login, recuperação de senha e sessão persistente
- Conversas em tempo real
- Feed único de publicações de texto, fotografias, vídeos e música
- Histórias, gostos, comentários, republicações, partilhas e publicações guardadas
- Pesquisa global de pessoas, produtos e publicações
- Marketplace com vendedores, produtos e categorias
- Carrinho, checkout e acompanhamento de encomendas
- Histórias temporárias com duração de 24 horas
- Notificações de mensagens, gostos, comentários e encomendas
- Estado online e confirmação de leitura nas mensagens
- Perfil pessoal e contactos

## Tecnologias

- HTML, CSS e JavaScript
- Supabase Auth, Database, Storage e Realtime
- Progressive Web App com manifest e service worker
- GitHub Pages

As publicações multimédia usam ligações públicas HTTP/HTTPS para os ficheiros; o projeto não configura um serviço de carregamento de ficheiros.

## Executar localmente

Não é necessário instalar dependências para abrir uma versão estática.

1. Clone o repositório:

   ```bash
   git clone https://github.com/marionambalo-coder/NambaloChat.git
   cd NambaloChat
   ```

2. Inicie um servidor HTTP local:

   ```bash
   python3 -m http.server 8080
   ```

3. Acesse `http://localhost:8080` no navegador.

## Estrutura

- `index.html` — interface principal da aplicação, feed e navegação
- `manifest.json` — metadados da Progressive Web App
- `sw.js` — service worker para suporte offline
- `icon.svg` — ícone da aplicação
- `sitemap.xml` — mapa do sítio para mecanismos de pesquisa

## Segurança

A aplicação utiliza a chave pública anónima do Supabase. O acesso aos dados é controlado pelas políticas Row Level Security (RLS), que definem quais utilizadores podem consultar ou alterar cada recurso.

Não adicione chaves privadas de serviços ou credenciais sensíveis no código front-end.

## Autor

Desenvolvido por **Mário Nambalo**, Angola.

## Licença

Ainda não foi definida uma licença para este projeto.
