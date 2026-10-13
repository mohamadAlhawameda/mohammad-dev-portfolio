import { Decrypt } from "./Decrypt";

const principles = [
  {
    title: "Understand it before you ship it",
    body: "If AI drafts a function, I read it, test it and make sure I could have written it myself. Code I can't explain is a liability, not a shortcut.",
  },
  {
    title: "Know how the models work",
    body: "Every engineer should understand the basics: how a model predicts the next token, why it can be confidently wrong, and where its context and data run out. That's how you know when to trust it.",
  },
  {
    title: "Go further, don't think less",
    body: "The best use of AI is trying more ideas, learning faster and spending more time on the hard problems. The judgement stays with the engineer.",
  },
];

export default function OnAI() {
  return (
    <section id="ai" className="section">
      <div className="shell">
        <header className="section-head section-head-split" data-reveal>
          <div>
            <p className="kicker">
              <Decrypt text="On AI" />
            </p>
            <h2 className="display">
              A creative tool,
              <br />
              <em>not a copy-paste one.</em>
            </h2>
          </div>
          <p className="section-intro">
            I use AI every day to explore ideas, sketch approaches and move
            faster through routine work. But I don&apos;t ship code I can&apos;t
            explain. What an engineer brings is judgement, and judgement comes
            from understanding how things work.
          </p>
        </header>

        <ol className="ai-principles">
          {principles.map(({ title, body }, i) => (
            <li
              key={title}
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="ai-no">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
