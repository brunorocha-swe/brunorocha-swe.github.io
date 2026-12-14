# Portfólio de Bruno Rocha

[brunorocha-swe.github.io](https://brunorocha-swe.github.io/) reúne a experiência profissional de Bruno Rocha e seis projetos pessoais. O site usa HTML, CSS e JavaScript puro e funciona sem instalação, build ou backend.

## Prévia local

Abra `index.html` no navegador. Para servir a pasta por HTTP, execute `python -m http.server 8080 --bind 127.0.0.1` e acesse [localhost:8080](http://localhost:8080).

O conteúdo inicial está em inglês. O seletor EN/PT salva a preferência no navegador quando há armazenamento local disponível. Os links, o currículo e as perguntas técnicas funcionam mesmo com JavaScript desativado.

## Projetos apresentados

| Projeto | Decisão técnica em destaque |
| --- | --- |
| [Order Processing Platform](https://github.com/brunorocha-swe/Order-Processing-Platform) | Outbox transacional e consumidores idempotentes na recuperação de falhas do RabbitMQ |
| IncidentOps | Reutilização das evidências coletadas ao retomar uma investigação offline |
| Radar de Ofertas | Revisão de envios sem confirmação para evitar publicações duplicadas |
| JobAgent AI | Busca por palavras quando o modelo local está indisponível |
| Portaria | Retiradas em lote com bloqueio transacional e proteção contra duplicidade |
| Podcast Studios | Reaproveitamento de etapas na montagem de vídeos |

O Order Processing Platform tem [guia de demonstração](https://github.com/brunorocha-swe/Order-Processing-Platform/blob/main/docs/demo-walkthrough.md), [decisões de arquitetura](https://github.com/brunorocha-swe/Order-Processing-Platform/tree/main/docs/adr) e [registro de testes](https://github.com/brunorocha-swe/Order-Processing-Platform/blob/main/docs/verification.md). O diagrama `assets/images/order-system.svg` ilustra os quatro serviços ligados ao broker. A captura `assets/images/order-trace.png` vem de `docs/images/order-trace.png` do projeto, sob licença MIT, e mostra uma execução local com pedidos fictícios e pagamentos simulados.

As descrições dos outros cinco projetos se baseiam nas implementações e na documentação locais. Não há links para repositórios privados. O IncidentOps usa evidências fictícias e análise simulada. O Portaria é um MVP.

Os números de experiência profissional seguem o currículo em inglês. A plataforma de varejo atende mais de 22 milhões de clientes ativos. A redução de até 90% se refere às chamadas a outros serviços em endpoints críticos na Pague Menos. A redução de 40% a 80% se refere ao carregamento de telas críticas na Compnet.

## Manutenção

- Edite o conteúdo e os destinos dos links em `index.html`. Mantenha as URLs de perfil e o caminho do currículo em sincronia com `PROFILE` em `js/main.js`.
- Em `js/i18n.js`, use o texto em inglês de cada nó como chave, incluindo a numeração das seções. Confira também os atributos de acessibilidade e metadados.
- Substitua `assets/Bruno-Rocha-Resume.pdf` para atualizar o currículo nos dois idiomas.
- Em `css/style.css`, o menu muda de formato até 800 px. Mantenha a consulta de mídia de `js/main.js` alinhada com esse limite.
- Ao alterar o CSS ou os scripts, atualize os parâmetros de versão em `index.html`. Se mudar `assets/images/social-preview.svg`, exporte também `social-preview.png` em 1200 × 630.

## Verificação e publicação

Antes de publicar, teste os dois idiomas em telas pequenas e grandes, expanda os seis detalhes e confira os links, o menu por teclado, a persistência do idioma e o download do currículo. Execute `node --check js/main.js`, `node --check js/i18n.js` e `git diff --check`.

O GitHub Pages publica a raiz da branch `main` de `brunorocha-swe/brunorocha-swe.github.io`. O arquivo `.nojekyll` mantém os arquivos estáticos.
