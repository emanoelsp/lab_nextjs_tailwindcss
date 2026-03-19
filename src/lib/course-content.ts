export type Accent = "cyan" | "blue" | "fuchsia" | "amber";

export const quickTopics = [
  "App Router",
  "SSR e SSG",
  "Rotas dinâmicas",
  "next/link",
  "next/image",
  "Rewrites",
  "Tailwind v4",
  "Container queries",
  "Acessibilidade",
] as const;

export const nextPrinciples = [
  {
    title: "SSR: renderização no servidor",
    accent: "cyan" as Accent,
    description:
      "No material aparece a ideia de responder cada requisição com HTML pronto. No App Router moderno, isso continua valendo: o Next.js é server-first e pode renderizar no momento da requisição quando a rota precisa de dados frescos.",
    highlight: "Use `connection()` quando quiser garantir request-time rendering.",
  },
  {
    title: "SSG: geração estática",
    accent: "blue" as Accent,
    description:
      "Os slides citam `getStaticProps`, mas neste projeto o equivalente pedagógico aparece em páginas pré-geradas e em `generateStaticParams`, que produz rotas estáticas durante o build.",
    highlight: "A rota `/product/[id]` é gerada estaticamente para IDs conhecidos.",
  },
  {
    title: "Otimização automática",
    accent: "fuchsia" as Accent,
    description:
      "Next.js já entrega divisão de código, pré-busca com `Link`, App Router baseado em arquivos e otimização de imagens com `next/image`, reduzindo trabalho manual.",
    highlight: "Menos configuração e mais foco na arquitetura da interface.",
  },
] as const;

export const ecosystemLibraries = [
  "React",
  "Link",
  "Image",
  "Router",
  "CLI",
] as const;

export const lifecycleSteps = [
  {
    title: "Fundação",
    command: "npx create-next-app@latest site-didatico",
    summary: "Cria a base do App Router com TypeScript e Tailwind.",
  },
  {
    title: "Desenvolvimento",
    command: "npm run dev",
    summary: "Abre o servidor local com atualização instantânea.",
  },
  {
    title: "Compilação",
    command: "npm run build",
    summary: "Gera a versão otimizada para produção.",
  },
  {
    title: "Produção",
    command: "npm run start",
    summary: "Executa o build final para validar o resultado.",
  },
] as const;

export const directoryTree = String.raw`site-didatico/
├─ public/
│  ├─ course-blueprint.svg
│  └─ utility-anatomy.svg
├─ src/
│  ├─ app/
│  │  ├─ page.tsx
│  │  ├─ contato/page.tsx
│  │  ├─ laboratorio/tempo-real/page.tsx
│  │  ├─ pages/register/page.tsx
│  │  └─ product/[id]/page.tsx
│  ├─ components/
│  └─ lib/
├─ next.config.ts
└─ package.json`;

export const routingNotes = [
  {
    title: "Diretório `/app`",
    accent: "cyan" as Accent,
    body: "Cada pasta representa um segmento da URL. O arquivo `page.tsx` é a interface daquela rota.",
  },
  {
    title: "Nova página",
    accent: "blue" as Accent,
    body: "A rota `/contato` nasce apenas com `src/app/contato/page.tsx`. Sem configuração extra.",
  },
  {
    title: "Rota dinâmica",
    accent: "fuchsia" as Accent,
    body: "A pasta `[id]` captura parâmetros da URL. No Next.js 16, `params` é assíncrono e precisa de `await`.",
  },
  {
    title: "Rewrite",
    accent: "amber" as Accent,
    body: "A URL pública `/register` aponta para a rota interna `/pages/register`, escondendo a implementação real.",
  },
] as const;

export const routingSnippets = [
  {
    title: "Página nova com App Router",
    accent: "cyan" as Accent,
    code: String.raw`src/app/contato/page.tsx
export default function ContatoPage() {
  return <h1>Página de Contato</h1>;
}`,
    footer: "Pastas desenham a navegação. Sem `router.js`, sem mapa manual.",
  },
  {
    title: "Rota dinâmica com `params`",
    accent: "blue" as Accent,
    code: String.raw`src/app/product/[id]/page.tsx
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <h1>Produto {id}</h1>;
}`,
    footer: "Use colchetes para capturar valores variáveis da URL.",
  },
  {
    title: "Rewrite elegante",
    accent: "fuchsia" as Accent,
    code: String.raw`next.config.ts
const nextConfig = {
  async rewrites() {
    return [{ source: "/register", destination: "/pages/register" }];
  },
};`,
    footer: "A rota visível continua limpa enquanto o destino real fica oculto.",
  },
  {
    title: "Imagem otimizada",
    accent: "amber" as Accent,
    code: String.raw`import Image from "next/image";

<Image
  src="/course-blueprint.svg"
  alt="Mapa visual do projeto"
  width={720}
  height={540}
/>`,
    footer: "Dimensões explícitas ajudam a evitar CLS e liberam otimizações nativas.",
  },
] as const;

export const tailwindParadigm = [
  {
    title: "CSS tradicional",
    accent: "amber" as Accent,
    body: "Classes semânticas crescem, o contexto muda o tempo todo e conflitos de especificidade aparecem com frequência.",
  },
  {
    title: "Utility-first",
    accent: "cyan" as Accent,
    body: "Os estilos ficam declarados no próprio markup. A leitura da interface e da implementação acontece no mesmo lugar.",
  },
] as const;

export const tailwindV4Highlights = [
  {
    title: "Motor Oxide",
    accent: "cyan" as Accent,
    body: "A compilação foi redesenhada para alto desempenho, tornando o feedback do desenvolvimento muito mais rápido.",
  },
  {
    title: "Configuração CSS-first",
    accent: "blue" as Accent,
    body: "O projeto usa `@import \"tailwindcss\"` e define tokens com `@theme`, sem depender de um `tailwind.config.js` tradicional.",
  },
  {
    title: "CSS moderno do navegador",
    accent: "fuchsia" as Accent,
    body: "Variáveis, cores modernas, `backdrop-filter` e container queries entram na arquitetura real do projeto.",
  },
] as const;

export const utilityLessons = [
  {
    title: "Anatomia de uma classe",
    accent: "cyan" as Accent,
    body: "`md:hover:bg-cyan-500/50` mistura prefixo responsivo, variante de estado, cor e opacidade em uma única expressão.",
  },
  {
    title: "Layout e escala de 4px",
    accent: "blue" as Accent,
    body: "Espaçamentos como `p-2`, `p-4` e `gap-8` constroem ritmo visual previsível e consistente.",
  },
  {
    title: "Cores e tipografia",
    accent: "fuchsia" as Accent,
    body: "Paleta, pesos, tamanhos e alinhamento nascem de tokens utilitários em vez de folhas CSS paralelas.",
  },
] as const;

export const landingPatterns = [
  {
    title: "Base global",
    accent: "cyan" as Accent,
    body: "Esta página começa com `min-h-screen`, tokens de cor no `globals.css` e seleção personalizada, exatamente como uma base limpa de projeto.",
  },
  {
    title: "Navbar glassmorphism",
    accent: "blue" as Accent,
    body: "O cabeçalho fixo usa `backdrop-blur`, transparência e borda suave para demonstrar uma solução visual moderna.",
  },
  {
    title: "Hero com tipografia de impacto",
    accent: "fuchsia" as Accent,
    body: "Títulos grandes, `tracking-tight`, `text-balance` e gradientes comunicam hierarquia e intenção visual.",
  },
  {
    title: "Grid de features",
    accent: "amber" as Accent,
    body: "Cards usam `grid`, responsividade, bordas translúcidas e transições para organizar o conteúdo didático.",
  },
  {
    title: "CTA acessível",
    accent: "cyan" as Accent,
    body: "Botões e links têm contraste, foco visível e áreas de clique confortáveis para teclado e leitores de tela.",
  },
] as const;

export const bestPractices = [
  {
    title: "Ordem consistente de classes",
    accent: "cyan" as Accent,
    body: "Agrupe utilitários por estrutura, espaçamento, visual e tipografia para leitura rápida do componente.",
  },
  {
    title: "Regra de três",
    accent: "amber" as Accent,
    body: "Se a mesma combinação longa aparece várias vezes, extraia um componente React em vez de recorrer ao `@apply`.",
  },
  {
    title: "Tokens de design",
    accent: "fuchsia" as Accent,
    body: "Prefira nomes semânticos como `brand-cyan` e `panel` em vez de espalhar hexadecimais pela aplicação.",
  },
] as const;

export const developerChecklist = [
  "Instalar a extensão Tailwind CSS IntelliSense no editor.",
  "Usar o plugin `prettier-plugin-tailwindcss` quando o time adotar Prettier.",
  "Dominar `@theme` e a configuração CSS-first do Tailwind v4.",
  "Entender quando extrair componentes React e quando manter utilitários inline.",
] as const;

export const challengeItems = [
  "Crie a rota `/blog/[slug]` com `generateStaticParams` e três posts fictícios.",
  "Adicione uma seção de depoimentos com `grid`, `md:grid-cols-3` e variações de `hover`.",
  "Monte um card que mude o layout usando `@container` e variantes `@lg:`.",
  "Implemente o rewrite `/matricula` apontando para uma rota interna escondida.",
  "Substitua a arte principal em `public/` por uma imagem criada pela turma e renderize com `next/image`.",
] as const;
