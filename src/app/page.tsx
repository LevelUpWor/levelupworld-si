import type { Metadata } from "next";
import Link from "next/link";
import { getProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const FEATURED = ["night-board", "channelcheck", "voice-trip-concierge"];

export default function Home() {
  const featured = getProjects().filter((p) => FEATURED.includes(p.slug));
  return (
    <>
      <header className="hero">
        <h1>
          A fail-closed verification layer <span>for autonomous AI agents.</span>
        </h1>
        <p className="lead">
          Level Up World LLC builds a deterministic verification layer that checks each action an AI
          agent proposes against an explicit, versioned policy. Every decision is allowed, held for
          human review, or blocked, and every decision leaves a receipt a reviewer can replay.
        </p>
        <a className="btn" href="#verification">
          How verification works
        </a>
      </header>

      <section id="verification" aria-labelledby="verification-h">
        <h2 id="verification-h">Fail-closed verification layer</h2>
        <div className="grid">
          <div className="card">
            <h3>The problem</h3>
            <p>
              AI agents plan, call tools and take actions inside real systems. Many safeguards are
              themselves probabilistic: a second model reviews an output, and a confident but wrong
              judgment can let an unsafe or unauthorized action through. When something goes wrong,
              operators and auditors often cannot show which rule was checked, or why an action was
              allowed.
            </p>
          </div>
          <div className="card">
            <h3>The solution</h3>
            <p>
              We separate proposing from permission. An agent may propose any plan or action. A
              separate deterministic verifier, which does not rely on model judgment, checks each
              proposal against an explicit, versioned policy written as machine-checkable rules. The
              verifier is model-agnostic and hardware-agnostic, so it can sit between an agent and
              the tools or systems it acts on.
            </p>
          </div>
          <div className="card">
            <h3>Allowed, held, or blocked</h3>
            <p>
              The verifier returns one of three outcomes: allowed, held for human review, or blocked.
              If a required check is missing, expired, inconsistent, or cannot be evaluated, the
              result is a hold or a block, never an implicit approval. That is what fail-closed
              means. In a multi-step workflow, later steps do not run after an upstream step is
              blocked.
            </p>
          </div>
          <div className="card">
            <h3>Receipts</h3>
            <p>
              Every decision produces a tamper-evident, hash-chained receipt that records the agent,
              the proposed action, the rule that decided it, and the outcome, so a reviewer can
              replay it and confirm why an action was allowed or stopped.
            </p>
          </div>
          <div className="card">
            <h3>Current maturity</h3>
            <p>
              Early stage. Our internal sandbox tests exercise deterministic checks and receipt
              replay on synthetic proposals. This is lab work, not a production deployment, and we
              claim no customers, certifications, or government authorizations. In a lab
              demonstration on synthetic proposals, 35 policy test cases gave identical decisions
              across 3 runs, no fault case produced an implicit approval, replaying the hash chain
              confirmed it was intact, and an edited receipt was detected.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured">
        <h2 id="featured">Other projects</h2>
        <div className="grid">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} showDeadline={false} />
          ))}
        </div>
        <p>
          <Link href="/projects">All projects &rarr;</Link>
        </p>
      </section>

      <section id="research" aria-labelledby="research-h">
        <h2 id="research-h">Research &amp; Development</h2>
        <div className="grid">
          <div className="card">
            <h3>Multi-agent orchestration</h3>
            <p>Planner, worker and reviewer agents coordinating long-running workflows with shared memory and clear task ownership.</p>
          </div>
          <div className="card">
            <h3>Secure tool gateways</h3>
            <p>Policy checks on the actions agents propose against APIs, data and systems, with held-for-review outcomes that keep a person in the loop.</p>
          </div>
          <div className="card">
            <h3>Governance &amp; audit</h3>
            <p>Hash-chained receipts and versioned policy rules, so each verification decision can be replayed and reviewed.</p>
          </div>
          <div className="card">
            <h3>Evaluation &amp; safety</h3>
            <p>Deterministic test cases run in our sandbox, including fault cases for missing, expired, or unknown checks.</p>
          </div>
        </div>
      </section>

      <section id="sectors" aria-labelledby="sectors-h">
        <h2 id="sectors-h">Sectors</h2>
        <div className="grid">
          <div className="card">
            <h3>Commercial</h3>
            <p>The same verification core applies to commercial enterprises deploying AI agents in regulated workflows.</p>
          </div>
          <div className="card">
            <h3>Industrial</h3>
            <p>Agents for operations, maintenance planning, supply chain and quality workflows.</p>
          </div>
          <div className="card">
            <h3>Government</h3>
            <p>Bounding what agents are allowed to do in mission workflows, and showing afterward that those bounds held.</p>
          </div>
          <div className="card">
            <h3>Banking &amp; finance</h3>
            <p>Risk-aware agents for onboarding, reconciliation, reporting and mortgage workflows.</p>
          </div>
        </div>
      </section>

      <section id="trust" aria-labelledby="trust-h">
        <h2 id="trust-h">Security &amp; Trust</h2>
        <div className="grid">
          <div className="card">
            <h3>Fail-closed by default</h3>
            <p>If a check cannot be evaluated, the action is held or blocked. It is never approved by default.</p>
          </div>
          <div className="card">
            <h3>Human in the loop</h3>
            <p>Configurable approvals for high-impact actions.</p>
          </div>
          <div className="card">
            <h3>Full observability</h3>
            <p>Every verification decision writes a receipt that records what was proposed, what was checked, and what was decided.</p>
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-h">
        <h2 id="contact-h">Contact</h2>
        <p className="lead">
          Partnerships, pilots and research collaboration:{" "}
          <a href="mailto:hello@levelupworld.si">hello@levelupworld.si</a>
        </p>
      </section>
    </>
  );
}
