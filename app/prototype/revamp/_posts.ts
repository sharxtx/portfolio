// PROTOTYPE — PLACEHOLDER posts so the writing layouts have something to show. Not for publishing.
// The topics are drawn from real work; the user writes the actual posts. The client stays unnamed.
// In the real build these become MDX files (content/posts/*.mdx) with the same frontmatter.

export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "code"; lang: string; text: string }
  | { t: "ul"; items: string[] }
  | { t: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  tags: string[];
  blocks: Block[];
};

export const posts: Post[] = [
  {
    slug: "model-proposes-code-commits",
    title: "The model proposes, code commits",
    date: "2026-11-24",
    summary: "How I let an LLM agent take real actions without letting it take real risks.",
    tags: ["agents", "guardrails"],
    blocks: [
      { t: "p", text: "An agent that only answers questions can be wrong cheaply. An agent that books, issues and replies on someone's behalf cannot. The rule I keep coming back to is simple: the model proposes, code commits." },
      { t: "h2", text: "Proposals, not actions" },
      { t: "p", text: "The model never calls a side-effecting API directly. It returns a proposal: a structured object naming the action, its arguments, and the evidence it relied on. Deterministic code decides whether that proposal is allowed to happen." },
      {
        t: "code",
        lang: "python",
        text: `proposal = agent.next_step(ticket)
check = policy.evaluate(proposal, ticket.evidence)
if not check.ok:
    return handoff(ticket, reason=check.reason)
journal.commit(proposal)  # idempotent: same key, same outcome`,
      },
      { t: "h2", text: "Evidence-bound approvals" },
      { t: "p", text: "Every approval points at the text that justifies it. If the customer never asked for the thing the model wants to do, there is nothing to point at, and the check fails. This catches most confident-but-wrong steps before they cost anything." },
      { t: "h2", text: "An idempotent journal" },
      { t: "p", text: "Retries are normal: timeouts, redeliveries, a worker restarting mid-step. Each committed action is written to a journal under a deterministic key, so running the same step twice gives the same result instead of a second `booking`." },
      { t: "h2", text: "Hand off when unsure" },
      { t: "ul", items: ["Missing or contradictory evidence", "A policy check that fails", "Anything the model flags as ambiguous"] },
      { t: "p", text: "In each case the agent stops and hands the ticket to a person with a summary of what it found. A slow correct answer beats a fast wrong one." },
      { t: "quote", text: "The goal isn't an agent that's never wrong. It's an agent whose mistakes are caught before they leave the building." },
    ],
  },
  {
    slug: "testing-non-deterministic-agents",
    title: "Testing agents that aren't deterministic",
    date: "2026-10-30",
    summary: "Temperature 0 doesn't make an LLM repeatable. Here's how the eval suite deals with that.",
    tags: ["agents", "evals"],
    blocks: [
      { t: "p", text: "The first time a regression test failed, passed on rerun, and failed again, I assumed a bug in the harness. It wasn't. LLM outputs vary from run to run even at temperature 0, and an agent that makes several calls per ticket compounds that." },
      { t: "h2", text: "Two kinds of cases" },
      { t: "ul", items: ["Regression cases: 287 small scenarios that each pin down one behaviour.", "Goldens: 362 real tickets, reviewed by hand, with the outcome we expect."] },
      { t: "h2", text: "Retry-gated regressions" },
      { t: "p", text: "A single failure doesn't fail the build. A failing case is re-run, and only a case that keeps failing counts as a regression. Cases that pass only some of the time are logged as `flaky` so they don't quietly rot." },
      {
        t: "code",
        lang: "python",
        text: `def gated(case, attempts=3):
    results = [run(case) for _ in range(attempts)]
    passed = sum(r.ok for r in results)
    return Verdict(ok=passed >= 2, flaky=0 < passed < attempts)`,
      },
      { t: "h2", text: "What it buys" },
      { t: "p", text: "Prompt and model changes ship with a number attached. If a change moves the goldens, we see which tickets moved and why, before a customer does." },
    ],
  },
  {
    slug: "transactional-outbox",
    title: "Never lose an event: the transactional outbox",
    date: "2026-09-12",
    summary: "Writing to the database and publishing to Kafka can't be one transaction. The outbox makes it behave like one.",
    tags: ["backend", "kafka"],
    blocks: [
      { t: "p", text: "An order service saves an order, then publishes `OrderCreated` to Kafka. If the process dies between those two steps, the order exists and shipping never hears about it. Swap the order of the steps and you can publish an event for an order that was never saved." },
      { t: "h2", text: "The pattern" },
      { t: "p", text: "Write the event to an `outbox` table in the same database transaction as the order. A separate relay reads unsent rows, publishes them, and marks them sent." },
      {
        t: "code",
        lang: "sql",
        text: `BEGIN;
INSERT INTO orders (id, status) VALUES ($1, 'CREATED');
INSERT INTO outbox (id, topic, payload) VALUES ($2, 'orders', $3);
COMMIT;`,
      },
      { t: "h2", text: "What you trade" },
      { t: "ul", items: ["Delivery becomes at-least-once, so consumers must be idempotent.", "Events arrive a little later, after the relay's next poll.", "One more table to keep small."] },
      { t: "p", text: "I built a small version with Spring Boot, Kafka and Postgres to see the failure modes first-hand. The code is on GitHub." },
    ],
  },
];

const words = (p: Post) =>
  p.blocks
    .map((b) => (b.t === "ul" ? b.items.join(" ") : b.text))
    .join(" ")
    .split(/\s+/).length;

export const readingTime = (p: Post) => `${Math.max(1, Math.round(words(p) / 220))} min read`;

// Fixed UTC so server and client render the same string.
const fmt = (opts: Intl.DateTimeFormatOptions) => (d: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...opts })
    .format(new Date(`${d}T00:00:00Z`))
    .replace("Sept", "Sep"); // newer ICU spells September "Sept" in en-GB
export const fmtDate = fmt({ day: "numeric", month: "short", year: "numeric" }); // 24 Nov 2026
export const fmtDayMonth = fmt({ day: "numeric", month: "short" }); // 24 Nov
export const fmtMonthYear = fmt({ month: "short", year: "numeric" }); // Nov 2026
export const year = (d: string) => d.slice(0, 4);

export const allTags = Array.from(new Set(posts.flatMap((p) => p.tags)));

export function neighbours(slug: string) {
  const i = posts.findIndex((p) => p.slug === slug);
  return { newer: posts[i - 1], older: posts[i + 1] };
}
