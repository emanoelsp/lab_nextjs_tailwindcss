import Link from "next/link";
import { CodePanel, PageFrame, Panel } from "@/components/course-ui";

const contactSnippet = String.raw`src/app/contato/page.tsx
export default function ContatoPage() {
  return <h1>Página de Contato</h1>;
}`;

export default function ContatoPage() {
  return (
    <PageFrame
      eyebrow="Laboratório 01"
      title="A rota `/contato` nasce apenas com uma pasta e um `page.tsx`"
      description="Esta é a demonstração mais direta do App Router. A URL existe porque a estrutura de diretórios existe."
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Panel accent="cyan">
          <div className="space-y-5">
            <h2 className="font-display text-3xl tracking-tight text-white">
              O que este exemplo ensina
            </h2>
            <ul className="space-y-3 text-sm leading-7 text-slate-300">
              <li>Não há mapa manual de rotas.</li>
              <li>A pasta `contato` define o segmento `/contato`.</li>
              <li>O componente exportado por padrão é o conteúdo renderizado.</li>
            </ul>
            <div className="rounded-[1.5rem] border border-white/10 bg-black/25 p-5">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-200">
                Próximo na trilha
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/product/101"
                  className="inline-flex items-center justify-center rounded-full bg-brand-cyan px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
                >
                  Lab 02: rota dinâmica (`/product/101`)
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-fuchsia-300/50 hover:text-fuchsia-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
                >
                  Pular para lab 03 (`/register`)
                </Link>
              </div>
            </div>
          </div>
        </Panel>

        <CodePanel
          accent="blue"
          title="Estrutura mínima"
          code={contactSnippet}
          footer="Este é o primeiro exercício ideal para apresentar o App Router em sala."
        />
      </div>
    </PageFrame>
  );
}
