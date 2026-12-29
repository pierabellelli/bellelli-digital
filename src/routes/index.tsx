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
    "Sito, scheda Google e AI per piccole attività in tutta Italia. Prezzi fissi, esempi per settore e audit digitale gratuito. Piera Bellelli.",
    "/",
  );
  return (
    <Layout>
      <PageHero
        big
        visual={<BeforeAfter />}
        eyebrow="Per piccole attività · In tutta Italia"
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

      <section className="section" id="settori">
        <div className="container">
          <h2 className="band-title">Soluzioni per la tua attività</h2>
          <div className="features" style={{ marginTop: 24 }}>
            <div className="feature" style={{ gridTemplateColumns: "1fr" }}><div><h3><a href="/settori/sito-web-centri-estetici-parrucchieri/">Centri estetici e parrucchieri</a></h3><p>Dai trattamenti al prossimo appuntamento.</p></div></div>
            <div className="feature" style={{ gridTemplateColumns: "1fr" }}><div><h3><a href="/settori/sito-web-bb-case-vacanza/">B&B e case vacanza</a></h3><p>Rendi più semplice chiedere una disponibilità.</p></div></div>
            <div className="feature" style={{ gridTemplateColumns: "1fr" }}><div><h3><a href="/settori/sito-web-freelance-professionisti/">Freelance e professionisti</a></h3><p>Trasforma il tuo portfolio in richieste pertinenti.</p></div></div>
            <div className="feature" style={{ gridTemplateColumns: "1fr" }}><div><h3><a href="/settori/sito-web-negozi-artigiani/">Negozi e artigiani</a></h3><p>Fatti trovare prima che il cliente esca di casa.</p></div></div>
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
              Con Bellelli Digital porto lo stesso metodo alle piccole attività di tutta Italia: spiegare, semplificare, restare disponibile anche dopo.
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
          <div className="section-action" style={{ textAlign: "left", marginTop: 24 }}>
            <h3>Albertino Games</h3>
            <p>Un portfolio di videogiochi indipendenti, creati con la fantasia e il vibe coding.</p>
            <a href="https://albertinogames.bellelli-digital.com/" className="text-link" target="_blank" rel="noopener noreferrer">Scopri Albertino Games <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
