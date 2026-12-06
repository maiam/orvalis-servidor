# Orvalis — servidor

Servidor do **Orvalis** (multiplayer co-op; depois contas e nuvem). O jogo fica em `maiam/mundoblocos-2d`
(`orvalis.pensamentos.online`); este é só o backend (ADRs 0015 e 0016 do jogo).

**Salas do Titã (ADR 0104 e 0115 do jogo).** As salas fixas são as `TITAN_ROOMS` do jogo (hoje **Titã 1**, número 101, e **Orvalis 1**, número 102, ADR 0138 do jogo: cada sala usa o gerador do seu mundo; **desde o protocolo 6 a sala 102 é a Aldeia da Costa** (ADR 0142 do jogo: mapa feito à mão, seed 128064, `def.terrain = 'costa'`; o arquivo antigo da sala, de relevo por ruído, é recusado na leitura e a sala começa limpa); **desde o protocolo 10 (ADR 0155 do jogo) os NPCs seguem o roteiro do dia — o Bento e a Amélia Barrodoce trabalham, encontram-se ao meio-dia no cruzamento, voltam e dormem nas camas da Casa 2 (a Costa é a **v107** desde a ADR 0160 do jogo, Fase 4: a Amélia cuida dos cercados — alimenta os animais até 6 de cada espécie, pegando comida no baú da Casa 2 — e a galinha aceita também sementes de beterraba, abóbora e melancia; a v106 (Fase 3): o Bento cuida da horta — 6 plantas de cada cultura, colhe e guarda o excedente no baú da Casa 2 — e a criação tem ao menos 2 de cada espécie; a v105 (ADR 0158):  casas mobiliadas (ADR 0157), um Baú de Carvalho de 27 espaços em cada casa e 8 tochas de parede acesas; a sala **migra** qualquer arquivo salvo da Costa mais velho (v102–v106) para a versão atual ao subir, mantendo as edições (v0.250.1: completa os cercados até 2 por espécie), e ainda abre os arquivos salvos da v106, v105, v104, v103 e v102 e recusa o da v101), e a sala abre e fecha as portas por eles**; **desde o protocolo 12 (ADR 0161 do jogo) a sala manda a mensagem `crops` a todos quando a horta muda (plantar, crescer, colher), em vez de só no `welcome`**; **desde o protocolo 9 (ADR 0152 do jogo) a sala simula os NPCs da aldeia (o Bento Barrodoce, fazendeiro: anda pela horta e fala ao toque; não sofre dano e o Grunho o ignora) e manda `npcs` a quem está perto**; **desde o protocolo 8 (ADR 0149 do jogo) a sala 102 é a Costa v102, com as casas e o celeiro (a v101 é recusada: a sala recomeça e o arquivo antigo fica na cópia `.bak`)**; **desde o protocolo 7 (ADR 0147 do jogo) a sala 102 é a Costa v101, com 4 acampamentos de 12 Grunhos (mob inimigo que o servidor simula e que fere quem se aproxima); o arquivo salvo da versão 100 (sem acampamentos) é recusado, a sala recomeça e o armazenamento guarda o antigo em `sala-102.json.antes-<pacote>.bak`;** no Orvalis a **fauna de fazenda** é da sala desde o protocolo 4 — o servidor a simula ao redor dos jogadores e a grava no arquivo da sala —, e, desde o protocolo 5, **a pesca** (a boia corre no servidor e é só do dono) **e os botes** (compartilhados pela sala, um piloto por bote, posição conferida pelo servidor)) : salas **cooperativas de sobrevivência** do mundo Titã (`?mundo=titan`), até 10 jogadores ao mesmo tempo, entrada só com nome, sem combate entre jogadores. Cada sala é um mundo compartilhado **salvo em disco**: o que se faz nela, os baús, braseiros e a bolsa de cada jogador (pelo nome) ficam guardados para a próxima entrada; os itens no chão são da sala (quem pega primeiro leva). Desde o protocolo 11, a sala processa a organização da bolsa, fabricação e alimentação e envia ao jogador o inventário atualizado. O servidor é autoritativo: as regras são as do jogo, vindas de `vendor/orvalis-net.cjs` (a `TitanRoom` do jogo, empacotada — **nunca edite à mão**; atualize com `npm run sync-net`). Protocolo: `TITAN_PROTOCOL_VERSION` (`src/net/titan/protocol.ts` no jogo); relógio de 10×/s com passo limitado a 0,25 s; gravação em `sala-101.json`; **desde a v0.243.0 do jogo (ADR 0160, Fase 2) o arquivo da sala 102 guarda também as bolsas dos NPCs (`npcBags`, campo opcional: arquivo antigo devolve o kit inicial; nada disso vai pela rede)**.

> **As salas 1 e 2 do Orvalis 2.5D (Sala 1 e Santuário) saíram** com o jogo 2.5D (v0.183.0 do jogo, ADR 0115): o servidor não as abre mais. Os arquivos `sala-1.json` e `sala-2.json` antigos ficam no disco, sem uso.

| Rota | O que faz |
|---|---|
| `GET /` | Página de teste: entrar numa sala pelo número e ver quem está nela |
| `GET /salas` | JSON `[{ numero, nome, jogadores, maximo }]` (o menu do jogo mostra) |
| `GET /saude` | JSON `{ ok, protocolo, pacote, salas, jogadores, segundosNoAr, dados }` (`dados`: pasta, última gravação, se cada sala veio do disco) |
| `WS /ws` | Protocolo do Titã (`src/net/titan/protocol.ts` no jogo) |

Limites: 16 kB por mensagem; 40 mensagens/s por conexão (acima são ignoradas; acima de 200/s a conexão cai).
Origens permitidas: o jogo, este servidor e `localhost:5173` (troque com `ALLOWED_ORIGINS`,
lista separada por vírgula). **Dados**: um arquivo `sala-<n>.json` por sala em `DATA_DIR` (padrão `~/orvalis-dados`, fora
da pasta do código, que o deploy troca), gravado a cada 15 s quando algo mudou e ao desligar; carregado ao ligar. Se a escrita falhar, a sala continua pendente para a próxima tentativa. O Baú de Carvalho online aceita retirar itens dos 27 espaços. **Cópia de segurança:** antes da primeira regravação feita por um pacote novo do jogo, o arquivo que estava lá vira `sala-<n>.json.antes-<versão>-<commit>.bak` (uma por pacote, nunca sobrescrita) — a rede de segurança das migrações (formato e grade fina, ADR 0032 do jogo). Um salvamento existente ilegível ou incompatível bloqueia a sala. Ela aparece como `bloqueada` em `/saude`, sai de `/salas` e mantém o arquivo intacto. Para reabrir, restaure uma cópia válida antes de reiniciar.

## Rodar
```bash
npm ci
npm start      # http://localhost:3000 (ou a porta de PORT)
npm test
npm run sync-net -- ../mundoblocos-2d   # atualiza o pacote do jogo (rode depois de mudar `src/net/titan` ou as regras do Titã lá)
```

## Hospedagem (Hostinger, app web Node.js)
Subdomínio: `orvalis-servidor.pensamentos.online` (provisório até o domínio próprio do Orvalis).

| Campo no hPanel | Valor |
|---|---|
| Repositório / branch | `maiam/orvalis-servidor` / `main` |
| Versão do Node | 22.x |
| Diretório raiz | `./` |
| Comando de build | *(vazio — não há build)*; se o campo for obrigatório: `npm ci` |
| Arquivo de entrada / comando de início | `server.js` / `npm start` (CommonJS: o carregador da hospedagem usa `require`) |
| Variáveis | nenhuma (a porta vem de `PORT`, definida pela Hostinger) |

**Como testar no ar:** abrir `https://orvalis-servidor.pensamentos.online/`, clicar **Entrar / criar sala** (aparece o
código), abrir outra aba, digitar o código e entrar — as duas abas mostram os dois nomes.

## Regras
- Sem dependência do maiamapps. Regras do jogo não são copiadas: vêm do código `src/titan/` do jogo, empacotado em `vendor/`.
- Publicação: PR para `main` → Verificação (GitHub Actions) verde → mesclar (método *merge*).
