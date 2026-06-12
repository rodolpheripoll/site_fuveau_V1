import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import {
  siteConfig,
  contactInfo,
  openingHours,
  featuredProducts,
  savoirFaire,
  testimonials,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="flex min-h-screen flex-col items-center justify-center bg-[var(--bleu-roi)] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-8xl font-semibold tracking-tight text-white sm:text-9xl">
            POP
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80 sm:text-xl">
            {siteConfig.tagline}
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Button href="/produits">Découvrir nos produits</Button>
            <Button
              href="/la-maison"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-[var(--bleu-roi)]"
            >
              Notre histoire
            </Button>
          </div>
        </section>

        {/* Produits phares */}
        <section className="bg-[var(--creme)] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              title="Nos produits phares"
              subtitle="Faits à la main, chaque matin"
            />
            <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
              {featuredProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Savoir-faire */}
        <section className="bg-[var(--beige)] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading title="Notre savoir-faire" />
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {savoirFaire.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white p-8 shadow-sm shadow-[var(--sable)]/50"
                >
                  <span className="text-4xl" role="img" aria-label={item.title}>
                    {item.icon}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[var(--bleu-roi)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--anthracite-doux)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Témoignages */}
        <section className="bg-[var(--bleu-roi)] px-4 py-20 text-white sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading title="Ils nous font confiance" />
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {testimonials.map((t) => (
                <blockquote
                  key={t.author}
                  className="rounded-2xl bg-white/10 p-8"
                >
                  <p className="text-lg italic leading-relaxed text-white/90">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <footer className="mt-4 text-sm font-semibold text-white/70">
                    — {t.author}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Infos pratiques */}
        <section className="bg-[var(--creme)] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading title="Nous trouver" />
            <div className="mt-12 grid gap-12 sm:grid-cols-2">
              {/* Coordonnées */}
              <div>
                <h3 className="font-display text-xl font-semibold text-[var(--bleu-roi)]">
                  Coordonnées
                </h3>
                <address className="mt-4 not-italic space-y-2 text-[var(--anthracite)]">
                  <p>{contactInfo.address}</p>
                  <p>
                    <a
                      href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                      className="hover:text-[var(--bleu-roi)] transition-colors"
                    >
                      {contactInfo.phone}
                    </a>
                  </p>
                  <p>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="hover:text-[var(--bleu-roi)] transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  </p>
                </address>
                <div className="mt-6">
                  <Button href="/contact">Voir sur la carte</Button>
                </div>
              </div>

              {/* Horaires */}
              <div>
                <h3 className="font-display text-xl font-semibold text-[var(--bleu-roi)]">
                  Horaires
                </h3>
                <ul className="mt-4 space-y-2">
                  {openingHours.map((slot) => (
                    <li
                      key={slot.days}
                      className="flex justify-between text-[var(--anthracite)]"
                    >
                      <span>{slot.days}</span>
                      <span className="font-semibold">{slot.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
