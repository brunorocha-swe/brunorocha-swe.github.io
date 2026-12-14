"use strict";

const PORTUGUESE = {
  "customers served by a platform": "clientes atendidos por uma plataforma",
  "I contribute to": "para a qual contribuo",
  "JUL 2025 — PRESENT · REMOTE": "JUL 2025 — ATUAL · REMOTO",
  "Software Engineer · PerformaIT": "Engenheiro de software · PerformaIT",
  "Client: Pague Menos": "Cliente: Pague Menos",
  "Reduced downstream service requests by up to 90% on critical endpoints through response caching and request aggregation, lowering infrastructure load and improving latency.": "Redução de até 90% nas requisições a serviços downstream em endpoints críticos por meio de cache de respostas e agregação de requisições, reduzindo a carga de infraestrutura e melhorando a latência.",
  "Maintain and evolve high-availability backend services for a retail platform serving 22M+ active customers nationwide.": "Manutenção e evolução de serviços backend de alta disponibilidade para uma plataforma de varejo que atende mais de 22 milhões de clientes ativos no Brasil.",
  "APR 2023 — JUN 2025 · HYBRID": "ABR 2023 — JUN 2025 · HÍBRIDO",
  "Software Engineer · Onset Tecnologia": "Engenheiro de software · Onset Tecnologia",
  "Client: Compnet": "Cliente: Compnet",
  "Cut load times on critical system screens by 40–80% with Redis and in-memory caching, while reducing database load.": "Redução de 40–80% no tempo de carregamento de telas críticas com Redis e cache em memória, além da redução de carga no banco de dados.",
  "Built real-time vehicle tracking with SignalR, streaming patrol unit locations with sub-second updates for operational monitoring.": "Desenvolvimento de rastreamento de veículos em tempo real com SignalR, transmitindo a localização de viaturas com atualizações em menos de um segundo para monitoramento operacional.",
  "Implemented route deviation detection with automated alerts and asynchronous event processing with RabbitMQ.": "Implementação de detecção de desvios de rota com alertas automáticos e processamento assíncrono de eventos com RabbitMQ.",
  "FEB 2022 — SEP 2022 · REMOTE": "FEV 2022 — SET 2022 · REMOTO",
  "Software Engineer · Distrito": "Engenheiro de software · Distrito",
  "Built REST APIs with ASP.NET Core and SQL Server using Clean Architecture and test-driven development.": "Desenvolvimento de APIs REST com ASP.NET Core e SQL Server, utilizando Clean Architecture e desenvolvimento orientado a testes.",
  "Improved scalability and reliability through backend refactoring, query optimization, standardized validation, and automated tests.": "Melhoria da escalabilidade e confiabilidade por meio de refatoração do backend, otimização de consultas, padronização de validações e testes automatizados.",
  "Messaging & real-time": "Mensageria e tempo real",
  "Databases & caching": "Bancos de dados e cache",
  "Cloud & delivery": "Nuvem e entregas",
  "Observability & testing": "Observabilidade e testes",
  "Let’s connect": "Vamos nos conectar",
  "Skip to content": "Pular para o conteúdo",
  "Bruno Rocha home": "Bruno Rocha — início",
  "Language selection": "Seleção de idioma",
  "Open navigation": "Abrir navegação",
  "Close navigation": "Fechar navegação",
  "Main navigation": "Navegação principal",
  "About": "Sobre",
  "Experience": "Experiência",
  "Stack": "Tecnologias",
  "Projects": "Projetos",
  "Let’s talk": "Vamos conversar",
  ".NET SOFTWARE ENGINEER": "ENGENHEIRO DE SOFTWARE .NET",
  ".NET Software Engineer": "Engenheiro de software .NET",
  "View projects": "Ver projetos",
  "Download resume": "Baixar currículo",
  "Based in Brazil": "No Brasil",
  "Open to remote opportunities": "Aberto a oportunidades remotas",
  "02 / EXPERIENCE": "02 / EXPERIÊNCIA",
  "Architecture": "Arquitetura",
  "View GitHub profile": "Ver perfil no GitHub",
  "OPEN TO OPPORTUNITIES": "ABERTO A OPORTUNIDADES",
  "Let’s build": "Vamos construir",
  "something": "algo",
  "reliable.": "confiável.",
  "I’m open to international opportunities and software engineering projects. If your team cares about well-built systems, let’s connect.": "Estou aberto a oportunidades internacionais e projetos de engenharia de software. Se a sua equipe valoriza sistemas bem construídos, vamos conversar.",
  "Let’s connect ↗": "Vamos nos conectar ↗",
  "Explore my code ↗": "Conheça meu código ↗",
  "Based in Brazil · Working across time zones": "No Brasil · Trabalhando entre fusos horários",
  "Built with HTML, CSS and JavaScript.": "Feito com HTML, CSS e JavaScript.",
  "Back to top": "Voltar ao topo",
  "Link not available yet": "Link ainda não disponível",
  "Bruno Rocha | .NET Software Engineer": "Bruno Rocha | Engenheiro de software .NET",
  "Open source · Distributed systems": "Código aberto · Sistemas distribuídos",
  "Four services handle orders, inventory, payments and notifications. If a simulated payment fails, the system releases the reserved stock before cancelling the order.": "Quatro serviços cuidam de pedidos, estoque, pagamentos e notificações. Se um pagamento simulado falha, o sistema libera o estoque reservado antes de cancelar o pedido.",
  "What happens if RabbitMQ goes offline?": "O que acontece se o RabbitMQ ficar fora do ar?",
  "The API saves the order and its event in the same database transaction. A worker publishes pending events when RabbitMQ recovers. Consumers record processed message IDs so a retry cannot reserve stock twice.": "A API grava o pedido e o evento na mesma transação. Quando o RabbitMQ volta, um worker publica os eventos pendentes. Cada consumidor registra os IDs das mensagens processadas para evitar uma segunda reserva de estoque.",
  "Architecture decisions": "Decisões de arquitetura",
  "Test results": "Resultados dos testes",
  "Demo guide": "Guia da demonstração",
  "Grafana trace": "Trace no Grafana",
  "Offline demo · Observability": "Demo offline · Observabilidade",
  "An incident investigation tool that builds a timeline from fictional logs, traces and HTTP responses. Each simulated hypothesis links back to the evidence that supports it.": "Ferramenta de investigação de incidentes que monta uma linha do tempo com logs, traces e respostas HTTP fictícios. Cada hipótese simulada aponta para as evidências que a sustentam.",
  "How does an interrupted investigation resume?": "Como retomar uma investigação interrompida?",
  "The worker saves the evidence before analysis. If processing stops, it reuses that checkpoint on the next attempt. In the offline demo, a rule-based provider uses shared trace IDs to connect HTTP 504 timeouts to 499 cancellations.": "O worker salva as evidências antes da análise e as reutiliza se precisar retomar o trabalho. Na demonstração offline, um simulador usa regras e IDs de trace em comum para relacionar timeouts HTTP 504 a cancelamentos 499.",
  "Local project · Automation": "Projeto local · Automação",
  "A platform for reviewing and scheduling affiliate deals. It groups book listings by ISBN, tracks verified prices and updates the review queue in real time.": "Plataforma de revisão e agendamento de ofertas de afiliados. Agrupa anúncios de livros por ISBN, acompanha preços verificados e atualiza a fila de revisão em tempo real.",
  "How do you avoid duplicate posts?": "Como evitar publicações duplicadas?",
  "Each offer and destination pair has a unique key. If Telegram times out after a send, the worker flags the delivery for review. An operator checks the channel before deciding whether to retry.": "Cada combinação de oferta e destino tem uma chave única. Se o Telegram não confirmar o envio a tempo, o worker marca a entrega para revisão. O operador confere o canal antes de decidir se deve reenviar.",
  "Local project · Search": "Projeto local · Busca",
  "A job search workspace that ranks openings against a professional profile. Hybrid search finds relevant passages in career documents and keeps a link to each source.": "Aplicação que ordena vagas por compatibilidade com o perfil profissional. A busca híbrida encontra trechos relevantes nos documentos de carreira e mantém a referência de cada fonte.",
  "What if the local model is unavailable?": "E se o modelo local estiver indisponível?",
  "Keyword search stays available while Ollama is offline. Documents can be reprocessed later to add embeddings. I keep the matching score separate from the suggested passages so the same inputs produce the same score.": "A busca por palavras continua disponível sem o Ollama. É possível reprocessar os documentos depois para gerar os vetores. Separei o cálculo de compatibilidade das sugestões de trechos para que os mesmos dados produzam a mesma pontuação.",
  "MVP · Residential operations": "MVP · Gestão condominial",
  "A web app for residential buildings. Staff can register deliveries, release multiple packages in one step and track visits. Each building has its own records and access permissions.": "Aplicação web para condomínios. A equipe registra entregas, libera várias encomendas de uma vez e acompanha visitas. Cada condomínio tem seus próprios registros e permissões de acesso.",
  "What if two people release the same package?": "E se duas pessoas derem baixa na mesma encomenda?",
  "PostgreSQL locks the selected deliveries in a consistent order. If another operator has already released one package, the entire batch rolls back. Repeating a completed request with the same key returns the original receipt.": "O PostgreSQL bloqueia as entregas selecionadas em uma ordem fixa. Se outro operador já deu baixa em uma delas, toda a operação é revertida. Repetir a mesma solicitação com a mesma chave recupera o registro original.",
  "Local project · Video processing": "Projeto local · Processamento de vídeo",
  "A desktop studio that turns long recordings into clips. Transcription, framing and rendering run locally, with a review step for subtitles and video crops.": "Estúdio para transformar gravações longas em cortes. A transcrição, o enquadramento e a renderização rodam na máquina do usuário, que pode revisar as legendas e ajustar o recorte.",
  "How does the editor reuse previous work?": "Como o editor reaproveita o trabalho anterior?",
  "I split video processing into stages. Changing the subscription animation reuses the extracted clip, framing, subtitles and opening sequence. Removing the overlay restores the base video without encoding it again.": "Dividi o processamento em etapas. Ao alterar a animação de inscrição, o editor reaproveita o corte, o enquadramento, as legendas e a abertura. Remover a animação recupera o vídeo base sem precisar codificá-lo de novo.",
  "Bruno Rocha, .NET software engineer in Brazil. Backend systems for retail, real-time vehicle tracking and event-driven order processing.": "Bruno Rocha, engenheiro de software .NET no Brasil. Sistemas de varejo, rastreamento de veículos em tempo real e processamento de pedidos orientado a eventos.",
  "I build backend systems for": "Desenvolvo sistemas backend para",
  "retail and real-time operations.": "varejo e operações em tempo real.",
  "At Pague Menos, I used caching and request aggregation to cut calls to downstream services by up to 90% on critical endpoints.": "Na Pague Menos, usei cache e agregação de requisições para reduzir em até 90% as chamadas a outros serviços em endpoints críticos.",
  "Orders, Inventory, Payments and Notifications exchange events through RabbitMQ.": "Os serviços Orders, Inventory, Payments e Notifications trocam eventos pelo RabbitMQ.",
  "Explore the order processing system": "Conheça o sistema de pedidos",
  "01 / SELECTED PROJECTS": "01 / PROJETOS SELECIONADOS",
  "Personal projects": "Projetos pessoais",
  "Professional experience": "Experiência profissional",
  "03 / ABOUT": "03 / SOBRE",
  "About me": "Sobre mim",
  "I’m a software engineer based in Brazil. I’ve built APIs for retail, tracked vehicles in real time and worked on cutting the time people spend waiting for critical screens to load.": "Sou engenheiro de software e moro no Brasil. Já desenvolvi APIs para o varejo, sistemas de rastreamento de veículos em tempo real e soluções para reduzir o tempo de carregamento de telas críticas.",
  "I use personal projects to explore problems I encounter in backend development. Two questions I keep coming back to are how to recover a job after a crash and how to tell what happened from the traces it left behind.": "Uso meus projetos pessoais para explorar problemas que encontro no desenvolvimento backend. Duas questões que me interessam são como retomar uma tarefa depois de uma falha e como reconstruir o que aconteceu a partir dos traces.",
  "04 / TOOLKIT": "04 / FERRAMENTAS",
  "Technologies": "Tecnologias",
  "Modular monoliths · Microservices · Event-driven architecture": "Monólitos modulares · Microsserviços · Arquitetura orientada a eventos",
  "Local processing": "Processamento local",
  "05 / GET IN TOUCH": "05 / CONTATO"
};

let currentLanguage = "en";
function translate(text) {
  return currentLanguage === "pt-BR" ? (PORTUGUESE[text] ?? text) : text;
}

const translatedNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.parentElement.closest("script, style, .language-switch")) continue;
  const original = node.nodeValue;
  if (Object.hasOwn(PORTUGUESE, original.trim())) translatedNodes.push({ node, original });
}
const translatedAttributes = [];
document.querySelectorAll("[aria-label], img[alt], meta[name='description'], meta[property='og:title'], meta[property='og:description']").forEach(element => {
  const attributes = element.tagName === "META" ? ["content"] : ["aria-label", "alt"];
  attributes.forEach(attribute => {
    const original = element.getAttribute(attribute);
    if (Object.hasOwn(PORTUGUESE, original)) translatedAttributes.push({ element, attribute, original });
  });
});
const originalTitle = document.title;

function setLanguage(language) {
  currentLanguage = language === "pt-BR" ? "pt-BR" : "en";
  document.documentElement.lang = currentLanguage;
  document.title = translate(originalTitle);
  translatedNodes.forEach(({ node, original }) => {
    node.nodeValue = original.replace(original.trim(), translate(original.trim()));
  });
  translatedAttributes.forEach(({ element, attribute, original }) => element.setAttribute(attribute, translate(original)));
  document.querySelectorAll("[data-language]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage));
  });
  document.querySelectorAll('a[aria-disabled="true"]').forEach(link => link.title = translate("Link not available yet"));
  const menu = document.querySelector(".menu-toggle");
  menu.setAttribute("aria-label", translate(menu.getAttribute("aria-expanded") === "true" ? "Close navigation" : "Open navigation"));
  try { localStorage.setItem("portfolio-language", currentLanguage); } catch { /* Storage may be unavailable for local files. */ }
  document.dispatchEvent(new Event("languagechange"));
}

document.querySelectorAll("[data-language]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.language)));
let initialLanguage = "en";
try { initialLanguage = localStorage.getItem("portfolio-language") || "en"; } catch { /* Keep English as the default. */ }
setLanguage(initialLanguage);
