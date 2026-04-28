import Header from "../components/Header";
import Footer from "../components/Footer";
import { BRAND } from "../config/brand";

export const metadata = {
  title: `About Us - ${BRAND.name}`,
  description: `Learn how ${BRAND.name} operates, how we keep our content free, and how affiliate and sponsored content supports ${BRAND.domain}.`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[color:var(--background)]">
      <Header />

      <main className="container mx-auto px-4 py-8 sm:py-12 lg:py-16 max-w-4xl">
        <div className="bg-[color:var(--card-bg)] rounded-3xl p-6 sm:p-8 lg:p-12 border border-white/10 shadow-lg">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[color:var(--primary-2)] mb-6 sm:mb-8">
            About Us
          </h1>

          <div className="text-[color:var(--foreground)]/70 text-sm sm:text-base leading-relaxed space-y-6">
            <p className="text-[color:var(--foreground)]/55 italic">
              Last updated:{" "}
              {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}
            </p>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-[color:var(--foreground)]">Why we exist</h2>
              <p>
                We publish information designed to help readers make more confident choices when exploring online casinos and other
                forms of online gambling. We believe the industry works best when players can easily find clear explanations, honest
                comparisons, and straightforward guidance on what to expect before they sign up.
              </p>
              <p>
                We also want your experience with online casino play to be as smooth as possible. That means focusing on usability,
                quality content, and practical tools that make it easier to understand bonuses, payments, and key terms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-[color:var(--foreground)]">Keeping the site free</h2>
              <p>
                Many media sites charge for access. We choose to keep our content free so it can be used by as many people as possible.
                To do that, we rely on alternative revenue sources rather than subscriptions.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-[color:var(--foreground)]">Affiliate-based business model</h2>
              <p>
                Our primary revenue model is affiliate partnerships. In practice, that means some gambling operators may compensate us
                when a reader clicks an affiliate link on our site and later signs up or takes a qualifying action with that operator.
                Tracking may involve link clicks and cookies that help attribute sign-ups to our referrals.
              </p>
              <p>Operators typically compensate publishers in one (or a combination) of the following ways:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>
                  <strong className="text-[color:var(--foreground)]">Revenue share</strong>: we may receive a percentage of the revenue an
                  operator earns from a referred player, for as long as that player remains active.
                </li>
                <li>
                  <strong className="text-[color:var(--foreground)]">CPA (cost per acquisition)</strong>: we may receive a fixed fee when a
                  referred user opens an account and makes a deposit.
                </li>
                <li>
                  <strong className="text-[color:var(--foreground)]">Hybrid deals</strong>: some arrangements combine elements of both
                  models.
                </li>
              </ul>
              <p className="mt-3">
                This approach is common across many industries (for example: newspapers, travel guides, price comparison sites, and
                review publishers).
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-[color:var(--foreground)]">Advertising and sponsored content</h2>
              <p>
                In addition to affiliate revenue, we may earn income from on-site advertising placements and sponsored content where an
                operator pays for exposure. When content is paid for in this way, we label it clearly as{" "}
                <strong className="text-[color:var(--foreground)]">“sponsored”</strong> so readers can distinguish it from our editorial
                work.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-[color:var(--foreground)]">Does compensation affect our reviews?</h2>
              <p>
                No. Our partnerships do not dictate what we write. We aim to recommend operators we believe provide strong products and a
                better overall player experience — not the brands that would benefit us financially.
              </p>
              <p>
                We focus on balanced coverage, highlighting strengths as well as drawbacks so readers can understand what they’re
                choosing. In serious cases, we may stop working with an operator that no longer meets the standards we expect.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-[color:var(--foreground)]">Long-term approach</h2>
              <p>
                Building trust is a long-term strategy. It can be uncomfortable for operators when reviews include negatives, but we won’t
                compromise integrity by publishing claims we don’t believe or by withholding important details from readers.
              </p>
              <p>
                Our role isn’t to protect an operator’s image — it’s to help users make informed decisions by presenting a fair, accurate
                picture of what to expect.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

