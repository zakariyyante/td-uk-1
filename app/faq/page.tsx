import Header from "../components/Header";
import Footer from "../components/Footer";
import { BRAND } from "../config/brand";

export const metadata = {
  title: `FAQ - ${BRAND.name}`,
  description: `Frequently asked questions about UK online casinos, bonuses, payments, games, and responsible gambling on ${BRAND.domain}.`,
};

type QA = { q: string; a: React.ReactNode };

const Section = ({ title, items }: { title: string; items: QA[] }) => {
  return (
    <section className="space-y-4">
      <h2 className="text-xl sm:text-2xl font-bold text-[color:var(--foreground)]">{title}</h2>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.q} className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
            <h3 className="text-base sm:text-lg font-extrabold text-[color:var(--foreground)]">{item.q}</h3>
            <div className="mt-2 text-[color:var(--foreground)]/70 text-sm sm:text-base leading-relaxed">{item.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-[color:var(--background)]">
      <Header />

      <main className="container mx-auto px-4 py-8 sm:py-12 lg:py-16 max-w-4xl">
        <div className="bg-[color:var(--card-bg)] rounded-3xl p-6 sm:p-8 lg:p-12 border border-white/10 shadow-lg">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[color:var(--primary-2)] mb-6 sm:mb-8">
            FAQ
          </h1>

          <div className="text-[color:var(--foreground)]/70 text-sm sm:text-base leading-relaxed space-y-8">
            <p className="text-[color:var(--foreground)]/55 italic">
              Last updated:{" "}
              {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}
            </p>

            <Section
              title="General Questions"
              items={[
                {
                  q: "Are online casinos legal in the UK?",
                  a: (
                    <>
                      Yes. Online casino play is legal in United Kingdom when the operator is licensed and regulated by the{" "}
                      <strong className="text-[color:var(--foreground)]">UK Gambling Commission (UKGC)</strong>. Before you register,
                      always check the site displays a valid UK licence.
                    </>
                  ),
                },
                {
                  q: "What is a UK-licensed online casino?",
                  a: (
                    <>
                      A UK-licensed casino is authorised by the UKGC to offer real-money gambling to players in United Kingdom. These
                      operators must meet strict requirements for player protection, game fairness, and responsible gambling tools.
                    </>
                  ),
                },
                {
                  q: "Can I play casino games on my phone in the UK?",
                  a: (
                    <>
                      In most cases, yes. Many UK-facing casinos are mobile-optimised, so you can play slots, table games, and live
                      dealer titles on iOS and Android via a mobile browser or dedicated app (where available).
                    </>
                  ),
                },
                {
                  q: "Do I need to verify my identity?",
                  a: (
                    <>
                      Yes. UK casinos typically complete identity verification (KYC) before withdrawals are approved. This usually
                      involves providing a form of photo ID and proof of address.
                    </>
                  ),
                },
              ]}
            />

            <Section
              title="Bonuses & Promotions"
              items={[
                {
                  q: "Do UK online casinos offer welcome bonuses?",
                  a: (
                    <>
                      Many do. Common offers include deposit matches and free spins. UK rules require promotions to be clearer and more
                      transparent, and the terms can differ significantly between operators.
                    </>
                  ),
                },
                {
                  q: "Are no-deposit bonuses available in the UK?",
                  a: (
                    <>
                      They’re less common due to regulatory requirements, but you may still see small free-spin promotions or low-wager
                      introductory deals with selected brands.
                    </>
                  ),
                },
                {
                  q: "What are wagering requirements?",
                  a: (
                    <>
                      Wagering requirements tell you how many times you must play through bonus funds before you can withdraw related
                      winnings. For example, a £20 bonus with \(30\times\) wagering means £600 of bets are needed.
                    </>
                  ),
                },
                {
                  q: "Can bonus terms vary between casinos?",
                  a: (
                    <>
                      Yes. Bonus availability, eligible games, wagering, time limits, and maximum cashout rules can vary. Always read
                      the operator’s full terms and conditions before opting in.
                    </>
                  ),
                },
              ]}
            />

            <Section
              title="Payments & Withdrawals"
              items={[
                {
                  q: "What payment methods do UK casino sites accept?",
                  a: (
                    <>
                      Many UK casinos support a mix of payment options, such as:
                      <ul className="list-disc list-inside ml-4 space-y-2 mt-2">
                        <li>Debit cards</li>
                        <li>PayPal</li>
                        <li>Skrill / Neteller</li>
                        <li>Bank transfer</li>
                        <li>Open Banking</li>
                      </ul>
                      <p className="mt-2">Credit cards are not permitted for gambling in the UK.</p>
                    </>
                  ),
                },
                {
                  q: "How fast are withdrawals?",
                  a: (
                    <>
                      Processing times depend on the method and the operator. E-wallet withdrawals can sometimes be completed within 24
                      hours, while bank transfers may take 1–3 working days.
                    </>
                  ),
                },
                {
                  q: "Are withdrawals safe?",
                  a: (
                    <>
                      They can be, provided you use a UK-licensed operator. Licensed casinos are required to handle player funds
                      responsibly and follow strict financial and security standards.
                    </>
                  ),
                },
              ]}
            />

            <Section
              title="Games & Software"
              items={[
                {
                  q: "What games are available at UK online casinos?",
                  a: (
                    <>
                      Typical game libraries include:
                      <ul className="list-disc list-inside ml-4 space-y-2 mt-2">
                        <li>Online slots</li>
                        <li>Progressive jackpots</li>
                        <li>Blackjack</li>
                        <li>Roulette</li>
                        <li>Live dealer games</li>
                        <li>Game shows</li>
                      </ul>
                      <p className="mt-2">Exact availability depends on the casino and its software partners.</p>
                    </>
                  ),
                },
                {
                  q: "Are online slots fair in the UK?",
                  a: (
                    <>
                      UK-licensed sites use RNG (Random Number Generator) technology for slots and many table games, and the software is
                      typically audited by independent testing agencies to verify fairness.
                    </>
                  ),
                },
                {
                  q: "Can I try games for free first?",
                  a: (
                    <>
                      Often, yes. Many casinos offer demo versions of certain slot titles so you can test gameplay before wagering real
                      money.
                    </>
                  ),
                },
              ]}
            />

            <Section
              title="Safety & Responsible Gambling"
              items={[
                {
                  q: "How do I know a casino site is safe?",
                  a: (
                    <>
                      Look for signs such as a UKGC licence, HTTPS/SSL encryption, clear terms, and built-in responsible gambling tools.
                      If anything feels unclear, choose a different operator.
                    </>
                  ),
                },
                {
                  q: "What responsible gambling tools are available?",
                  a: (
                    <>
                      UK casinos must provide tools to help you stay in control, including deposit limits, loss limits, session
                      reminders, time-outs, and self-exclusion. You can also use national self-exclusion schemes like{" "}
                      <a
                        className="underline underline-offset-2 decoration-white/20 hover:opacity-90"
                        href="https://www.gamstop.co.uk"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GAMSTOP
                      </a>
                      .
                    </>
                  ),
                },
                {
                  q: "Where can I get help for gambling problems?",
                  a: (
                    <>
                      Free, confidential support is available from organisations such as{" "}
                      <a
                        className="underline underline-offset-2 decoration-white/20 hover:opacity-90"
                        href="https://www.begambleaware.org"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        BeGambleAware
                      </a>
                      . You can also contact the National Gambling Helpline on{" "}
                      <strong className="text-[color:var(--foreground)]">0808 8020 133</strong>.
                    </>
                  ),
                },
              ]}
            />

            <Section
              title="Using a Casino Comparison Site"
              items={[
                {
                  q: "What does a casino comparison site do?",
                  a: (
                    <>
                      A comparison site helps you shortlist UK-facing casinos by reviewing welcome offers, payment options, withdrawal
                      speed, game selection, and the overall player experience.
                    </>
                  ),
                },
                {
                  q: "Are rankings unbiased?",
                  a: (
                    <>
                      We aim to publish transparent comparisons. Some links may be affiliate links, meaning we may earn a commission if
                      you sign up. This doesn’t change our scoring methodology or our editorial approach.
                    </>
                  ),
                },
                {
                  q: "Do offers change frequently?",
                  a: (
                    <>
                      Yes. Promotions can change often, so always confirm the latest terms and availability directly on the operator’s
                      site before signing up.
                    </>
                  ),
                },
              ]}
            />

            <Section
              title="Player Information"
              items={[
                {
                  q: "Who can play at UK online casinos?",
                  a: (
                    <>
                      You must be 18 or over and located in the UK (or otherwise eligible under the operator’s terms) to play with a
                      UK-licensed casino.
                    </>
                  ),
                },
                {
                  q: "Should I gamble responsibly?",
                  a: (
                    <>
                      Yes. Only gamble with money you can afford to lose and treat gambling as entertainment, not a way to make money.
                      If you need help, use the support links in our Responsible Gambling section.
                    </>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

