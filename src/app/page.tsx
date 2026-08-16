import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-32 lg:py-40 border-b border-outline-variant">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            <div className="md:col-span-9 lg:col-span-10">
              <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-6 md:mb-8 leading-tight">
                Strategic Legal Counsel for Enterprises
              </h1>
              <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-2xl mb-12 md:mb-16">
                We provide high-stakes representation and precise corporate advisory for industry leaders. A singular focus on resolving complex legal challenges with unparalleled discretion and authority.
              </p>
              <Link href="#contact" className="inline-flex items-center gap-2 font-label-caps text-label-caps text-primary border-b border-primary pb-1 hover:opacity-60 transition-opacity duration-300 uppercase tracking-widest">
                Schedule a Consultation
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Practice Areas */}
        <section id="practice-areas" className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-24 border-b border-outline-variant">
          <div className="mb-12 md:mb-16">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">
              Areas of Expertise
            </span>
          </div>
          <div className="flex flex-col">
            {["Corporate Formation", "Mergers & Acquisitions", "Intellectual Property", "Commercial Litigation"].map((area, index, arr) => (
              <Link
                key={area}
                href={`#${area.toLowerCase().replace(/\s+/g, "-")}`}
                className={`group border-t ${index === arr.length - 1 ? 'border-b' : ''} border-outline-variant py-6 md:py-12 flex justify-between items-center transition-all duration-300 hover:pl-4`}
              >
                <h2 className="font-headline-sm text-headline-sm md:font-headline-md md:text-headline-md text-primary pr-4">{area}</h2>
                <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">
                  arrow_outward
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Trust Signals */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-16 border-b border-outline-variant">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
            <div className="md:col-span-3 mb-6 md:mb-0">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">
                Recognized By
              </span>
            </div>
            <div className="md:col-span-9 flex flex-wrap gap-x-8 md:gap-x-16 gap-y-6 md:gap-y-8 opacity-60 grayscale">
              <span className="font-headline-sm text-headline-sm text-primary tracking-tight">Chambers & Partners</span>
              <span className="font-headline-sm text-headline-sm text-primary tracking-tight italic">The Legal 500</span>
              <span className="font-headline-sm text-headline-sm text-primary tracking-tight uppercase">Martindale-Hubbell</span>
            </div>
          </div>
        </section>

        {/* Attorney Profiles */}
        <section id="team" className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-24 border-b border-outline-variant">
          <div className="mb-12 md:mb-24 flex justify-between items-end">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Partners</span>
            <Link href="#team" className="hidden md:inline-flex items-center gap-2 font-label-caps text-label-caps text-primary border-b border-primary pb-1 hover:opacity-60 transition-opacity duration-300 uppercase tracking-widest">
              View Full Team
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-gutter">
            <div className="group cursor-pointer">
              <div className="w-full aspect-[4/5] sm:aspect-[3/4] mb-4 md:mb-6 overflow-hidden bg-surface-variant border border-outline-variant relative">
                <Image fill sizes="(max-width: 768px) 100vw, 33vw" alt="Jonathan Lexis" className="object-cover filter grayscale group-hover:scale-105 transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkjsviRiLzIvTi4T8Xp_JbQ-H30x6gWi8RXVxY7WQ-cc9V0A7uNdLpO2JUNUXmCFM4trMqoDqwifGRZTEQGGruuTXbBQOaw9SnUcvKHbaWEGcRJ34LUFmZMHTrfzPc4KUyca_5q-Y4rxRbNvrlUys9X0lhPUlmxqAi4fKqPBBB5LWNZH_lwoOfo0XCFv5yLq1Mv5heIvmNKrxw64AXMPM3CSDPr66n5Ibx7aSl7ncxHhi6J2r9uIoI4A" />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-1 md:mb-2">Jonathan Lexis</h3>
              <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Managing Partner, M&A</p>
            </div>
            <div className="group cursor-pointer">
              <div className="w-full aspect-[4/5] sm:aspect-[3/4] mb-4 md:mb-6 overflow-hidden bg-surface-variant border border-outline-variant relative">
                <Image fill sizes="(max-width: 768px) 100vw, 33vw" alt="Eleanor Vance" className="object-cover filter grayscale group-hover:scale-105 transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXrK18EOcdAMMbUBp6NAPzt74_MX0PbyW0Ym9GRzkC5uNQxtlioObH5ThSwDe9hrDRiFZ7OrDwKlWd21f-p8BPgrPmti-dTxgTk--_84i1y87zJEk0gTRSe4U8M1MndA8KSmeKlcy2SLhlSgC6yw4h4HElwBn5buLDTFCDJ4-YhceQZWr54QjVbJvWUm16aJ3W_gbInm2IIHYXVnlvE23_wL3u7yAYKtnntRXO1Gq_zS_8dM82PPezcQ" />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-1 md:mb-2">Eleanor Vance</h3>
              <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Partner, Litigation</p>
            </div>
            <div className="group cursor-pointer">
              <div className="w-full aspect-[4/5] sm:aspect-[3/4] mb-4 md:mb-6 overflow-hidden bg-surface-variant border border-outline-variant relative">
                <Image fill sizes="(max-width: 768px) 100vw, 33vw" alt="Marcus Sterling" className="object-cover filter grayscale group-hover:scale-105 transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArxEXQXIdW1JbtVehKxNYAPvoYtbNNcmGH2ZvDpSxBoKvGBTlpB3gH0Y-gTMD80NXVn_NQp2G9OllQuOb9oyrzvK0iawBOmFcMS31pFQ45XiHtNPnPYRksrcg_lDXrBjhRkyhvehnQ7QZBxPpJaLxHk9tWuV7dA4RNV-vij7f176Rjj29VViii64NeJ828Xv0AIzfkPQhxCJUMCloaWSz3qW-fDAPHEKadYwnQxw3a5HieAA9lGoy3Bg" />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-1 md:mb-2">Marcus Sterling</h3>
              <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Partner, IP Law</p>
            </div>
          </div>
          <Link href="#team" className="md:hidden inline-flex mt-8 items-center gap-2 font-label-caps text-label-caps text-primary border-b border-primary pb-1 hover:opacity-60 transition-opacity duration-300 uppercase tracking-widest">
            View Full Team
          </Link>
        </section>

        {/* Contact Section */}
        <section id="contact" className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            <div className="md:col-span-5 mb-12 md:mb-0">
              <h2 className="font-headline-md text-headline-md text-primary mb-6 md:mb-8">
                Inquiries
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8 md:mb-12 max-w-sm">
                To arrange a confidential consultation, please submit your inquiry. Our offices will respond within 24 hours.
              </p>
              <div className="flex flex-col gap-6">
                <div>
                  <span className="block font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest mb-2">Kanpur Office</span>
                  <p className="font-body-md text-body-md text-primary">Kanpur, Uttar Pradesh</p>
                </div>
                <div>
                  <span className="block font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest mb-2">Direct Line</span>
                  <p className="font-body-md text-body-md text-primary">+1 (212) 555-0198</p>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <form className="flex flex-col gap-8">
                <div className="relative">
                  <label htmlFor="name" className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest block mb-2">Full Name</label>
                  <input type="text" id="name" placeholder="Enter your full name" className="w-full bg-transparent border-0 border-b border-outline-variant py-2 px-0 font-body-md text-body-md text-primary focus:ring-0 focus:border-primary transition-colors rounded-none placeholder:text-outline-variant" />
                </div>
                <div className="relative">
                  <label htmlFor="email" className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest block mb-2">Email Address</label>
                  <input type="email" id="email" placeholder="Enter your corporate email" className="w-full bg-transparent border-0 border-b border-outline-variant py-2 px-0 font-body-md text-body-md text-primary focus:ring-0 focus:border-primary transition-colors rounded-none placeholder:text-outline-variant" />
                </div>
                <div className="relative">
                  <label htmlFor="message" className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest block mb-2">Nature of Inquiry</label>
                  <textarea id="message" rows={3} placeholder="Briefly describe your legal matter" className="w-full bg-transparent border-0 border-b border-outline-variant py-2 px-0 font-body-md text-body-md text-primary focus:ring-0 focus:border-primary transition-colors rounded-none placeholder:text-outline-variant resize-none"></textarea>
                </div>
                <button type="submit" className="bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest py-4 px-8 mt-2 md:mt-4 rounded-none hover:bg-secondary transition-colors duration-300 self-start w-full md:w-auto">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full relative bottom-0 border-t border-outline-variant bg-background pb-20 md:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-gutter w-full px-margin-mobile md:px-margin-desktop pt-12 md:pt-16 pb-8 max-w-container-max mx-auto">
          <div className="sm:col-span-2 md:col-span-1 mb-4 md:mb-0">
            <span className="block font-headline-sm text-headline-sm text-primary mb-4">Law firm</span>
            <p className="font-body-md text-body-md text-on-tertiary-fixed-variant">
              © 2024 Law firm. All rights reserved. Professional Legal Corporation.
            </p>
          </div>
          <div className="md:col-start-3">
            <ul className="flex flex-col gap-4">
              <li><Link href="#" className="font-body-md text-body-md text-on-tertiary-fixed-variant hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="font-body-md text-body-md text-on-tertiary-fixed-variant hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <ul className="flex flex-col gap-4">
              <li><Link href="#" className="font-body-md text-body-md text-on-tertiary-fixed-variant hover:text-primary transition-colors">Disclosures</Link></li>
              <li><Link href="#" className="font-body-md text-body-md text-on-tertiary-fixed-variant hover:text-primary transition-colors">Accessibility</Link></li>
              <li><Link href="#" className="font-body-md text-body-md text-on-tertiary-fixed-variant hover:text-primary transition-colors">Sitemap</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 md:left-1/2 md:-translate-x-1/2 bg-black md:rounded-t-2xl px-4 md:px-6 py-3 flex items-center justify-center shadow-lg border-t md:border border-b-0 border-gray-800">
          <div className="font-body-sm text-[13px] text-gray-300 font-medium flex items-center justify-center gap-2 flex-wrap text-center">
            Designed and developed by 
            <a href="https://dimisi.tech/" target="_blank" rel="noopener noreferrer" className="inline-block transition-opacity hover:opacity-80 mt-1 sm:mt-0">
              <Image src="/dimisi-logo.png" alt="Dimisi" width={100} height={20} className="h-5 w-auto object-contain" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
