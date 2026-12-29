import React, { useState } from 'react';
import {
  ArrowUp,
  BookOpen,
  CalendarPlus,
  Check,
  ChevronDown,
  Copy,
  Disc3,
  Gamepad2,
  Gift,
  MessageCircle,
  PartyPopper,
  Shirt,
  UtensilsCrossed,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CalendarDoodle,
  ClockDoodle,
  DiscoFirework,
  PinDoodle,
  RetroStar,
  RetroSwirlLine,
  WavySectionDivider,
} from './RetroDoodles';
import {
  EVENT_TITLE_FULL,
  buildWhatsAppShareUrl,
  copyInvitationText,
  downloadCalendarIcs,
  fireFinaleConfetti,
  fireSparklePop,
} from '../utils/exportInvite';

const DISCO_IMG = `${import.meta.env.BASE_URL}src/assets/images/maroon_disco_ball_1798523083567.jpg`;
const GIFT_IMG = `${import.meta.env.BASE_URL}src/assets/images/maroon_gift_retro_1798523080790.jpg`;
const POTLUCK_IMG = `${import.meta.env.BASE_URL}src/assets/images/maroon_potluck_retro_1798523080574.jpg`;
const CONTROLLER_IMG = `${import.meta.env.BASE_URL}src/assets/images/maroon_controller_retro_1798523081059.jpg`;
const FASHION_IMG = `${import.meta.env.BASE_URL}src/assets/images/maroon_fashion_retro_1798523082624.jpg`;

interface ArtImageProps {
  src: string;
  alt: string;
  imgClass?: string;
  fallbackIcon: React.ReactNode;
}

const ArtImage: React.FC<ArtImageProps> = ({ src, alt, imgClass = '', fallbackIcon }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex items-center justify-center text-[#4A0E1E]">
        {fallbackIcon}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-contain mix-blend-multiply select-none pointer-events-none ${imgClass}`}
    />
  );
};

interface InvitationDetailsProps {
  musicOn: boolean;
  onToggleMusic: () => void;
  onBackToCover: () => void;
  onNotify: (msg: string) => void;
}

export const InvitationDetails: React.FC<InvitationDetailsProps> = ({
  musicOn,
  onToggleMusic,
  onBackToCover,
  onNotify,
}) => {
  const [copied, setCopied] = useState(false);
  const [discoSpinning, setDiscoSpinning] = useState(false);
  const whatsappUrl = buildWhatsAppShareUrl();

  const handleDiscoClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ox = (rect.left + rect.width / 2) / window.innerWidth;
    const oy = (rect.top + rect.height / 2) / window.innerHeight;
    setDiscoSpinning(false);
    window.requestAnimationFrame(() => setDiscoSpinning(true));
    fireSparklePop(ox, oy);
    window.setTimeout(() => setDiscoSpinning(false), 780);
  };

  const handleCardSparkle = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ox = (rect.left + rect.width / 2) / window.innerWidth;
    const oy = (rect.top + rect.height / 2) / window.innerHeight;
    fireSparklePop(ox, oy);
  };

  const handleCopy = async () => {
    const ok = await copyInvitationText();
    if (ok) {
      setCopied(true);
      onNotify('Invitation text copied for WhatsApp');
      window.setTimeout(() => setCopied(false), 2200);
    } else {
      onNotify('Copy failed — please try again.');
    }
  };

  const handleCalendar = () => {
    downloadCalendarIcs();
    onNotify('Calendar event downloaded (.ics)');
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen details-backdrop animate-magazine-in pb-10">
      {/* Compact Sticky Top Navigation (52px — well within 15% mobile cap) */}
      <header className="sticky top-0 z-30 h-[52px] w-full bg-[#360815]/92 backdrop-blur-md border-b border-[#D6A954]/30">
        <div className="max-w-[920px] mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToCover}
            className="min-h-[40px] px-2.5 flex items-center gap-1.5 text-xs font-bold text-[#FBF1E0] hover:text-[#D6A954] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A954] rounded-md"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Cover</span>
          </button>

          <nav
            className="flex items-center gap-3 sm:gap-6 text-[11px] sm:text-xs font-bold text-[#FBF1E0]/85"
            aria-label="Invitation sections"
          >
            <a
              href="#activities"
              className="hover:text-[#D6A954] transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Activities
            </a>
            <a
              href="#dress-code"
              className="hover:text-[#E5A9B0] transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Dress Code
            </a>
            <a
              href="#details"
              className="hover:text-[#A8CBD8] transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Details
            </a>
          </nav>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicOn ? 'Mute retro party music' : 'Play retro party music'}
            aria-pressed={musicOn}
            className="min-w-[40px] min-h-[40px] px-2 flex items-center justify-center rounded-full border border-[#D6A954]/45 text-[#FBF1E0] hover:bg-[#721B2E] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A954]"
          >
            {musicOn ? (
              <Volume2 className="w-4 h-4 text-[#D6A954]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#E5A9B0]" />
            )}
          </button>
        </div>
      </header>

      {/* Main Vertical Retro Magazine Container */}
      <main className="max-w-[920px] mx-auto px-3 sm:px-6 pt-5 sm:pt-8">
        <div className="rounded-[28px] overflow-hidden border-[3px] border-[#D6A954] shadow-[0_28px_80px_rgba(12,2,6,0.65)] vintage-cream-paper text-[#4A0E1E]">
          {/* ================= HERO / HEADLINE ================= */}
          <section className="relative px-5 sm:px-10 pt-8 pb-8 sm:pt-12 sm:pb-10 text-center overflow-hidden">
            {/* Decorative Fireworks & Stars */}
            <DiscoFirework
              className="absolute top-3 left-2 sm:left-6 w-12 h-12 sm:w-16 sm:h-16 animate-twinkle pointer-events-none"
              primary="#D6A954"
              secondary="#E5A9B0"
            />
            <DiscoFirework
              className="absolute top-4 right-2 sm:right-6 w-11 h-11 sm:w-14 sm:h-14 animate-twinkle pointer-events-none"
              primary="#A8CBD8"
              secondary="#721B2E"
            />
            <RetroStar
              color="#D6A954"
              className="absolute bottom-8 left-5 sm:left-12 w-5 h-5 animate-float-gentle pointer-events-none"
            />
            <RetroStar
              color="#E5A9B0"
              className="absolute bottom-10 right-6 sm:right-14 w-5 h-5 animate-float-drift-alt pointer-events-none"
            />

            {/* Small Interactive Disco Ball */}
            <button
              type="button"
              onClick={handleDiscoClick}
              aria-label="Spin disco ball for sparkles"
              className={`mx-auto mb-4 w-[78px] h-[78px] sm:w-[92px] sm:h-[92px] rounded-full bg-[#FFF9EF] border-2 border-[#D6A954] shadow-[0_6px_18px_rgba(74,14,30,0.16)] flex items-center justify-center overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A0E1E] ${
                discoSpinning ? 'animate-disco-spin-fast' : 'animate-disco-swing'
              }`}
            >
              <ArtImage
                src={DISCO_IMG}
                alt="Vintage disco ball"
                imgClass="scale-[1.1]"
                fallbackIcon={<Disc3 className="w-10 h-10 text-[#4A0E1E]" />}
              />
            </button>

            <p className="font-body font-extrabold text-[11px] sm:text-xs tracking-[0.26em] text-[#721B2E] uppercase">
              YOU&apos;RE INVITED TO
            </p>

            <h1 className="font-display uppercase text-[#4A0E1E] text-[32px] sm:text-[50px] md:text-[56px] leading-[0.94] tracking-[0.01em] paper-title-shadow mt-2 text-balance">
              NEW YEAR GATHERING
              <span className="inline-block ml-2.5 sm:ml-3 align-middle text-[24px] sm:text-[32px] text-[#D6A954] bg-[#4A0E1E] border-2 border-[#D6A954] rounded-full px-4 py-1 -rotate-[4deg] shadow-[3px_3px_0px_#E5A9B0] tabular-nums">
                2027
              </span>
            </h1>

            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 sm:w-12 bg-[#D6A954] rounded-full" aria-hidden="true" />
              <p className="font-body font-extrabold text-xs sm:text-sm tracking-[0.2em] text-[#721B2E] uppercase">
                ANAK-ANAK MAS DOR
              </p>
              <span className="h-[2px] w-8 sm:w-12 bg-[#D6A954] rounded-full" aria-hidden="true" />
            </div>

            <p className="font-hand font-bold text-[24px] sm:text-[30px] leading-[1.15] text-[#4A0E1E] mt-3 max-w-[460px] mx-auto">
              &ldquo;New Year, New Memories, Same Crazy Team!&rdquo;
            </p>

            <div className="flex justify-center mt-2">
              <RetroSwirlLine color="#D6A954" className="w-36 h-3" />
            </div>

            <a
              href="#activities"
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.14em] text-[#721B2E] uppercase hover:text-[#4A0E1E] transition-colors py-2"
            >
              <span>Scroll to explore</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </a>
          </section>

          {/* ================= WAVY DIVIDER ================= */}
          <WavySectionDivider fill="#FFF4E4" bg="#FBF1E0" />

          {/* ================= EVENT ACTIVITIES ================= */}
          <section
            id="activities"
            className="bg-[#FFF4E4] px-5 sm:px-10 py-9 sm:py-12 scroll-mt-[52px]"
            aria-labelledby="activities-heading"
          >
            <div className="text-center mb-8">
              <p className="font-body font-extrabold text-[11px] tracking-[0.26em] text-[#721B2E] uppercase">
                WHAT&apos;S HAPPENING
              </p>
              <h2
                id="activities-heading"
                className="font-display uppercase text-[28px] sm:text-[38px] leading-[1.02] text-[#4A0E1E] mt-1.5 paper-title-shadow"
              >
                EVENT ACTIVITIES
              </h2>
              <div className="flex justify-center mt-2">
                <RetroSwirlLine color="#E5A9B0" className="w-28 h-2.5" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-5 items-stretch">
              {/* Card 1: GIFT EXCHANGE */}
              <article
                onClick={handleCardSparkle}
                className="group relative flex flex-row md:flex-col items-center md:text-center gap-4 bg-[#FFFDF8] border-2 border-[#4A0E1E] rounded-[20px] p-5 retro-card-shadow-pink md:-rotate-[1deg] hover:rotate-0 hover:-translate-y-1.5 transition-all duration-200 cursor-pointer"
              >
                <div
                  className="absolute -top-2.5 left-8 w-10 h-3.5 bg-[#A8CBD8] border border-[#4A0E1E]/40 -rotate-[3deg] rounded-[2px] pointer-events-none"
                  aria-hidden="true"
                />
                <div className="w-[104px] h-[104px] sm:w-[132px] sm:h-[132px] md:w-[152px] md:h-[152px] rounded-[18px] bg-[#E5A9B0]/28 border border-[#4A0E1E]/15 flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
                  <ArtImage
                    src={GIFT_IMG}
                    alt="Retro illustration of a wrapped gift with gold bow"
                    imgClass="scale-[1.15]"
                    fallbackIcon={<Gift className="w-12 h-12 text-[#721B2E]" />}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col md:items-center">
                  <h3 className="font-display text-[20px] sm:text-[21px] leading-[1.08] text-[#4A0E1E]">
                    <span aria-hidden="true" className="mr-1.5">🎁</span>
                    GIFT EXCHANGE
                  </h3>
                  <p className="font-hand font-bold text-[21px] leading-[1.1] text-[#721B2E] mt-1.5">
                    &ldquo;Bring your wrapped surprise!&rdquo;
                  </p>
                  <p className="mt-3 inline-block bg-[#D6A954]/35 border border-[#4A0E1E]/25 rounded-[8px] px-3 py-1 font-body font-extrabold text-[11.5px] tracking-[0.04em] text-[#4A0E1E] tabular-nums">
                    MIN. Rp30K – MAX. Rp50K
                    Physical items only (no food, drinks, or consumables, or secondhand items)
                  Include a meaningful quote, words of wisdom, or an uplifting message with your gift. It could be an inspiration, a little reminder, or a wish for the year ahead. ✨
                  </p>
                </div>
              </article>

              {/* Card 2: POTLUCK DINNER */}
              <article
                onClick={handleCardSparkle}
                className="group relative flex flex-row-reverse md:flex-col items-center md:text-center gap-4 bg-[#FFFDF8] border-2 border-[#4A0E1E] rounded-[20px] p-5 retro-card-shadow-blue md:rotate-[1deg] hover:rotate-0 hover:-translate-y-1.5 transition-all duration-200 cursor-pointer"
              >
                <div
                  className="absolute -top-2.5 right-8 w-10 h-3.5 bg-[#E5A9B0] border border-[#4A0E1E]/40 rotate-[3deg] rounded-[2px] pointer-events-none"
                  aria-hidden="true"
                />
                <div className="w-[104px] h-[104px] sm:w-[132px] sm:h-[132px] md:w-[152px] md:h-[152px] rounded-[18px] bg-[#A8CBD8]/28 border border-[#4A0E1E]/15 flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
                  <ArtImage
                    src={POTLUCK_IMG}
                    alt="Retro illustration of a festive food serving tray with gold dome lid"
                    imgClass="scale-[1.12]"
                    fallbackIcon={<UtensilsCrossed className="w-12 h-12 text-[#721B2E]" />}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col md:items-center">
                  <h3 className="font-display text-[20px] sm:text-[21px] leading-[1.08] text-[#4A0E1E]">
                    <span aria-hidden="true" className="mr-1.5">🍱</span>
                    POTLUCK DINNER
                  </h3>
                  <p className="font-hand font-bold text-[21px] leading-[1.1] text-[#721B2E] mt-1.5">
                    &ldquo;Good food, great company!&rdquo;
                  </p>
                  <p className="font-body font-semibold text-xs leading-[1.45] text-[#4A0E1E]/85 mt-2.5">
                    Food arrangements will be discussed per project.
                  </p>
                </div>
              </article>

              {/* Card 3: FUN GAMES */}
              <article
                onClick={handleCardSparkle}
                className="group relative flex flex-row md:flex-col items-center md:text-center gap-4 bg-[#FFFDF8] border-2 border-[#4A0E1E] rounded-[20px] p-5 retro-card-shadow-gold md:-rotate-[0.8deg] hover:rotate-0 hover:-translate-y-1.5 transition-all duration-200 cursor-pointer"
              >
                <div
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-10 h-3.5 bg-[#D6A954]/90 border border-[#4A0E1E]/40 rotate-[2deg] rounded-[2px] pointer-events-none"
                  aria-hidden="true"
                />
                <div className="w-[104px] h-[104px] sm:w-[132px] sm:h-[132px] md:w-[152px] md:h-[152px] rounded-[18px] bg-[#D6A954]/22 border border-[#4A0E1E]/15 flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
                  <ArtImage
                    src={CONTROLLER_IMG}
                    alt="Retro illustration of a vintage gaming controller"
                    imgClass="scale-[1.14]"
                    fallbackIcon={<Gamepad2 className="w-12 h-12 text-[#721B2E]" />}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col md:items-center">
                  <h3 className="font-display text-[20px] sm:text-[21px] leading-[1.08] text-[#4A0E1E]">
                    <span aria-hidden="true" className="mr-1.5">🎮</span>
                    FUN GAMES
                  </h3>
                  <p className="font-hand font-bold text-[22px] leading-[1.15] text-[#721B2E] mt-2">
                    &ldquo;Get ready for laughter and surprises!&rdquo;
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* ================= DRESS CODE — SPECIAL HIGHLIGHT ================= */}
          <div id="dress-code" className="scroll-mt-[52px]">
            <div className="h-3 w-full fashion-stripe-bar" aria-hidden="true" />
            <section
              onClick={handleCardSparkle}
              className="vintage-blush-paper px-5 sm:px-10 py-9 sm:py-12 cursor-pointer"
              aria-labelledby="dress-code-heading"
            >
              <div className="flex flex-col md:flex-row items-center gap-7 md:gap-10">
                {/* Editorial Left Copy */}
                <div className="text-center md:text-left md:w-[300px] shrink-0">
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <RetroStar color="#D6A954" className="w-4 h-4 shrink-0" />
                    <p className="font-body font-extrabold text-[11px] tracking-[0.26em] text-[#721B2E] uppercase">
                      DRESS CODE
                    </p>
                    <RetroStar color="#D6A954" className="w-4 h-4 shrink-0" />
                  </div>

                  <h2
                    id="dress-code-heading"
                    className="font-display uppercase text-[38px] sm:text-[46px] leading-[0.94] text-[#4A0E1E] mt-2.5 paper-title-shadow"
                  >
                    MAROON
                    <span className="block text-[#721B2E]">RETRO</span>
                  </h2>

                  <p className="font-hand font-bold text-[26px] sm:text-[28px] leading-[1.12] text-[#4A0E1E] mt-3">
                    &ldquo;Bring your retro vibes!&rdquo;
                  </p>

                  {/* Visual Color Palette Inspiration Swatches */}
                  <div
                    className="flex items-center justify-center md:justify-start gap-2.5 mt-5"
                    aria-label="Maroon retro palette swatches"
                  >
                    <span
                      title="Deep Maroon"
                      className="w-7 h-7 rounded-full bg-[#4A0E1E] border-2 border-[#FBF1E0] shadow-sm"
                    />
                    <span
                      title="Burgundy"
                      className="w-7 h-7 rounded-full bg-[#721B2E] border-2 border-[#FBF1E0] shadow-sm"
                    />
                    <span
                      title="Warm Cream"
                      className="w-7 h-7 rounded-full bg-[#FBF1E0] border-2 border-[#4A0E1E]/35 shadow-sm"
                    />
                    <span
                      title="Muted Gold"
                      className="w-7 h-7 rounded-full bg-[#D6A954] border-2 border-[#4A0E1E]/30 shadow-sm"
                    />
                    <span
                      title="Dusty Pink"
                      className="w-7 h-7 rounded-full bg-[#E5A9B0] border-2 border-[#4A0E1E]/30 shadow-sm"
                    />
                    <span
                      title="Subtle Pastel Blue"
                      className="w-7 h-7 rounded-full bg-[#A8CBD8] border-2 border-[#4A0E1E]/30 shadow-sm"
                    />
                  </div>
                </div>

                {/* Editorial Fashion Illustration Plate */}
                <div className="flex-1 w-full bg-[#FFFDF8] border-2 border-[#4A0E1E] rounded-[22px] p-4 sm:p-5 retro-card-shadow-maroon">
                  <div className="w-full aspect-[3/2] flex items-center justify-center overflow-hidden">
                    <ArtImage
                      src={FASHION_IMG}
                      alt="1970s retro fashion illustration featuring maroon and burgundy outfits, vintage patterned shirt, flared trousers, tie-neck blouse, dusty pink midi skirt, silk scarf, gold aviator sunglasses, hoop earrings, and pastel blue handbag"
                      imgClass="scale-[1.03]"
                      fallbackIcon={<Shirt className="w-16 h-16 text-[#721B2E]" />}
                    />
                  </div>
                </div>
              </div>
            </section>
            <div className="h-3 w-full fashion-stripe-bar" aria-hidden="true" />
          </div>

          {/* ================= EVENT INFORMATION ================= */}
          <section
            id="details"
            className="vintage-cream-paper px-5 sm:px-10 py-9 sm:py-12 scroll-mt-[52px]"
            aria-labelledby="details-heading"
          >
            <div className="text-center mb-7">
              <p className="font-body font-extrabold text-[11px] tracking-[0.26em] text-[#721B2E] uppercase">
                SAVE THE DATE
              </p>
              <h2
                id="details-heading"
                className="font-display uppercase text-[28px] sm:text-[36px] leading-[1.02] text-[#4A0E1E] mt-1.5"
              >
                EVENT INFORMATION
              </h2>
            </div>

            {/* Deep Maroon Vintage Ticket Stub */}
            <div className="ticket-notch-side bg-[#4A0E1E] text-[#FBF1E0] rounded-[22px] border-2 border-[#D6A954] retro-card-shadow-pink px-6 py-7 sm:px-8 sm:py-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 text-center items-center">
                {/* Date */}
                <div className="flex flex-col items-center gap-2.5">
                  <CalendarDoodle className="w-12 h-12" />
                  <p className="font-body font-extrabold text-[15px] sm:text-[16px] tracking-[0.04em] text-[#FBF1E0] tabular-nums">
                    FRIDAY, 8 JANUARY 2027
                  </p>
                </div>

                {/* Time */}
                <div className="flex flex-col items-center gap-2.5 border-y md:border-y-0 md:border-x border-dashed border-[#D6A954]/50 py-5 md:py-2">
                  <ClockDoodle className="w-12 h-12" />
                  <p className="font-body font-extrabold text-[15px] sm:text-[16px] tracking-[0.05em] text-[#D6A954] tabular-nums">
                    START AT 6 PM
                  </p>
                </div>

                {/* Location */}
                <div className="flex flex-col items-center gap-2.5">
                  <PinDoodle className="w-12 h-12" />
                  <p className="font-body font-extrabold text-[15px] sm:text-[16px] tracking-[0.05em] text-[#A8CBD8]">
                    RELAX ROOM
                  </p>
                </div>
              </div>
            </div>

            {/* Handy Sharing & Calendar Actions */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-5 py-2.5 rounded-full bg-[#4A0E1E] text-[#FBF1E0] font-body font-bold text-xs sm:text-sm flex items-center gap-2 border-2 border-[#4A0E1E] hover:bg-[#721B2E] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A954]"
              >
                <MessageCircle className="w-4 h-4 text-[#D6A954] shrink-0" />
                <span>Share on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[46px] px-5 py-2.5 rounded-full bg-[#FFF9EF] text-[#4A0E1E] font-body font-bold text-xs sm:text-sm flex items-center gap-2 border-2 border-[#4A0E1E] hover:bg-[#E5A9B0]/35 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A0E1E]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" />
                    <span>Copy Invite</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCalendar}
                className="min-h-[46px] px-5 py-2.5 rounded-full bg-[#FFF9EF] text-[#4A0E1E] font-body font-bold text-xs sm:text-sm flex items-center gap-2 border-2 border-[#4A0E1E] hover:bg-[#A8CBD8]/35 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A0E1E]"
              >
                <CalendarPlus className="w-4 h-4 shrink-0" />
                <span>Add to Calendar</span>
              </button>
            </div>
          </section>

          {/* ================= WAVY DIVIDER ================= */}
          <WavySectionDivider fill="#F6E2DD" bg="#FBF1E0" />

          {/* ================= CLOSING SECTION ================= */}
          <footer
            id="closing"
            className="relative vintage-blush-paper px-5 sm:px-10 py-10 sm:py-14 text-center overflow-hidden"
          >
            <DiscoFirework
              className="absolute top-4 left-3 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 animate-twinkle pointer-events-none"
              primary="#D6A954"
              secondary="#721B2E"
            />
            <DiscoFirework
              className="absolute top-4 right-3 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 animate-twinkle pointer-events-none"
              primary="#A8CBD8"
              secondary="#4A0E1E"
            />

            <h2 className="font-display uppercase text-[30px] sm:text-[44px] leading-[0.98] text-[#4A0E1E] gold-shadow text-balance max-w-[540px] mx-auto">
              LET&apos;S CELEBRATE TOGETHER!
            </h2>

            <p className="font-body font-semibold text-sm sm:text-base leading-relaxed text-[#721B2E] max-w-[460px] mx-auto mt-4">
              &ldquo;Good vibes, great food, fun games, and unforgettable memories.&rdquo;
            </p>

            <p className="font-hand font-bold text-[36px] sm:text-[44px] leading-[1.08] text-[#4A0E1E] mt-4">
              SEE YOU THERE! <span aria-hidden="true">🥳</span>
            </p>

            <div className="flex justify-center mt-2">
              <RetroSwirlLine color="#D6A954" className="w-32 h-3" />
            </div>

            <p className="font-body font-extrabold text-[11px] sm:text-xs tracking-[0.16em] text-[#721B2E] uppercase mt-5">
              {EVENT_TITLE_FULL}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={fireFinaleConfetti}
                className="min-h-[48px] px-6 py-3 rounded-full bg-[#D6A954] text-[#4A0E1E] font-body font-extrabold text-xs sm:text-sm tracking-[0.06em] flex items-center gap-2 border-2 border-[#4A0E1E] shadow-[3px_3px_0px_#4A0E1E] hover:-translate-y-0.5 active:translate-y-0 transition-transform cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A0E1E]"
              >
                <PartyPopper className="w-4 h-4 shrink-0" />
                <span>Pop Confetti</span>
              </button>

              <button
                type="button"
                onClick={handleBackToTop}
                className="min-h-[48px] px-6 py-3 rounded-full bg-[#4A0E1E] text-[#FBF1E0] font-body font-extrabold text-xs sm:text-sm tracking-[0.08em] flex items-center gap-2 border-2 border-[#4A0E1E] shadow-[3px_3px_0px_#D6A954] hover:-translate-y-0.5 active:translate-y-0 transition-transform cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A954]"
              >
                <ArrowUp className="w-4 h-4 shrink-0" />
                <span>BACK TO TOP</span>
              </button>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};
