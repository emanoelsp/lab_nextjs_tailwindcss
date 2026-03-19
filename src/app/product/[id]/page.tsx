import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AccentTag, CodePanel, PageFrame, Panel } from "@/components/course-ui";
import {
  demoProducts,
  getDemoProduct,
  getNextDemoProductId,
} from "@/lib/demo-data";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

const productSnippet = String.raw`export async function generateStaticParams() {
  return demoProducts.map((product) => ({ id: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <div>{id}</div>;
}`;

export async function generateStaticParams() {
  return demoProducts.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getDemoProduct(id);

  if (!product) {
    return {
      title: "Produto não encontrado",
    };
  }

  return {
    title: `${product.name} | Laboratório dinâmico`,
    description: product.summary,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getDemoProduct(id);

  if (!product) {
    notFound();
  }

  const nextProductId = getNextDemoProductId(product.id);

  return (
    <PageFrame
      eyebrow="Laboratório 02"
      title={`Rota dinâmica /product/${product.id}`}
      description="Esta página prova que parâmetros de URL e geração estática convivem muito bem no App Router."
    >
      <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
        <Panel accent="cyan" className="overflow-hidden">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <AccentTag accent="cyan">{product.category}</AccentTag>
              <AccentTag accent="blue">ID {product.id}</AccentTag>
            </div>
            <div>
              <h2 className="font-display text-4xl tracking-tight text-white">
                {product.name}
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">
                {product.summary}
              </p>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/20">
              <Image
                src={product.image}
                alt={`Ilustração do laboratório ${product.name}`}
                width={960}
                height={720}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full"
              />
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-200">
                Foco pedagógico
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {product.focus}
              </p>
            </div>
          </div>
        </Panel>

        <div className="grid gap-6">
          <Panel accent="fuchsia">
            <div className="space-y-4">
              <h3 className="font-display text-2xl tracking-tight text-white">
                O que observar nesta rota
              </h3>
              <ul className="space-y-3 text-sm leading-7 text-slate-300">
                {product.lessons.map((lesson) => (
                  <li
                    key={lesson}
                    className="rounded-[1.25rem] border border-white/10 bg-black/20 px-4 py-3"
                  >
                    {lesson}
                  </li>
                ))}
              </ul>
            </div>
          </Panel>

          <CodePanel
            accent="amber"
            title="`generateStaticParams` + `await params`"
            code={productSnippet}
            footer="Nos slides antigos isso era associado a `getStaticProps`; aqui usamos o padrão equivalente do App Router."
          />

          <Panel accent="blue">
            <div className="space-y-4">
              <h3 className="font-display text-2xl tracking-tight text-white">
                Continuar a trilha
              </h3>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center rounded-full bg-brand-cyan px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
                >
                  Próximo: lab 03 (`/register`)
                </Link>
                <Link
                  href={`/product/${nextProductId}`}
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-fuchsia-300/50 hover:text-fuchsia-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
                >
                  Outro ID: /product/{nextProductId}
                </Link>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </PageFrame>
  );
}
