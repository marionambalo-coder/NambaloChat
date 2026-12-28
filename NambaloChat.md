# NambaloChat

Aplicativo de chat criado e desenvolvido pelo jovem programador iniciante **Mário Nambalo**, estudante universitário de Engenharia Informática do 1.º ano, em Angola.

Conversa com amigos e família, envia mensagens e fotos, rápido e grátis.

## Usar o aplicativo

https://marionambalo-coder.github.io/NambaloChat/

## Versão moderna — Supabase em tempo real (2026-12-28)

Todas as funcionalidades funcionam agora de verdade, ligadas à base de dados **Supabase** (projeto `NambaloChat`, `cbcciudivwxjawvvnzlp`):

- **Conta real** — registo, login, recuperar senha e sessão guardada (Supabase Auth)
- **Feed em tempo real** — publicar (com foto), gostos, comentários e apagar; aparece para todos ao instante
- **Marketplace real** — produtos e vendedores na base de dados, pesquisa e categorias, página do produto e da loja
- **Painel do vendedor** — criar a tua loja e publicar produtos com foto e preço
- **Checkout e encomendas** — encomenda registada na base de dados e visível nas Ferramentas
- **Conversas em tempo real** — mensagens guardadas, estado online, ✓✓ de leitura e notificações
- **Comunidade** — grupos reais: criar, entrar/sair e publicar no grupo
- **Contactos** — lista de todas as pessoas registadas; tocar em “Mensagem” abre a conversa
- **Histórias (24h)** — publicar foto/texto; desaparecem ao fim de 24 horas
- **Notificações** — gostos, comentários, mensagens e encomendas avisam o destinatário
- **Pesquisa global** — pessoas, produtos, comunidades e publicações
- **Fotos** — carregadas para o Storage do Supabase (bucket `media`) e ligadas aos posts/produtos/perfil

### Tabelas no Supabase

`profiles`, `posts`, `likes`, `comments`, `sellers`, `products`, `orders`, `chats`, `messages`, `communities`, `community_members`, `community_posts`, `contacts`, `stories`, `notifications` — todas com Row Level Security (RLS) e Realtime ativo.

> A chave *anon/publishable* usada no `index.html` é pública por design: a segurança é feita pelas políticas RLS, que só permitem a cada utilizador ler/escrever os seus próprios dados.

## Autor

Mário Nambalo, Angola
