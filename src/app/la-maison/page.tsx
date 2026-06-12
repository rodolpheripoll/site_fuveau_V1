import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "La maison",
  description:
    "L'histoire de POP Boulangerie : une passion pour le bon pain, née à Fuveau, poursuivie à Biver.",
};

const sections = [
  {
    title: "Fuveau, le début",
    text: "C'est à Fuveau qu'il pose ses valises et allume son premier four. Un fournil de quartier, ouvert à ceux qui aiment prendre le temps. Rapidement, les habitués deviennent des fidèles, les fidèles deviennent des amis — et la boulangerie POP s'installe dans le quotidien du village.",
  },
  {
    title: "Biver, la suite naturelle",
    text: "Quelques années plus tard, l'aventure continue à Biver. Même exigence, même savoir-faire — mais un nouveau quartier, de nouveaux visages. Parce qu'un bon pain mérite d'être accessible à tous, pas seulement à ceux qui habitent à côté.",
  },
  {
    title: "Aujourd'hui",
    text: "Deux boulangeries, une seule philosophie : des produits faits à la main, chaque matin, sans compromis. Parce qu'on croit que le quotidien mérite mieux que l'ordinaire.",
  },
];

export default function LaMaison() {
  return (
    <>
      <Header />

      <main className="pt-24">
        {/* Hero */}
        <section className="bg-[var(--creme)] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-display text-4xl font-semibold text-[var(--bleu-roi)] sm:text-5xl lg:text-6xl">
              Une histoire de pain et de passion
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--anthracite)]">
              Tout a commencé par une obsession : faire le meilleur pain possible. Avant d'ouvrir sa
              première boulangerie, Anthony a passé des années à apprendre son métier auprès de
              boulangers artisans, à chercher les bonnes farines, à apprivoiser le levain. Pas pour
              en faire un commerce, mais parce que c'était une évidence — le bon pain, ça se sent,
              ça se partage, ça crée du lien.
            </p>
          </div>
        </section>

        {/* Separator */}
        <div className="h-px bg-[var(--sable)]" />

        {/* Sections */}
        <section className="bg-[var(--creme)] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-16">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-display text-2xl font-semibold text-[var(--bleu-roi)] sm:text-3xl">
                  {section.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-[var(--anthracite)]">
                  {section.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
