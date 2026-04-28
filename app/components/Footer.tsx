import Logo from './Logo';
import Image from "next/image";
import { BRAND } from "../config/brand";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[color:var(--surface-1)] border-t border-white/10 py-6 sm:py-8 lg:py-12"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-center mb-6 sm:mb-8">
          <Logo />
        </div>

        <div className="border-y border-white/10 py-4 sm:py-5">
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] sm:text-xs tracking-wider font-semibold uppercase text-[color:var(--foreground)]/80">
            <a className="hover:opacity-90 transition-opacity" href="/privacy#cookies">Cookie Policy</a>
            <a className="hover:opacity-90 transition-opacity" href="/terms">Terms of Service</a>
            <a className="hover:opacity-90 transition-opacity" href="/privacy">Privacy Policy</a>
            <a className="hover:opacity-90 transition-opacity" href="/about">About Us</a>
            <a className="hover:opacity-90 transition-opacity" href="/faq">FAQ</a>
          </nav>

          <p className="mt-4 text-[11px] sm:text-xs leading-relaxed text-[color:var(--foreground)]/70">
            {BRAND.domain.toUpperCase()} IS A COMPLETELY INDEPENDENT WEBSITE THAT OFFERS NEWS, OPINIONS AND INSIGHT RELATING TO ONLINE CASINOS. THEREFORE, ALL OPINIONS PRESENTED HERE ARE OUR OWN AND NOT THOSE OF THE COMPANIES MENTIONED ON THIS WEBSITE. ANYWHERE WE PRESENT A FACT, WE ARE ABLE TO CORROBORATE IT. THE BRANDS FEATURED HERE ALL PRESENT THEIR OWN TERMS AND CONDITIONS ON THEIR RESPECTIVE WEBSITES AND USERS SHOULD ALWAYS MAKE SURE TO READ THEM BEFORE PLAYING. ALL TERMS AND CONDITIONS PERTAINING TO SPECIFIC ADVICE ON THIS WEBSITE CAN BE FOUND BELOW AND ON THE BRANDS' OWN WEBSITE. IN ORDER TO RATE EACH CASINO, WE USE INFORMATION FROM VARIOUS SOURCES INCLUDING USER COMMENTS AND THIRD-PARTY REVIEWS. OCCASIONALLY, WE ALSO TAKE INTO ACCOUNT OUR OWN ALGORITHMS AS WELL AS THOSE OF THIRD-PARTY AGENCIES. IN ORDER TO KEEP THIS INFORMATION COMPLETELY FREE FOR OUR USERS, WE MAY TAKE PAYMENT FROM SOME OF THE COMPANIES LISTED HERE. WE STRIVE TO ENSURE THAT ALL INFORMATION HERE IS FACTUAL AT TIME OF WRITING, WE HEREBY DISAVOW ALL GUARANTEES FEATURED HERE. THIS INCLUDES CLAIMS AS REGARDS RELEVANCE, APPLICATION AND ANY MARKETING MATERIALS. {BRAND.domain.toUpperCase()} IS AN "AS-IS" SITE, MEANING ANY USE OF THE SITE OR INFORMATION PROVIDED ON IT IS STRICTLY AT THE USER'S OWN RISK.
          </p>
        </div>
        
        <div className="mt-6 sm:mt-10 flex flex-col items-center gap-3">
          <p className="text-[color:var(--foreground)]/75 text-xs sm:text-sm uppercase tracking-widest font-semibold">
            Play Responsibly
          </p>
          <div className="w-full max-w-4xl rounded-2xl bg-[color:var(--muted)]/25 border border-white/10 px-4 py-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 items-center gap-3 sm:gap-5">
              <a
                href="https://www.gambleaware.org"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GambleAware"
                className="justify-self-center hover:opacity-90 transition-opacity"
              >
                <Image
                  src="/gamble-aware-logo.svg"
                  alt="GambleAware"
                  width={320}
                  height={80}
                  className="h-10 w-auto"
                />
              </a>
              <a
                href="https://www.gamcare.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GamCare"
                className="justify-self-center hover:opacity-90 transition-opacity"
              >
                <Image src="/cam-care-logo.svg" alt="GamCare" width={220} height={48} className="h-10 w-auto" />
              </a>
              <a
                href="https://www.gamstop.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GAMSTOP"
                className="justify-self-center hover:opacity-90 transition-opacity"
              >
                <Image
                  src="/gamstop-vector-logo.svg"
                  alt="GAMSTOP"
                  width={200}
                  height={40}
                  className="h-10 w-auto"
                />
              </a>
              <div className="justify-self-center">
                <Image src="/18pluss.png" alt="18+ only" width={64} height={64} className="h-10 w-auto" />
              </div>
            </div>
          </div>
          <p className="text-[color:var(--foreground)]/70 text-[11px] sm:text-xs text-center max-w-4xl leading-relaxed mt-1">
            New customers only. 18+. T&amp;Cs apply.{" "}
            <a
              href="https://www.begambleaware.org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              BeGambleAware.org
            </a>
            . National Gambling Helpline: 0808 8020 133.
          </p>
        </div>

        <div className="border-t border-white/10 pt-4 sm:pt-6 text-center mt-6">
          <p className="text-[color:var(--foreground)]/55 text-xs sm:text-sm">
            &copy; {BRAND.year} {BRAND.domain}. For informational purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
