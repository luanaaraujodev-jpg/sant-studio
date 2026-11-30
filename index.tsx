import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";

import heroBoutique from "@/assets/hero-boutique.jpg";
import { Button } from "@/components/ui/button";
import { formatBRL, resolveProductImage } from "@/lib/product-schema";
import { productsQueryOptions } from "@/lib/queries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sant Studio — Alfaiataria e Moda Essencial" },
      { name: "description", content: "Explore o catálogo de roupas contemporâneas da Sant Studio." },
      { property: "og:title", content: "Sant Studio — Alfaiataria e Moda Essencial" },
      { property: "og:description", content: "Explore o catálogo de roupas contemporâneas da Sant Studio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQueryOptions),
  component: Index,
});

function Index() {
  const { data: products } = useSuspenseQuery(productsQueryOptions);

  return (
    <main>
      <section className="relative isolate flex min-h-[72vh] items-end overflow-hidden">
        <img
          src={heroBoutique}
          alt="Interior da loja Sant Studio com arara de alfaiataria em linho"
          width={1600}
          height={1024}
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0 -z-10" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-xs font-medium tracking-[0.22em] text-hero-muted uppercase">
            Coleção Essencial
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-6xl leading-[0.98] font-medium text-hero-ink sm:text-7xl">
            Alfaiataria leve para todos os dias.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-hero-muted">
            Peças de corte preciso em linho, algodão orgânico e lã fria, produzidas em pequenas tiragens.
          </p>
          <div className="mt-8">
            <Button asChild variant="hero" size="lg">
              <a href="#catalogo">Explorar coleção</a>
            </Button>
          </div>
        </div>
      </section>

      <section id="catalogo" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-4xl font-medium tracking-tight text-foreground">
              Catálogo atual
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {products.length} {products.length === 1 ? "peça disponível" : "peças disponíveis"}
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/gerenciar">Gerenciar peças</Link>
          </Button>
        </div>

        {products.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted-foreground">
            Nenhuma peça cadastrada no catálogo no momento.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((item) => {
              const img = resolveProductImage(item.image_url);
              return (
                <article key={item.id} className="group flex flex-col">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface-stone">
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
                      <div className="flex size-full items-center justify-center font-display text-4xl text-muted-foreground/60">
                        Sant
                      </div>
                    )}
                  </div>
                  <div className="mt-3.5 flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-medium text-foreground">{item.name}</h3>
                    <span className="shrink-0 text-sm font-medium tabular-nums text-foreground">
                      {formatBRL(item.price)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.color} · Tam. {item.size} · {item.stock > 0 ? `${item.stock} un.` : "Esgotado"}
                  </p>
                  {item.description && (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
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
