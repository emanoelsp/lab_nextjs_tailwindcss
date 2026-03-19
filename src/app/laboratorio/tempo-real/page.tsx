import { connection } from "next/server";
import Link from "next/link";
import { CodePanel, PageFrame, Panel } from "@/components/course-ui";

const ssrSnippet = String.raw`import { connection } from "next/server";

export default async function TempoRealPage() {
  await connection();

  const agora = new Date().toLocaleString("pt-BR");
  return <p>{agora}</p>;
}`;

export default async function TempoRealPage() {
  await connection();

  const now = new Date();
  const generatedAt = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "full",
    timeStyle: "medium",
  }).format(now);
  const ticket = String(now.getTime()).slice(-3);

  return (
    <PageFrame
      eyebrow="Laboratório 04"
      title="SSR moderno: dados gerados no momento da requisição"
      description="Este exemplo usa `connection()` para forçar request-time rendering, equivalente didático à ideia de SSR apresentada nos slides."
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Panel accent="cyan">
          <div className="space-y-5">
            <h2 className="font-display text-3xl tracking-tight text-white">
              Resultado da requisição atual
            </h2>
            <div className="rounded-[1.75rem] border border-white/10 bg-black/25 p-6">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-200">
                Gerado em
              </p>
              <p className="mt-3 font-display text-3xl tracking-tight text-white">
                {generatedAt}
              </p>
              <p className="mt-6 font-mono text-xs uppercase tracking-[0.3em] text-fuchsia-200">
                Número desta renderização
              </p>
              <p className="mt-3 font-display text-5xl tracking-tight text-fuchsia-100">
                {ticket}
              </p>
            </div>
            <p className="text-sm leading-7 text-slate-300">
              Recarregue a página e observe os valores mudando. Esse é o
              comportamento esperado quando a resposta precisa refletir a
              requisição atual.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full bg-brand-cyan px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
              >
                Voltar à landing
              </Link>
              <Link
                href="/contato"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/50 hover:text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
              >
                Recomeçar trilha no lab 01
              </Link>
            </div>
          </div>
        </Panel>

        <CodePanel
          accent="blue"
          title="Forçando request-time rendering"
          code={ssrSnippet}
          footer="Esse padrão é útil quando a saída precisa mudar por usuário, horário, token ou dado externo."
        />
      </div>
    </PageFrame>
  );
}
