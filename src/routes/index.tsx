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
            <h3 style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <svg width="42" height="42" viewBox="0 0 64 64" aria-hidden="true" style={{ flexShrink: 0 }}><circle cx="32" cy="32" r="31" fill="#d71985" /><path d="M14 23Q12 21 12 25V39Q12 43 16 41L30 34V30ZM50 23Q52 21 52 25V39Q52 43 48 41L34 34V30Z" fill="white" /><rect x="28" y="27" width="8" height="10" rx="3" fill="white" /></svg>
              The Bow Tie
            </h3>
            <p>Un progetto editoriale indipendente sul Customer Success in Italia: strategia, tecnologia e relazioni con i clienti.</p>
            <a href="https://bowtie.bellelli-digital.com/" className="text-link">Scopri The Bow Tie <span aria-hidden="true">→</span></a>
          </div>
          <div className="section-action" style={{ textAlign: "left", marginTop: 24 }}>
            <h3 style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img src="data:image/webp;base64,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" alt="" width="42" height="42" style={{ objectFit: "contain", flexShrink: 0 }} />
              Albertino Games
            </h3>
            <p>Un portfolio di videogiochi indipendenti, creati con la fantasia e il vibe coding.</p>
            <a href="https://albertinogames.bellelli-digital.com/" className="text-link" target="_blank" rel="noopener noreferrer">Scopri Albertino Games <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
