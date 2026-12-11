import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current shrink-0" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current shrink-0" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export function FounderProfileSection({
  showFullPageLink = false,
}: {
  showFullPageLink?: boolean;
}) {
  const { navigate } = usePlatform();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="developer" className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-medium text-[#22D3EE]">About the Developer</div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            THE PERSON BEHIND THE PROJECT
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Technology with purpose. Innovation with responsibility.
          </p>
        </div>

        {showFullPageLink && (
          <button
            type="button"
            onClick={() => {
              navigate('/about');
              window.setTimeout(() => {
                document.getElementById('developer')?.scrollIntoView({ behavior: 'smooth' });
              }, 80);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#318BFF] hover:text-white cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Open About &amp; Developer Profile</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Portrait & Identity Column */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-5">
            <div className="w-full max-w-[280px] aspect-square overflow-hidden rounded-xl border border-slate-700/80 bg-[#07111F]">
              {!imgFailed ? (
                <img
                  src="/assets/aistudio/safal_468e0d6e.jpg"
                  alt="Safal Panta — Founder & Developer of CivicShield Nepal"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0C1929] to-[#07111F]">
                  <span className="font-display text-5xl font-bold tracking-tight text-[#318BFF]">
                    SP
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-bold tracking-tight text-white">
                SAFAL PANTA
              </h3>
              <div className="text-sm font-medium text-[#22D3EE]">
                Founder &amp; Developer
              </div>
              <div className="text-xs text-slate-400">
                Founder &amp; Developer of the CivicShield Nepal Concept · SPPyntex
              </div>
            </div>

            {/* Professional Links */}
            <div className="w-full flex flex-col gap-2.5 pt-1">
              <a
                href="https://www.linkedin.com/in/safal-panta-a69958415/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-between gap-3 rounded-md border border-slate-700 bg-[#07111F] px-4 py-2 text-xs font-semibold text-white hover:border-[#318BFF] hover:text-[#318BFF] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              </a>

              <a
                href="https://github.com/safalpanta916-crypto"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-between gap-3 rounded-md border border-slate-700 bg-[#07111F] px-4 py-2 text-xs font-semibold text-white hover:border-[#318BFF] hover:text-[#318BFF] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <GitHubIcon />
                  <span>GitHub</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              </a>

              <a
                href="https://sppyntex.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-between gap-3 rounded-md bg-[#318BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2574DB] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <img
                    src="/assets/aistudio/sppyntexlogo_cfc41181.jpg"
                    alt="SPPyntex mark"
                    referrerPolicy="no-referrer"
                    className="h-4 w-4 rounded-sm object-cover"
                  />
                  <span>SPPyntex Portfolio</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Biography Column */}
          <div className="lg:col-span-8 space-y-5 lg:border-l lg:border-slate-800/80 lg:pl-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 border-b border-slate-800/80 pb-4">
              <span className="font-medium text-slate-200">Safal Panta</span>
              <span aria-hidden="true">·</span>
              <span>Organization: SPPyntex</span>
              <span aria-hidden="true">·</span>
              <span>Nepal</span>
            </div>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
              <p>
                I&apos;m Safal Panta, a cybersecurity student and technology enthusiast from Nepal, interested in cybersecurity, networking, artificial intelligence, and building technology-driven solutions to real-world problems.
              </p>
              <p>
                Through SPPyntex, I explore ideas and develop digital projects that combine technology, innovation, and practical problem-solving.
              </p>
              <p>
                CivicShield Nepal is an independent civic-technology concept developed to explore how digital platforms could improve emergency response visibility, citizen access to police services, and institutional transparency.
              </p>
              <p className="text-white font-medium">
                I believe technology should not only make everyday life more convenient but also contribute to safer communities and more accountable public services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
