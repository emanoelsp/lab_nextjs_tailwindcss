import Image from "next/image";
import Link from "next/link";
import {
  AccentTag,
  CodePanel,
  LabLink,
  Panel,
  SectionHeading,
} from "@/components/course-ui";
import {
  bestPractices,
  challengeItems,
  developerChecklist,
  directoryTree,
  ecosystemLibraries,
  landingPatterns,
  lifecycleSteps,
  nextPrinciples,
  quickTopics,
  routingNotes,
  routingSnippets,
  tailwindParadigm,
  tailwindV4Highlights,
  utilityLessons,
} from "@/lib/course-content";
import { demoProducts } from "@/lib/demo-data";

const labRoutes = [
  {
    href: "/contato",
    route: "/contato",
    title: "Página estática simples",
    description:
      "Mostra o básico do App Router: uma pasta, um `page.tsx`, uma URL pronta para navegar.",
  },
  {
    href: "/product/101",
    route: "/product/[id]",
    title: "Rota dinâmica com `params`",
    description:
      "Explica o uso de colchetes, `await params` e geração estática de páginas conhecidas no build.",
  },
  {
    href: "/register",
    route: "/register",
    title: "Rewrite com URL elegante",
    description:
      "Mantém a rota pública limpa enquanto a implementação real fica em um endereço interno.",
  },
  {
    href: "/laboratorio/tempo-real",
    route: "/laboratorio/tempo-real",
    title: "Request-time rendering",
    description:
      "Demonstra SSR no App Router moderno usando `connection()` e dados gerados por requisição.",
  },
] as const;

const navItems = [
  { href: "#nextjs", label: "Next.js" },
  { href: "#rotas", label: "Rotas" },
  { href: "#tailwind", label: "Tailwind" },
  { href: "#desafio", label: "Desafio" },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <header className="fixed inset-x-0 top-0 z-40 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/50 bg-white/70 px-4 py-3 shadow-[0_20px_60px_-38px_rgba(15,23,42,0.55)] backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[radial-gradient(circle_at_top_left,var(--brand-cyan),var(--brand-fuchsia))] shadow-[0_8px_30px_-8px_rgba(34,211,238,0.6)]" />
            <div>
              <p className="font-display text-sm font-semibold tracking-tight text-slate-950">
                Desenvolvimento de Sistemas Web
              </p>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.26em] text-slate-500">
                Next.js + Tailwind CSS
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-slate-700 transition hover:text-slate-950"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Link
            href="/contato"
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
          >
            Abrir laboratório
          </Link>
        </div>
      </header>

      <main id="conteudo" className="pb-20 pt-24 sm:pt-28">
        <section className="relative overflow-hidden px-4 py-10 sm:px-6">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="lecture-grid relative overflow-hidden rounded-[2.5rem] border border-slate-200/80 bg-white px-6 py-8 shadow-[0_25px_70px_-32px_rgba(15,23,42,0.45)] sm:px-8 sm:py-10">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_28%),radial-gradient(circle_at_70%_20%,rgba(217,70,239,0.1),transparent_24%)]" />
              <div className="relative space-y-8">
                <div className="space-y-5">
                  <AccentTag accent="blue" variant="on-light">
                    Site didático
                  </AccentTag>
                  <h1 className="max-w-4xl font-display text-4xl leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-7xl">
                    Next.js e Tailwind CSS explicados como um laboratório visual.
                  </h1>
                  <p className="max-w-3xl text-lg leading-8 text-slate-700 sm:text-xl">
                    Esta landing page transforma os slides de aula em um projeto
                    funcional. Cada seção explica a técnica, mostra como ela
                    aparece no código e aponta para rotas reais que os alunos
                    podem explorar.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {quickTopics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <Link
                    href="/contato"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-cyan to-brand-fuchsia px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
                  >
                    Iniciar trilha no lab 01
                  </Link>
                  <Link
                    href="/product/101"
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-brand-blue hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
                  >
                    Ir direto ao lab 02 (`/product/101`)
                  </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-5">
                    <p className="font-display text-4xl font-semibold tracking-tight text-slate-950">
                      15+
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      técnicas distribuídas entre arquitetura, roteamento, UI e boas práticas.
                    </p>
                  </div>
                  <div className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-5">
                    <p className="font-display text-4xl font-semibold tracking-tight text-slate-950">
                      4
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      rotas-laboratório para navegar e validar os conceitos na prática.
                    </p>
                  </div>
                  <div className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-5">
                    <p className="font-display text-4xl font-semibold tracking-tight text-slate-950">
                      v4
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      do Tailwind com configuração CSS-first e design tokens em `@theme`.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Panel accent="cyan" className="relative overflow-hidden">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-200">
                      Mapa do projeto
                    </p>
                    <h2 className="mt-3 font-display text-3xl tracking-tight text-white">
                      Aulas convertidas em experiência interativa
                    </h2>
                  </div>
                  <AccentTag accent="cyan">next/image</AccentTag>
                </div>

                <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
                  <Image
                    src="/course-blueprint.svg"
                    alt="Ilustração com as camadas do projeto didático em Next.js e Tailwind CSS"
                    width={960}
                    height={720}
                    priority
                    className="h-auto w-full"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                    <p className="font-display text-xl text-white">
                      O que o aluno aprende
                    </p>
                    <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                      <li>App Router, rotas dinâmicas e organização de diretórios.</li>
                      <li>Prefetch com `Link` e otimização com `Image`.</li>
                      <li>Tailwind v4 com responsividade, estados e tokens.</li>
                    </ul>
                  </div>
                  <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                    <p className="font-display text-xl text-white">
                      Observação pedagógica
                    </p>
                    <p className="mt-4 text-sm leading-7 text-slate-300">
                      Os slides citam `getServerSideProps` e `getStaticProps`.
                      Neste projeto, os equivalentes aparecem no App Router por
                      meio de renderização server-first, `connection()` e
                      `generateStaticParams`.
                    </p>
                  </div>
                </div>
              </div>
            </Panel>
          </div>
        </section>

        <section id="nextjs" className="scroll-mt-32 px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-7xl space-y-8">
            <SectionHeading
              eyebrow="Módulo 01"
              title="Next.js: fundamentos, ciclo de vida e arquitetura de rotas"
              description="Aqui estão os princípios centrais do framework apresentados nos slides e traduzidos para a versão moderna com App Router."
            />

            <div className="grid gap-6 lg:grid-cols-3">
              {nextPrinciples.map((item) => (
                <Panel key={item.title} accent={item.accent}>
                  <div className="space-y-4">
                    <AccentTag accent={item.accent}>conceito</AccentTag>
                    <h3 className="font-display text-2xl tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="leading-7 text-slate-300">{item.description}</p>
                    <p className="rounded-[1.25rem] border border-white/10 bg-black/20 px-4 py-3 text-sm leading-6 text-slate-200">
                      {item.highlight}
                    </p>
                  </div>
                </Panel>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
              <Panel accent="blue">
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <AccentTag accent="blue">Ecossistema</AccentTag>
                    {ecosystemLibraries.map((library) => (
                      <span
                        key={library}
                        className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-200"
                      >
                        {library}
                      </span>
                    ))}
                  </div>
                  <p className="text-lg leading-8 text-slate-300">
                    React entrega a base de componentes; `Link` e `Image`
                    especializam navegação e mídia; o roteamento nasce da
                    estrutura de pastas; e a CLI acelera o início do projeto.
                  </p>
                  <div className="grid gap-4 md:grid-cols-4">
                    {lifecycleSteps.map((step, index) => (
                      <div
                        key={step.title}
                        className="rounded-[1.5rem] border border-white/10 bg-black/20 p-4"
                      >
                        <p className="font-mono text-xs uppercase tracking-[0.26em] text-slate-400">
                          Etapa {index + 1}
                        </p>
                        <h3 className="mt-3 font-display text-xl text-white">
                          {step.title}
                        </h3>
                        <p className="mt-3 rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2 font-mono text-xs text-cyan-200">
                          {step.command}
                        </p>
                        <p className="mt-3 text-sm leading-6 text-slate-300">
                          {step.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Panel>

              <CodePanel
                accent="amber"
                title="Organização de diretórios"
                code={directoryTree}
                footer="`public` guarda ativos estáticos; `src/app` modela a navegação; `lib` concentra dados e conteúdo reutilizável."
              />
            </div>
          </div>
        </section>

        <section id="rotas" className="scroll-mt-32 px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-7xl space-y-8">
            <SectionHeading
              eyebrow="Módulo 02"
              title="Roteamento moderno: páginas, parâmetros, rewrites, Link e Image"
              description="A melhor forma de fixar esse conteúdo é navegar pelas rotas abaixo e comparar o que aparece na URL com a estrutura real do código."
            />

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {routingNotes.map((item) => (
                <Panel key={item.title} accent={item.accent}>
                  <div className="space-y-3">
                    <AccentTag accent={item.accent}>rota</AccentTag>
                    <h3 className="font-display text-xl tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-7 text-slate-300">{item.body}</p>
                  </div>
                </Panel>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {routingSnippets.map((snippet) => (
                <CodePanel
                  key={snippet.title}
                  accent={snippet.accent}
                  title={snippet.title}
                  code={snippet.code}
                  footer={snippet.footer}
                />
              ))}
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {labRoutes.map((route) => (
                <LabLink key={route.href} {...route} />
              ))}
            </div>
          </div>
        </section>

        <section id="tailwind" className="scroll-mt-32 px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-7xl space-y-8">
            <SectionHeading
              eyebrow="Módulo 03"
              title="Tailwind CSS v4: utility-first, composição visual e arquitetura escalável"
              description="A landing aplica diretamente os padrões estudados nos slides: utilitários no markup, tipografia expressiva, glassmorphism, grids, acessibilidade e responsividade."
            />

            <div className="grid gap-6 lg:grid-cols-2">
              {tailwindParadigm.map((item) => (
                <Panel key={item.title} accent={item.accent}>
                  <div className="space-y-4">
                    <AccentTag accent={item.accent}>paradigma</AccentTag>
                    <h3 className="font-display text-2xl tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="leading-7 text-slate-300">{item.body}</p>
                  </div>
                </Panel>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {tailwindV4Highlights.map((item) => (
                <Panel key={item.title} accent={item.accent}>
                  <div className="space-y-4">
                    <AccentTag accent={item.accent}>tailwind v4</AccentTag>
                    <h3 className="font-display text-2xl tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="leading-7 text-slate-300">{item.body}</p>
                  </div>
                </Panel>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
              <Panel accent="fuchsia">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <AccentTag accent="fuchsia">Anatomia visual</AccentTag>
                      <h3 className="mt-4 font-display text-3xl tracking-tight text-white">
                        Como ler uma utility class sem decorar tudo
                      </h3>
                    </div>
                    <AccentTag accent="cyan">next/image</AccentTag>
                  </div>
                  <p className="max-w-3xl text-lg leading-8 text-slate-300">
                    A arte abaixo espelha exatamente o raciocínio dos slides:
                    prefixo responsivo, estado, propriedade, cor e opacidade
                    juntos em uma sintaxe única.
                  </p>
                  <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/20">
                    <Image
                      src="/utility-anatomy.svg"
                      alt="Diagrama explicando a anatomia de uma classe utilitária do Tailwind CSS"
                      width={960}
                      height={640}
                      className="h-auto w-full"
                    />
                  </div>
                </div>
              </Panel>

              <div className="grid gap-6">
                {utilityLessons.map((item) => (
                  <Panel key={item.title} accent={item.accent}>
                    <div className="space-y-4">
                      <AccentTag accent={item.accent}>fluência</AccentTag>
                      <h3 className="font-display text-2xl tracking-tight text-white">
                        {item.title}
                      </h3>
                      <p className="leading-7 text-slate-300">{item.body}</p>
                    </div>
                  </Panel>
                ))}
              </div>
            </div>

            <div className="@container rounded-[2.5rem] border border-slate-200 bg-white p-6 shadow-[0_25px_70px_-32px_rgba(15,23,42,0.35)] sm:p-8">
              <div className="grid gap-6 @lg:grid-cols-[1.05fr_0.95fr]">
                <div className="space-y-5">
                  <AccentTag accent="amber">Container queries</AccentTag>
                  <h3 className="font-display text-3xl tracking-tight text-slate-950">
                    Responsividade pelo tamanho do componente, não só da tela
                  </h3>
                  <p className="text-lg leading-8 text-slate-700">
                    O Tailwind v4 permite que o próprio card dite seu layout. Em
                    recipientes estreitos, o conteúdo empilha; em recipientes
                    largos, ele vira uma composição lado a lado.
                  </p>
                  <pre className="overflow-x-auto rounded-[1.5rem] border border-slate-200 bg-slate-950 p-5 font-mono text-sm leading-7 text-slate-100">
                    <code>{`<div className="@container">
  <div className="grid gap-4 @lg:grid-cols-2">
    ...
  </div>
</div>`}</code>
                  </pre>
                </div>

                <div className="grid gap-4 @lg:grid-cols-2">
                  {demoProducts.map((product, index) => (
                    <div
                      key={product.id}
                      className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-brand-blue/40"
                    >
                      <p className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500">
                        Card {index + 1}
                      </p>
                      <h4 className="mt-3 font-display text-2xl tracking-tight text-slate-950">
                        {product.name}
                      </h4>
                      <p className="mt-3 text-sm leading-7 text-slate-700">
                        {product.focus}
                      </p>
                      <p className="mt-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-600">
                        {product.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-5">
              {landingPatterns.map((pattern) => (
                <Panel key={pattern.title} accent={pattern.accent}>
                  <div className="space-y-4">
                    <AccentTag accent={pattern.accent}>landing page</AccentTag>
                    <h3 className="font-display text-xl tracking-tight text-white">
                      {pattern.title}
                    </h3>
                    <p className="text-sm leading-7 text-slate-300">{pattern.body}</p>
                  </div>
                </Panel>
              ))}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contato"
                className="inline-flex items-center justify-center rounded-full bg-brand-cyan px-8 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
              >
                CTA acessível com foco visível
              </Link>
              <Link
                href="/laboratorio/tempo-real"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-4 text-sm font-semibold text-slate-950 transition hover:border-brand-fuchsia hover:text-brand-fuchsia focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
              >
                Ver SSR em tempo real
              </Link>
            </div>
          </div>
        </section>

        <section className="px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-7xl space-y-8">
            <SectionHeading
              eyebrow="Módulo 04"
              title="JIT, checklist e boas práticas para crescer sem perder clareza"
              description="Os slides encerram com disciplina de arquitetura. Aqui isso aparece como convenções de leitura, reuso e padronização visual."
            />

            <div className="grid gap-6 lg:grid-cols-3">
              {bestPractices.map((practice) => (
                <Panel key={practice.title} accent={practice.accent}>
                  <div className="space-y-4">
                    <AccentTag accent={practice.accent}>boas práticas</AccentTag>
                    <h3 className="font-display text-2xl tracking-tight text-white">
                      {practice.title}
                    </h3>
                    <p className="leading-7 text-slate-300">{practice.body}</p>
                  </div>
                </Panel>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
              <Panel accent="amber">
                <div className="space-y-5">
                  <AccentTag accent="amber">Compilação JIT</AccentTag>
                  <h3 className="font-display text-3xl tracking-tight text-white">
                    Apenas o que você escreve entra no CSS final
                  </h3>
                  <p className="text-lg leading-8 text-slate-300">
                    O Tailwind compila somente as classes encontradas no código.
                    O resultado é um CSS enxuto, sem estilos mortos crescendo a
                    cada sprint.
                  </p>
                  <div className="rounded-[1.5rem] border border-white/10 bg-black/25 p-5 font-mono text-sm leading-7 text-slate-200">
                    <p>Universo de utilities</p>
                    <p className="mt-2">↓ escaneamento heurístico dos arquivos `.tsx`</p>
                    <p className="mt-2">↓ compilação Oxide</p>
                    <p className="mt-2 text-amber-200">saída: apenas classes usadas</p>
                  </div>
                </div>
              </Panel>

              <Panel accent="cyan">
                <div className="space-y-5">
                  <AccentTag accent="cyan">Checklist do desenvolvedor</AccentTag>
                  <h3 className="font-display text-3xl tracking-tight text-white">
                    Ferramentas e hábitos que sustentam o projeto
                  </h3>
                  <ul className="grid gap-4 md:grid-cols-2">
                    {developerChecklist.map((item) => (
                      <li
                        key={item}
                        className="rounded-[1.5rem] border border-white/10 bg-black/20 px-5 py-4 text-sm leading-7 text-slate-200"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Panel>
            </div>
          </div>
        </section>

        <section id="desafio" className="scroll-mt-32 px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="overflow-hidden rounded-[2.75rem] border border-slate-200 bg-white shadow-[0_28px_80px_-38px_rgba(15,23,42,0.45)]">
              <div className="grid gap-8 px-6 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-10">
                <div className="space-y-5">
                  <AccentTag accent="fuchsia" variant="on-light">
                    Desafio final
                  </AccentTag>
                  <h2 className="font-display text-4xl leading-tight tracking-tight text-slate-950">
                    Agora a turma assume o teclado.
                  </h2>
                  <p className="text-lg leading-8 text-slate-700">
                    O objetivo é consolidar roteamento, renderização, design
                    tokens, responsividade e acessibilidade em uma evolução
                    autoral deste projeto.
                  </p>
                  <p className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
                    Critério de qualidade: cada nova seção precisa explicar a
                    técnica no texto e demonstrá-la no código ou na navegação.
                  </p>
                </div>

                <div className="grid gap-4">
                  {challengeItems.map((item, index) => (
                    <div
                      key={item}
                      className="rounded-[1.75rem] border border-slate-200 bg-slate-50 px-5 py-4"
                    >
                      <p className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500">
                        Etapa {index + 1}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-slate-800">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
