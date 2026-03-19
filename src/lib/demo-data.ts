export type DemoProduct = {
  id: string;
  name: string;
  category: string;
  focus: string;
  summary: string;
  image: string;
  lessons: string[];
};

/** Ordem dos IDs na trilha do laboratório (lab 02 — rota dinâmica). */
export const demoProductIds = ["101", "202", "303"] as const;

export function getNextDemoProductId(currentId: string): string {
  const i = demoProductIds.indexOf(currentId as (typeof demoProductIds)[number]);
  if (i === -1) return demoProductIds[0];
  return demoProductIds[(i + 1) % demoProductIds.length];
}

export const demoProducts: DemoProduct[] = [
  {
    id: "101",
    name: "Mapa do App Router",
    category: "Estrutura e rotas",
    focus: "Geração estática com `generateStaticParams`.",
    summary:
      "Demonstra como o diretório `app` organiza a navegação e como páginas podem ser conhecidas no build.",
    image: "/course-blueprint.svg",
    lessons: [
      "Cada pasta do `app` representa um segmento da URL.",
      "O arquivo `page.tsx` entrega a interface da rota.",
      "Com `generateStaticParams`, o build já conhece quais páginas gerar.",
    ],
  },
  {
    id: "202",
    name: "Navegação Inteligente",
    category: "Link e transições",
    focus: "Prefetch automático com `next/link`.",
    summary:
      "Mostra como o Next.js prepara rotas em segundo plano para evitar recarregamentos completos.",
    image: "/utility-anatomy.svg",
    lessons: [
      "Use `Link` para navegação interna e pré-busca automática.",
      "Layouts persistem entre transições client-side.",
      "A aplicação ganha sensação de SPA sem perder renderização no servidor.",
    ],
  },
  {
    id: "303",
    name: "UI Utility-First",
    category: "Tailwind CSS v4",
    focus: "Composição visual com tokens, estados e responsividade.",
    summary:
      "Relaciona as técnicas de Tailwind usadas na landing page com um componente real de interface.",
    image: "/course-blueprint.svg",
    lessons: [
      "Tokens de cor e tipografia saem do `globals.css` via `@theme`.",
      "Estados como `hover` e `focus-visible` ficam explícitos no markup.",
      "Responsividade pode depender da viewport e também do próprio container.",
    ],
  },
];

export function getDemoProduct(id: string) {
  return demoProducts.find((product) => product.id === id);
}
