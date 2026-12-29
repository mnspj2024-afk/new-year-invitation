import React, { useState } from 'react';
import { Disc3, Volume2, VolumeX } from 'lucide-react';
import { DiscoFirework, RetroStar } from './RetroDoodles';
import { fireSparklePop } from '../utils/exportInvite';

const DISCO_IMG = `${import.meta.env.BASE_URL}src/assets/images/maroon_disco_ball_1798523083567.jpg`;

interface InvitationCoverProps {
  isExiting: boolean;
  musicOn: boolean;
  onToggleMusic: () => void;
  onOpenInvitation: () => void;
}

export const InvitationCover: React.FC<InvitationCoverProps> = ({
  isExiting,
  musicOn,
  onToggleMusic,
  onOpenInvitation,
}) => {
  const [discoFailed, setDiscoFailed] = useState(false);
  const [discoSpinning, setDiscoSpinning] = useState(false);

  const handleDiscoClick = () => {
    setDiscoSpinning(false);
    window.requestAnimationFrame(() => setDiscoSpinning(true));
    fireSparklePop(0.5, 0.25);
    window.setTimeout(() => setDiscoSpinning(false), 780);
  };

  return (
    <section
      className={`fixed inset-0 z-40 min-h-[100dvh] w-full cover-backdrop flex flex-col items-center justify-center px-4 py-6 sm:p-6 overflow-y-auto overflow-x-hidden ${
        isExiting ? 'animate-cover-exit pointer-events-none' : ''
      }`}
      aria-label="Invitation cover for NEW YEAR GATHERING 2027 — ANAK-ANAK MAS DOR"
    >
      {/* Subtle Ambient Light Rays */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(214,169,84,0.22)_0%,transparent_68%)] animate-shimmer-ray" />
        {/* Floating Confetti Flecks */}
        <span className="absolute top-[14%] left-[12%] w-3.5 h-1.5 rounded-full bg-[#E5A9B0] rotate-[28deg] animate-float-gentle opacity-80" />
        <span className="absolute top-[22%] right-[14%] w-3 h-3 rounded-full bg-[#A8CBD8] animate-float-drift-alt opacity-75" />
        <span className="absolute bottom-[18%] left-[10%] w-4 h-1.5 rounded-full bg-[#D6A954] -rotate-[32deg] animate-float-drift-alt opacity-80" />
        <span className="absolute bottom-[24%] right-[11%] w-3 h-1.5 rounded-full bg-[#E5A9B0] rotate-[40deg] animate-float-gentle opacity-75" />
        <span className="absolute top-[52%] left-[7%] w-2.5 h-2.5 rounded-full bg-[#D6A954]/80 animate-twinkle" />
        <span className="absolute top-[46%] right-[8%] w-2.5 h-2.5 rounded-full bg-[#FBF1E0]/70 animate-twinkle" />
      </div>

      {/* Music Toggle (OFF by default) */}
      <button
        type="button"
        onClick={onToggleMusic}
        aria-label={musicOn ? 'Mute retro party music' : 'Play retro party music'}
        aria-pressed={musicOn}
        className="fixed top-4 right-4 z-50 min-w-[44px] min-h-[44px] px-3 rounded-full bg-[#4A0E1E]/85 text-[#FBF1E0] border border-[#D6A954]/60 backdrop-blur-sm flex items-center gap-2 text-xs font-bold hover:bg-[#721B2E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A954]"
      >
        {musicOn ? (
          <>
            <Volume2 className="w-4 h-4 text-[#D6A954] shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">Music On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-[#E5A9B0] shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">Music Off</span>
          </>
        )}
      </button>

      {/* Ornate Double-Framed Vintage Cover Card */}
      <div className="relative w-full max-w-[440px] rounded-[28px] border-2 border-[#D6A954]/75 bg-[#3C0917]/55 backdrop-blur-[2px] p-2.5 shadow-[0_28px_70px_rgba(12,2,6,0.68)]">
        <div className="relative rounded-[20px] border border-dashed border-[#E5A9B0]/45 px-5 py-8 sm:px-8 sm:py-10 flex flex-col items-center text-center overflow-hidden">
          {/* Corner Fireworks & Retro Stars */}
          <DiscoFirework
            className="absolute top-3 left-2 w-10 h-10 sm:w-12 sm:h-12 opacity-90 animate-twinkle pointer-events-none"
            primary="#D6A954"
            secondary="#E5A9B0"
          />
          <DiscoFirework
            className="absolute top-3 right-2 w-10 h-10 sm:w-12 sm:h-12 opacity-85 animate-twinkle pointer-events-none"
            primary="#A8CBD8"
            secondary="#D6A954"
          />
          <RetroStar
            color="#D6A954"
            className="w-4 h-4 absolute bottom-5 left-4 opacity-85 animate-twinkle pointer-events-none"
          />
          <RetroStar
            color="#E5A9B0"
            className="w-4 h-4 absolute bottom-5 right-4 opacity-85 animate-twinkle pointer-events-none"
          />

          {/* Interactive Vintage Disco Ball Emblem */}
          <button
            type="button"
            onClick={handleDiscoClick}
            aria-label="Spin disco ball"
            className="relative mb-5 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A954] rounded-full"
          >
            <div className="absolute -inset-2.5 rounded-full bg-[#D6A954]/20 blur-md group-hover:bg-[#D6A954]/35 transition-colors pointer-events-none" />
            <div
              className={`relative w-[112px] h-[112px] sm:w-[126px] sm:h-[126px] rounded-full bg-[#FBF1E0] border-[3px] border-[#D6A954] shadow-[0_10px_28px_rgba(12,2,6,0.45)] flex items-center justify-center overflow-hidden ${
                discoSpinning ? 'animate-disco-spin-fast' : 'animate-disco-swing'
              }`}
            >
              {discoFailed ? (
                <Disc3 className="w-16 h-16 text-[#4A0E1E]" />
              ) : (
                <img
                  src={DISCO_IMG}
                  alt="Vintage 70s disco ball illustration"
                  referrerPolicy="no-referrer"
                  onError={() => setDiscoFailed(true)}
                  className="w-full h-full object-contain mix-blend-multiply scale-[1.08] select-none pointer-events-none"
                />
              )}
            </div>
          </button>

          {/* Small Decorative Text */}
          <p className="font-body font-extrabold text-[11px] sm:text-xs tracking-[0.28em] text-[#E5A9B0] uppercase">
            YOU&apos;RE INVITED TO
          </p>

          {/* Main Retro Headline */}
          <h1 className="font-display uppercase text-[#FBF1E0] text-[34px] sm:text-[42px] leading-[0.94] tracking-[0.015em] cover-title-shadow mt-2.5 text-balance">
            NEW YEAR
            <span className="block mt-1">GATHERING</span>
          </h1>

          {/* Large Vintage Year */}
          <div className="relative mt-2 mb-3">
            <span className="font-display text-[56px] sm:text-[66px] leading-none text-[#D6A954] cover-year-shadow tabular-nums tracking-[0.02em] block">
              2027
            </span>
          </div>

          {/* Event Identity */}
          <div className="flex items-center justify-center gap-2.5 w-full max-w-[290px]">
            <span className="h-[1.5px] flex-1 bg-[#D6A954]/55" aria-hidden="true" />
            <p className="font-body font-extrabold text-xs sm:text-[13px] tracking-[0.18em] text-[#FBF1E0] whitespace-nowrap">
              ANAK-ANAK MAS DOR
            </p>
            <span className="h-[1.5px] flex-1 bg-[#D6A954]/55" aria-hidden="true" />
          </div>

          {/* Short Playful Line */}
          <p className="font-hand font-bold text-[23px] sm:text-[26px] leading-[1.15] text-[#E5A9B0] mt-3 max-w-[300px]">
            &ldquo;A little celebration, a lot of memories!&rdquo;
          </p>

          {/* Prominent Opening Button */}
          <button
            type="button"
            onClick={onOpenInvitation}
            className="mt-7 w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-full bg-[#FBF1E0] text-[#4A0E1E] font-body font-extrabold text-xs sm:text-sm tracking-[0.1em] border-2 border-[#D6A954] shadow-[0_6px_0px_#721B2E,0_14px_28px_rgba(12,2,6,0.45)] hover:bg-[#D6A954] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF1E0] whitespace-nowrap"
          >
            OPEN YOUR INVITATION ✨
          </button>
        </div>
      </div>
    </section>
  );
};
