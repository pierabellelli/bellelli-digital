import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CtaBand,
  Layout,
  Packages,
  PageHero,
  WeekSteps,
} from "../components/Blocks";
import { PostRows } from "../components/BlogParts";
import { BeforeAfter } from "../components/BeforeAfter";
import { sortedPosts } from "../content/posts";
import { getCampaignWhatsAppUrl } from "../lib/campaign";
import { useSeo } from "../lib/useSeo";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  useSeo(
    "Bellelli Digital — Sito, Google e AI per attività locali in 7 giorni",
    "Sito, scheda Google e AI per bar, negozi, artigiani e professionisti: online in 7 giorni a prezzo fisso. Piera Bellelli, Capaccio Paestum.",
    "/",
  );
  return (
    <Layout>
      <PageHero
        big
        visual={<BeforeAfter />}
        eyebrow="Per bar, negozi, artigiani e professionisti · Capaccio Paestum"
        title={
          <>
            Online in 7 giorni. <em>Prezzo fisso.</em>
          </>
        }
        intro="Sito, scheda Google e AI per rispondere ai clienti. Faccio tutto io, a te serve circa un’ora. I sette giorni partono dai materiali e dagli accessi ricevuti."
      >
        <Link to="/attivita-digitale" className="btn btn-dark">
          Scopri Attività Digitale
        </Link>
        <a href={getCampaignWhatsAppUrl()} className="btn btn-secondary" rel="noopener">
          Scrivimi su WhatsApp
        </a>
      </PageHero>

      <section className="section-tight band-soft">
        <div className="container">
          <h2 className="band-title">La tua attività sta perdendo clienti online?</h2>
          <p style={{ marginTop: 12 }}>Ricevi tre consigli personalizzati per migliorare la tua presenza digitale, gratis e senza impegno.</p>
          <div className="section-action" style={{ textAlign: "left" }}>
            <a href="/audit/?utm_source=website&amp;utm_medium=internal&amp;utm_campaign=audit_digitale_gratuito" className="btn btn-primary">Richiedi l’audit gratuito →</a>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <WeekSteps />
        </div>
      </section>

      <section className="section band-soft">
        <div className="container">
          <h2 className="band-title">Tre pacchetti, nessuna sorpresa.</h2>
          <Packages />
          <div className="section-action">
            <Link to="/attivita-digitale" className="text-link">
              Cosa include ogni pacchetto <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Chi sono</p>
            <h2 className="split-title">Piera Bellelli.</h2>
            <img className="photo" src="/piera-bellelli.jpg" alt="Piera Bellelli" width="512" height="512" loading="lazy" />
          </div>
          <div className="split-body split-body-offset">
            <p className="big">
              Da anni aiuto aziende software internazionali a far usare bene la
              tecnologia ai loro clienti.
            </p>
            <p>
              Vivo a Capaccio, insegno Pilates e appena posso vado a cavallo.
              Con Bellelli Digital porto lo stesso metodo alle attività della
              mia zona: spiegare, semplificare, restare disponibile anche dopo.
            </p>
            <Link to="/chi-sono" className="text-link">
              La mia storia <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-bottom">
        <div className="container">
          <div className="rows-head">
            <h2>Blog</h2>
            <Link to="/blog" className="text-link">
              Tutti gli articoli <span aria-hidden="true">→</span>
            </Link>
          </div>
          <PostRows items={sortedPosts().slice(0, 3)} />
        </div>
      </section>

      <section className="section band-soft" id="progetti">
        <div className="container">
          <p className="eyebrow">Progetti indipendenti</p>
          <h2 className="band-title">Altri progetti</h2>
          <div className="section-action" style={{ textAlign: "left", marginTop: 16 }}>
            <h3>The Bow Tie</h3>
            <p>Un progetto editoriale indipendente sul Customer Success in Italia: strategia, tecnologia e relazioni con i clienti.</p>
            <a href="https://bowtie.bellelli-digital.com/" className="text-link">Scopri The Bow Tie <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
