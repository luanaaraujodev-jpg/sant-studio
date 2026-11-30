export interface Product {
  id: string;
  name: string;
  price: number;
  color: string;
  size: string;
  stock: number;
  image_url?: string | null;
  description?: string | null;
}

interface HomeProps {
  products?: Product[];
}

function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function resolveProductImage(url?: string | null): string | null {
  if (!url) return null;
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) {
    return url;
  }
  return `/images/${url}`;
}

export default function Home({ products = [] }: HomeProps) {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="relative isolate flex min-h-[72vh] items-end overflow-hidden bg-stone-900">
        <img
          src="/images/hero-boutique.jpg"
          alt="Interior da loja Sant Studio com arara de alfaiataria em linho"
          width={1600}
          height={1024}
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-stone-950/80 via-stone-950/35 to-transparent"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-xs font-medium tracking-[0.22em] text-stone-200 uppercase">
            Coleção Essencial
          </p>
          <h1 className="mt-3 max-w-2xl font-serif text-5xl leading-[0.98] font-medium text-white sm:text-7xl">
            Alfaiataria leve para todos os dias.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-stone-200">
            Peças de corte preciso em linho, algodão orgânico e lã fria, produzidas em pequenas tiragens.
          </p>
          <div className="mt-8">
            <a
              href="#catalogo"
              className="inline-flex h-11 items-center justify-center rounded-md bg-white px-6 text-sm font-medium text-stone-900 transition-colors hover:bg-stone-100"
            >
              Explorar coleção
            </a>
          </div>
        </div>
      </section>

      <section id="catalogo" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-4xl font-medium tracking-tight text-stone-900">
              Catálogo atual
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {products.length} {products.length === 1 ? "peça disponível" : "peças disponíveis"}
            </p>
          </div>
          <a
            href="/gerenciar"
            className="inline-flex h-10 items-center justify-center rounded-md border border-stone-300 bg-white px-4 text-sm font-medium text-stone-900 transition-colors hover:bg-stone-100"
          >
            Gerenciar peças
          </a>
        </div>

        {products.length === 0 ? (
          <p className="py-16 text-center text-sm text-stone-600">
            Nenhuma peça cadastrada no catálogo no momento.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((item) => {
              const img = resolveProductImage(item.image_url);
              return (
                <article key={item.id} className="group flex flex-col">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-sm bg-stone-200">
                    {img ? (
                      <img
                        src={img}
                        alt={item.name}
                        loading="lazy"
                        width={800}
                        height={1024}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center font-serif text-4xl text-stone-500/60">
                        Sant
                      </div>
                    )}
                  </div>
                  <div className="mt-3.5 flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-medium text-stone-900">{item.name}</h3>
                    <span className="shrink-0 text-sm font-medium tabular-nums text-stone-900">
                      {formatBRL(item.price)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-stone-600">
                    {item.color} · Tam. {item.size} · {item.stock > 0 ? `${item.stock} un.` : "Esgotado"}
                  </p>
                  {item.description && (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
                      {item.description}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
