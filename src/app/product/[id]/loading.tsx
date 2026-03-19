export default function LoadingProductPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl animate-pulse rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 sm:p-8">
        <div className="h-10 w-52 rounded-full bg-white/10" />
        <div className="mt-8 h-14 w-3/4 rounded-3xl bg-white/10" />
        <div className="mt-4 h-6 w-2/3 rounded-full bg-white/10" />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="h-[24rem] rounded-[2rem] bg-white/8" />
          <div className="space-y-4">
            <div className="h-28 rounded-[1.5rem] bg-white/8" />
            <div className="h-28 rounded-[1.5rem] bg-white/8" />
            <div className="h-28 rounded-[1.5rem] bg-white/8" />
          </div>
        </div>
      </div>
    </main>
  );
}
