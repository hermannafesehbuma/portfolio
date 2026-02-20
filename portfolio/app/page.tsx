import Navbar from "@/components/Navbar";
import ImpactGallery from "@/components/ImpactGallery";
import FitmyDeepDive from "@/components/FitmyDeepDive";
import MyPadiDeepDive from "@/components/MyPadiDeepDive";
import TechStack from "@/components/TechStack";
import Qualifications from "@/components/Qualifications";
import Milestones from "@/components/Milestones";

export default function Home() {
  return (
    <main className="min-h-screen bg-black selection:bg-forest-green selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Cinematic Backdrop Placeholder */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-1000"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-star-field-in-the-deep-space-34336-large.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center space-y-8">
          <div className="inline-block px-4 py-1.5 rounded-full border border-forest-green/30 bg-forest-green/5 backdrop-blur-sm text-forest-green text-xs font-bold tracking-[0.2em] uppercase mb-4 animate-pulse">
            Available for Strategic Partnerships
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-[0.9]">
            Building <span className="text-forest-green">Impact</span><br />
            Through Engineering.
          </h1>

          <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium">
            Blending software engineering with cinematic storytelling to create products that don&apos;t just work they inspire.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <a href="#impact" className="px-8 py-4 bg-forest-green hover:bg-forest-green-muted text-white rounded-full font-bold transition-all transform hover:scale-105">
              Explore Case Studies
            </a>
            <a href="#stack" className="px-8 py-4 border border-white/20 hover:border-forest-green/50 hover:bg-forest-green/5 text-white rounded-full font-bold transition-all">
              The Architecture
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
          <span className="text-[10px] font-bold tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-forest-green" />
        </div>
      </section>

      {/* Evolution Section ("The Why") */}
      <section className="py-24 px-6 md:px-12 border-y border-white/5 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-3xl bg-forest-green/20 border border-forest-green/30 flex-shrink-0 relative group overflow-hidden">
              <div className="absolute inset-0 bg-[url('/hermann.jpg')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Afeseh-Bidnyugha Hermann Buma</h2>
              <div className="text-forest-green font-bold text-sm tracking-widest uppercase">The Evolution</div>
              <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed italic border-l-4 border-forest-green pl-6 py-2">
                &quot;My journey began in Bamenda, fueled by a desire to see technology create tangible jobs in Cameroon. With over 3 years of experience building products like Fitmy and My Padi, I&apos;ve realized that to truly change a community, you have to build the platforms yourself. Today, I blend software engineering with cinematic storytelling to create products that don&apos;t just work—they inspire.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      <ImpactGallery />
      <Qualifications />
      <FitmyDeepDive />
      <MyPadiDeepDive />
      <TechStack />
      <Milestones />

      {/* Final Call to Action */}
      <section id="contact" className="py-32 px-6 text-center bg-zinc-900">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter">Ready to <span className="text-forest-green">build?</span></h2>
          <p className="text-zinc-400 text-lg">
            Let’s talk about products, engineering, or cinematic storytelling.
            I’m always open to new challenges.
          </p>
          <div className="flex flex-col items-center gap-4">
            <a
              href="mailto:bumahermann13@gmail.com"
              className="inline-block px-12 py-5 bg-white text-black text-xl font-black rounded-full hover:bg-forest-green hover:text-white transition-all transform hover:scale-110 shadow-2xl shadow-forest-green/20"
            >
              bumahermann13@gmail.com
            </a>
            <a
              href="tel:+237673489802"
              className="text-2xl font-bold text-white hover:text-forest-green transition-colors"
            >
              +237 673 489 802
            </a>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5 text-center text-zinc-600 text-xs font-medium tracking-widest uppercase">
        © 2026 Hermann. Built with Next.js, Tailwind & Forest Green Accents.
      </footer>
    </main>
  );
}
