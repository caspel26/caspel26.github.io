(() => {
  const it = {
    'Download CV':'Scarica il CV',
    'Skip to content':'Vai al contenuto', 'Work':'Progetti', 'About':'Profilo',
    'Software engineer · Open source':'Ingegnere software · Open source',
    'Behind the code.':'Dietro al codice.', 'A curious mind.':'Una mente curiosa.',
    "I'm Giuseppe Casillo. I work with":'Sono Giuseppe Casillo. Mi occupo di',
    'backend systems, cybersecurity and AI':'sistemi backend, cybersicurezza e intelligenza artificiale',
    '— and build open-source tools along the way.':'— e nel frattempo sviluppo strumenti open source.',
    'A little about my work':'Qualcosa sul mio lavoro', 'BASED IN ITALY':'VIVO IN ITALIA',
    'Building beyond the day job.':'Costruisco anche oltre il lavoro.',
    'The story so far':'Il percorso fin qui', 'Backend at work.':'Backend al lavoro.',
    'Open source beyond it.':'Open source, e non solo.',
    'I work with the Namirial Group in cybersecurity, specifically Public Key Infrastructure (PKI).':'Lavoro nel gruppo Namirial nell’ambito della cybersicurezza, in particolare sulle infrastrutture a chiave pubblica (PKI).',
    'My personal work explores reusable frameworks, developer tooling and the experience of bringing a product online.':'Nei miei progetti personali esploro framework riutilizzabili, strumenti per sviluppatori e il percorso che porta un prodotto online.',
    'The projects below are where I put those ideas into practice.':'Nei progetti qui sotto metto in pratica queste idee.',
    'Experience on':'La mia esperienza su', 'The foundation / Backend':'Le basi / Backend',
    'Understanding what happens underneath.':'Capire cosa succede sotto la superficie.',
    'Python, asynchronous APIs and the decisions that make a backend understandable and maintainable.':'Python, API asincrone e scelte che rendono un backend comprensibile e facile da mantenere.',
    'The practice / Open source':'La pratica / Open source',
    'Turning repeated work into useful tools.':'Trasformare il lavoro ripetitivo in strumenti utili.',
    'Exploring CRUD in Python and Go through django-ninja-aio-crud and goninja, with two different approaches.':'Esploro il CRUD in Python e Go con django-ninja-aio-crud e goninja, seguendo due approcci diversi.',
    'The bigger picture / Products':'Una visione più ampia / Prodotti',
    'Taking an idea all the way.':'Portare un’idea fino in fondo.',
    'With Shiori, the work extends beyond code: interface, catalog, deployment and keeping a product running.':'Con Shiori il lavoro va oltre il codice: interfaccia, catalogo, distribuzione e gestione del prodotto.',
    'Practice & tools':'Pratica e strumenti', 'How I approach':'Come affronto', 'the work.':'il lavoro.',
    'Make the structure clear.':'Rendere chiara la struttura.',
    'Python with Django, DRF, FastAPI and Django Ninja, alongside Go, asynchronous APIs and code generation. Different tools for different constraints.':'Python con Django, DRF, FastAPI e Django Ninja, insieme a Go, API asincrone e generazione di codice. Strumenti diversi per esigenze diverse.',
    'Explore the frameworks':'Scopri i framework', 'Work with trust.':'Lavorare con fiducia.',
    'PKI is my professional focus within cybersecurity. I bring that attention to trust and clear boundaries into the way I approach systems.':'La PKI è il mio ambito professionale nella cybersicurezza. Porto la stessa attenzione alla fiducia e a confini chiari nel modo in cui progetto i sistemi.',
    'Build with agents. Keep thinking.':'Sviluppare con gli agenti. Continuare a pensare.',
    'Prompt engineering and agentic programming are part of my development practice, alongside implementation, review and verification.':'Il prompt engineering e la programmazione con agenti fanno parte del mio modo di sviluppare, insieme a implementazione, revisione e verifica.',
    'Follow through to production.':'Arrivare fino alla produzione.',
    'PostgreSQL, Redis, Linux, Nginx and HAProxy are part of my toolkit. I also use Docker for local development and testing.':'Nel mio arsenale ci sono PostgreSQL, Redis, Linux, Nginx e HAProxy. Uso anche Docker per lo sviluppo locale e i test.',
    'Build the interface.':'Realizzare l’interfaccia.',
    'Vue, TypeScript and Tailwind CSS are part of the tools used in my projects.':'Nei miei progetti uso anche Vue, TypeScript e Tailwind CSS.',
    'Selected work':'Progetti selezionati', 'Frameworks, tools & products.':'Framework, strumenti e prodotti.',
    'SEVEN PERSONAL PROJECTS':'SETTE PROGETTI PERSONALI',
    'schema:':'schema:', 'ONE SOURCE.':'UN’UNICA FONTE.', 'DIFFERENT PERSPECTIVES.':'PROSPETTIVE DIVERSE.',
    'A CRUD framework for Django Ninja, sync or async. Declare schemas, register a viewset and get a complete REST API.':'Un framework CRUD per Django Ninja, sincrono o asincrono. Definisci gli schemi, registra un viewset e ottieni una REST API completa.',
    'Simplified from the v3 quick start. Django app, migrations and URL wiring required.':'Esempio semplificato dalla guida rapida v3. Richiede un’app Django, le migrazioni e la configurazione degli URL.',
    'Read the quick start':'Leggi la guida rapida',
    'A different answer to CRUD: annotated Go structs become real source code you can read and commit.':'Un modo diverso di affrontare il CRUD: le struct Go annotate diventano codice sorgente reale, leggibile e pronto per il commit.',
    'A personal space for anime discovery and tracking. Built from the catalog to the interface, and brought online.':'Uno spazio personale per scoprire e tenere traccia degli anime. Realizzato dal catalogo all’interfaccia e portato online.',
    'One OpenAPI specification for mocking the parts of an API that aren’t ready, and testing the parts that are.': 'Un’unica specifica OpenAPI per simulare le parti di un’API non ancora pronte e testare quelle che lo sono.',
    "One OpenAPI specification for mocking the parts of an API that aren't ready, and testing the parts that are.":'Un’unica specifica OpenAPI per simulare le parti di un’API non ancora pronte e testare quelle che lo sono.',
    'Mock server':'Server mock', 'Test collections':'Raccolte di test',
    'INDEPENDENT PRODUCT':'PRODOTTO INDIPENDENTE', 'DEVELOPER TOOLS':'STRUMENTI PER SVILUPPATORI',
    'PERSONAL PROJECT':'PROGETTO PERSONALE', 'COMMUNITY TOOLS':'STRUMENTI PER LA COMMUNITY',
    'SHIORI / CURATED CATALOG PREVIEW':'SHIORI / ANTEPRIMA DEL CATALOGO',
    'OLYMPUS TOOLS / LIVE PRODUCT · 25 OCT 2026':'OLYMPUS TOOLS / PRODOTTO ONLINE · 25 OTT 2026',
    'DJANGO NINJA AIO / MODEL & SCHEMAS · V3':'DJANGO NINJA AIO / MODELLO E SCHEMI · V3',
    'BLOG/API.PY / REGISTER THE VIEWSET':'BLOG/API.PY / REGISTRAZIONE DEL VIEWSET',
    'GO / EXPLICIT TYPES · ILLUSTRATIVE':'GO / TIPI ESPLICITI · ESEMPIO', 'OPENAPI SPEC':'SPECIFICA OPENAPI',
    'One specification. Both sides of the workflow.':'Una specifica. Entrambi i lati del flusso di lavoro.',
    'Password manager':'Gestore di password',
    'A desktop password manager built with Electron, Vue 3 and TypeScript. Credentials live in encrypted local vault files and are not sent over the network.':'Un gestore di password desktop realizzato con Electron, Vue 3 e TypeScript. Le credenziali restano in archivi locali cifrati e non vengono inviate in rete.',
    'Community-made calculators, planners and trackers for Olympus Prison on ManaCube.':'Calcolatori, pianificatori e tracker creati dalla community per Olympus Prison su ManaCube.',
    'The colors have a story, too.':'Anche i colori raccontano una storia.', 'Meet Lilac Nights':'Scopri Lilac Nights',
    'Keep in touch':'Restiamo in contatto', 'Good things start':'Le cose belle iniziano', 'with':'con',
    'a conversation.':'con una conversazione.',
    'SOFTWARE ENGINEER · OPEN SOURCE':'INGEGNERE SOFTWARE · OPEN SOURCE',
    'COLORED WITH LILAC NIGHTS.':'COLORATO CON LILAC NIGHTS.',
    'PYTHON · GO · AI-FIRST DEVELOPMENT.':'PYTHON · GO · SVILUPPO AI-FIRST.',
    'View Python example':'Mostra l’esempio Python', 'View Go example':'Mostra l’esempio Go',
    'FILE':'FILE', 'FILES':'FILE',
    'Switch to light theme':'Passa al tema chiaro', 'Switch to dark theme':'Passa al tema scuro'
  };
  const attrs = {
    'Skip to content':'Vai al contenuto', 'Main navigation':'Navigazione principale',
    'Switch to light theme':'Passa al tema chiaro', 'Switch to dark theme':'Passa al tema scuro',
    'Visit Shiori':'Visita Shiori', 'View django-ninja-aio-crud on GitHub':'Vedi django-ninja-aio-crud su GitHub',
    'View goninja on GitHub':'Vedi goninja su GitHub', 'View shimwire on GitHub':'Vedi shimwire su GitHub', 'View hinoki on GitHub':'Vedi hinoki su GitHub',
    'Python APIs with architecture you can check. Typed endpoints declare who may call them, whether they are atomic and which errors they return; a Rust core and Kiso, Hinoki’s own HTTP server, underneath, and rules that verify the result.':'API Python con un’architettura che puoi verificare. Gli endpoint tipizzati dichiarano chi può chiamarli, se sono atomici e quali errori restituiscono; sotto ci sono un core in Rust e Kiso, il server HTTP di Hinoki, e regole che controllano il risultato.',
    'Python APIs with architecture you can check. Each endpoint declares who may call it, whether it is atomic and which errors it returns, on a Rust core, and rules verify the result.':'API Python con un’architettura che puoi verificare. Ogni endpoint dichiara chi può chiamarlo, se è atomico e quali errori restituisce, su un core in Rust, e le regole verificano il risultato.',
    'HINOKI / THE OPTIONAL ADMIN, ON THE BLOG EXAMPLE':'HINOKI / L’ADMIN OPZIONALE, SULL’ESEMPIO DEL BLOG',
    'HINOKI / AN ENDPOINT':'HINOKI / UN ENDPOINT',
    'SHELL / HINOKI CHECK':'SHELL / HINOKI CHECK',
    'Pre-alpha, not released: evaluate it from a source checkout with disposable data.':'Pre-alpha, non rilasciato: provalo da un checkout dei sorgenti con dati usa e getta.',
    'View password manager on GitHub':'Vedi il gestore di password su GitHub',
    'Shiori in English, Midnight theme: One Piece, Fullmetal Alchemist Brotherhood, Code Geass and Death Note':'Shiori in italiano, tema Midnight: One Piece, Fullmetal Alchemist Brotherhood, Code Geass e Death Note',
    'Shiori in English, Daylight theme: One Piece, Fullmetal Alchemist Brotherhood, Code Geass and Death Note':'Shiori in italiano, tema Daylight: One Piece, Fullmetal Alchemist Brotherhood, Code Geass e Death Note',
    'Olympus Tools home: calculators, planners and live event schedule':'Pagina iniziale di Olympus Tools: calcolatori, pianificatori e calendario eventi'
  };
  const button = document.querySelector('.language');
  const translatable = new Set(Object.keys(it));
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  const originals = new WeakMap(textNodes.map(node => [node, node.nodeValue]));
  const attrNodes = [...document.querySelectorAll('[aria-label],[title],[alt]')];
  const originalAttrs = new WeakMap(attrNodes.map(el => [el, [...el.attributes].filter(a => ['aria-label','title','alt'].includes(a.name)).map(a => [a.name,a.value])]));

  function translateNode(node, locale) {
    const source = originals.get(node) ?? node.nodeValue;
    if (!originals.has(node)) originals.set(node, source);
    const key = source.trim();
    if (!translatable.has(key)) return;
    const lead = source.match(/^\s*/)?.[0] || '', tail = source.match(/\s*$/)?.[0] || '';
    node.nodeValue = locale === 'it' ? lead + it[key] + tail : source;
  }
  const resume = document.querySelector('#resume-download');

  function apply(locale) {
    resume.href = locale === 'it' ? 'resume/giuseppe-casillo-it.pdf' : 'resume/giuseppe-casillo-en.pdf';
    document.documentElement.lang = locale;
    button.textContent = locale === 'it' ? 'EN' : 'IT';
    button.setAttribute('aria-label', locale === 'it' ? 'Switch to English' : 'Passa all’italiano');
    button.title = button.getAttribute('aria-label');
    document.title = locale === 'it' ? 'Giuseppe Casillo — Ingegnere software' : 'Giuseppe Casillo — Software engineer';
    document.querySelector('meta[name="description"]').content = locale === 'it'
      ? 'Giuseppe Casillo — ingegnere software. Sistemi backend, framework open source e prodotti indipendenti.'
      : 'Giuseppe Casillo — software engineer. Backend systems, open-source frameworks and independent products.';
    textNodes.forEach(node => translateNode(node, locale));
    attrNodes.forEach(el => {
      const entries = originalAttrs.get(el) || [];
      entries.forEach(([name, value]) => { el.setAttribute(name, locale === 'it' ? (attrs[value] || it[value] || value) : value); });
    });
    document.querySelectorAll('.theme').forEach(el => {
      const label = document.documentElement.dataset.theme === 'dark'
        ? (locale === 'it' ? 'Passa al tema chiaro' : 'Switch to light theme')
        : (locale === 'it' ? 'Passa al tema scuro' : 'Switch to dark theme');
      el.setAttribute('aria-label', label); el.title = label;
    });
    try { localStorage.setItem('portfolio-language', locale); } catch {}
  }
  let locale = 'en';
  try { locale = localStorage.getItem('portfolio-language') || (navigator.language.toLowerCase().startsWith('it') ? 'it' : 'en'); } catch {}
  apply(locale);
  button.addEventListener('click', () => apply(document.documentElement.lang === 'it' ? 'en' : 'it'));

  // Some interface labels are created by the mobile script after page load. Translate
  // matching new text nodes while retaining their English originals for language switching.
  const observer = new MutationObserver(records => {
    records.forEach(record => {
      record.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) { textNodes.push(node); translateNode(node, document.documentElement.lang); }
        else if (node.nodeType === Node.ELEMENT_NODE) {
          const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) { textNodes.push(walker.currentNode); translateNode(walker.currentNode, document.documentElement.lang); }
        }
      });
    });
  });
  observer.observe(document.body, { childList:true, subtree:true });
})();
