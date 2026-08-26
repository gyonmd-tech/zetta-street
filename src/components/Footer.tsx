import React from "react";
import { ArrowUpRight, ArrowUp } from "lucide-react";

interface FooterProps {
  onCategoryClick: (category: string) => void;
  onLegalClick: (type: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onCategoryClick,
  onLegalClick,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="footer-section"
      className="bg-[#0a0a0a] border-t border-[#222] w-full relative"
    >
      {/* 4 Column Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 px-6 md:px-16 py-20 md:py-28 max-w-[1536px] mx-auto w-full relative">
        {/* Column 1: Product */}
        <div className="flex flex-col gap-3">
          <h5 className="font-mono-code text-xs text-white/50 uppercase tracking-widest mb-3 font-semibold">
            Shop the archive
          </h5>
          <button
            onClick={() => onCategoryClick("Outerwear")}
            className="font-hanken text-left text-white/80 hover:text-[#ffde00] transition-colors uppercase text-sm"
          >
            Outerwear
          </button>
          <button
            onClick={() => onCategoryClick("Tops")}
            className="font-hanken text-left text-white/80 hover:text-[#ffde00] transition-colors uppercase text-sm flex items-center gap-1.5"
          >
            <span>Tops</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onCategoryClick("Accessories")}
            className="font-hanken text-left text-white/80 hover:text-[#ffde00] transition-colors uppercase text-sm"
          >
            Accessories
          </button>
        </div>

        {/* Column 2: Company */}
        <div className="flex flex-col gap-3">
          <h5 className="font-mono-code text-xs text-white/50 uppercase tracking-widest mb-3 font-semibold">
            Zetta Street
          </h5>
          <button
            onClick={() => onLegalClick("About")}
            className="font-hanken text-left text-white/80 hover:text-[#ffde00] transition-colors uppercase text-sm"
          >
            About
          </button>
          <button
            onClick={() => onLegalClick("Mission")}
            className="font-hanken text-left text-white/80 hover:text-[#ffde00] transition-colors uppercase text-sm"
          >
            Mission
          </button>
          <button
            onClick={() => onLegalClick("Career")}
            className="font-hanken text-left text-white/80 hover:text-[#ffde00] transition-colors uppercase text-sm"
          >
            Career
          </button>
        </div>

        {/* Column 3: Contact */}
        <div className="flex flex-col gap-3">
          <h5 className="font-mono-code text-xs text-white/50 uppercase tracking-widest mb-3 font-semibold">
            Need clarity?
          </h5>
          <a
            href="/contact"
            className="font-hanken text-white/80 hover:text-[#ffde00] transition-colors uppercase text-sm"
          >
            Contact Studio
          </a>
          <a
            href="mailto:hello@zettastreet.id"
            className="font-hanken text-white/80 hover:text-[#ffde00] transition-colors uppercase text-sm"
          >
            hello@zettastreet.id
          </a>
        </div>

        {/* Column 4: Social Media */}
        <div className="flex flex-col gap-3">
          <h5 className="font-mono-code text-xs text-white/50 uppercase tracking-widest mb-3 font-semibold">
            Read & explore
          </h5>
          <a
            href="/lookbook"
            className="font-hanken text-white/80 hover:text-[#ffde00] transition-colors uppercase text-sm flex items-center gap-1.5"
          >
            <span>Lookbook</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="/journal"
            className="font-hanken text-white/80 hover:text-[#ffde00] transition-colors uppercase text-sm flex items-center gap-1.5"
          >
            <span>Journal</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Big Circular Rotating Badge - "GET STARTED 20% DISCOUNT" (Bottom Right) */}
        <div className="absolute right-6 md:right-16 bottom-16 hidden lg:block">
          <button
            onClick={scrollToTop}
            className="w-32 h-32 rounded-full bg-[#131313] border border-[#333] flex items-center justify-center relative hover:scale-110 transition-transform text-[#ffde00] shadow-2xl cursor-pointer group"
            title="Back to Top"
          >
            <svg
              className="w-full h-full animate-spin-slow"
              viewBox="0 0 100 100"
            >
              <path
                d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                fill="transparent"
                id="curve-footer"
              />
              <text className="font-mono-code text-[10px] uppercase tracking-widest font-bold fill-current">
                <textPath href="#curve-footer" startOffset="0">
                  • BACK TO THE SIGNAL • BACK TO THE SIGNAL
                </textPath>
              </text>
            </svg>
            <ArrowUp className="w-7 h-7 absolute text-[#ffde00] group-hover:-translate-y-1 transition-transform stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-16 py-6 border-t border-[#222] gap-4 max-w-[1536px] mx-auto">
        <div className="font-syne text-3xl sm:text-4xl text-[#ffde00] uppercase font-extrabold tracking-tighter leading-none">
          Zetta Street
        </div>
        <div className="font-mono-code text-xs text-white/50 uppercase text-center">
          ©2026 ZETTA STREET · INDEPENDENT ARCHIVE CONCEPT.
        </div>
        <div className="flex gap-6 font-mono-code text-xs text-white/50 uppercase">
          <button
            onClick={() => onLegalClick("Terms & Condition")}
            className="hover:text-[#ffde00] transition-colors"
          >
            Terms
          </button>
          <button
            onClick={() => onLegalClick("Privacy Policy")}
            className="hover:text-[#ffde00] transition-colors"
          >
            Privacy Policy
          </button>
          <a href="/admin" className="hover:text-[#ffde00] transition-colors">
            Zetta Ops
          </a>
        </div>
      </div>
    </footer>
  );
};
