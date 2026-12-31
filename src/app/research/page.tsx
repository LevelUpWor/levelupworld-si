import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LevelUpWorld Open Research",
  description:
    "LevelUpWorld Open Research is an open research platform run by Level Up World LLC, Vancouver, Washington, for open research records, replications, negative results, corrections and open reviews.",
  alternates: { canonical: "/research" },
};

const principles: { name: string; text: string }[] = [
  {
    name: "Open submission",
    text: "Anyone, including minors, can submit with no credential or endorsement gate.",
  },
  {
    name: "Persistent identifiers",
    text: "Every accepted record is meant to receive a real, resolvable DOI from a recognized DOI registration agency and a permanent public landing page.",
  },
  {
    name: "Active discovery",
    text: "A public, searchable catalog, with full-text search and keyword or tag filtering, plus RSS and JSON feeds for external aggregators.",
  },
  {
    name: "Open scientific review",
    text: "Any reviewer, with self-declared expertise and no gate, can attach structured, versioned commentary: a replication attempt, critique, confirmation or negative result.",
  },
  {
    name: "Living research",
    text: "Corrections, replications, negative results and retractions stay attached to the original record rather than replacing it, with an audit log of all changes.",
  },
  {
    name: "Equal access",
    text: "Multilingual, with minors protected and their ages never shown publicly.",
  },
];

export default function Research() {
  return (
    <>
      <section aria-labelledby="research">
        <p className="crumbs">Published by Level Up World LLC, Vancouver, Washington</p>
        <h1 id="research">
          LevelUpWorld <span>Open Research</span>
        </h1>
        <p className="lead">
          LevelUpWorld Open Research is an open research platform operated by Level Up World LLC.
          It is built so that findings, and the checks on those findings, stay public, citable and
          connected to their history.
        </p>
        <p className="note">
          <strong>Submissions open soon.</strong> The platform is not yet accepting submissions.
        </p>
      </section>

      <section aria-labelledby="publishes">
        <h2 id="publishes">What we publish</h2>
        <div className="grid">
          <div className="card">
            <h3>Open research records</h3>
            <p>Original findings submitted openly and given a permanent public record page.</p>
          </div>
          <div className="card">
            <h3>Replications</h3>
            <p>Attempts to reproduce a finding, linked to the record they test.</p>
          </div>
          <div className="card">
            <h3>Negative results</h3>
            <p>Results that do not confirm a finding, published alongside the work they examine.</p>
          </div>
          <div className="card">
            <h3>Corrections</h3>
            <p>Corrections and retractions, kept with the history of the record they concern.</p>
          </div>
          <div className="card">
            <h3>Reviews</h3>
            <p>Open reviews attached to each record, without replacing the original.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles">
        <h2 id="principles">Six principles</h2>
        <ol className="principles">
          {principles.map((p) => (
            <li key={p.name}>
              <strong>{p.name}.</strong> {p.text}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="versioning">
        <h2 id="versioning">DOI versioning policy</h2>
        <ul className="policy">
          <li>Typo fixes and minor, non-substantive edits stay on the original DOI.</li>
          <li>
            Substantive corrections, retractions and significant changes receive a new DOI, linked
            to the original DOI as a relationship.
          </li>
          <li>
            Replications and negative results receive their own DOIs, linked to the work they test.
          </li>
          <li>
            The original record is never replaced or deleted. The audit trail is append-only.
          </li>
        </ul>
      </section>

      <section aria-labelledby="submission">
        <h2 id="submission">Open submission policy</h2>
        <p className="detail-text">
          Anyone may submit a discovery, including minors, with no credential or endorsement gate.
          Minors submit through a safeguarded submission flow, and a minor&apos;s age is never
          displayed publicly. Level Up World LLC stewards the records it publishes, and the
          submission terms will grant Level Up World LLC the rights needed to register and maintain
          each record. Submissions open soon.
        </p>
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact">Contact</h2>
        <p>
          Questions about LevelUpWorld Open Research:{" "}
          <a href="mailto:hello@levelupworld.si">hello@levelupworld.si</a>
        </p>
        <p className="note">Publisher: Level Up World LLC, Vancouver, Washington.</p>
      </section>
    </>
  );
}
