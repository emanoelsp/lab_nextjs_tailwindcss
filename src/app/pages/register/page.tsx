import Link from "next/link";
import { CodePanel, PageFrame, Panel } from "@/components/course-ui";

const rewriteSnippet = String.raw`next.config.ts
async rewrites() {
  return [
    {
      source: "/register",
      destination: "/pages/register",
    },
  ];
}`;

export default function RegisterPage() {
  return (
    <PageFrame
      eyebrow="Laboratório 03"
      title="Rewrite em ação: URL pública limpa, implementação interna oculta"
      description="Você chegou pelo endereço `/register`, mas o componente real mora em `src/app/pages/register/page.tsx`."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Panel accent="fuchsia">
          <div className="space-y-5">
            <h2 className="font-display text-3xl tracking-tight text-white">
              Por que isso é útil?
            </h2>
            <ul className="space-y-3 text-sm leading-7 text-slate-300">
              <li>Esconde rotas legadas ou estruturas internas complexas.</li>
              <li>Mantém a URL amigável para o usuário.</li>
              <li>Permite evoluir a arquitetura sem quebrar a navegação pública.</li>
            </ul>
            <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
              <p className="text-sm leading-7 text-slate-300">
                Em sala, este exemplo ajuda a diferenciar <strong>redirect</strong>{" "}
                de <strong>rewrite</strong>: o redirect troca a URL visível; o
                rewrite mantém a aparência da navegação.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/laboratorio/tempo-real"
                className="inline-flex items-center justify-center rounded-full bg-brand-cyan px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
              >
                Próximo: lab 04 (SSR em tempo real)
              </Link>
              <Link
                href="/product/101"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-fuchsia-300/50 hover:text-fuchsia-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
              >
                Voltar ao lab 02
              </Link>
            </div>
          </div>
        </Panel>

        <CodePanel
          accent="amber"
          title="Configuração do rewrite"
          code={rewriteSnippet}
          footer="A URL continua `/register`, mas o conteúdo vem do destino configurado."
        />
      </div>
    </PageFrame>
  );
}
