import { useCallback, useEffect, useRef, useState } from 'react';
import { InvitationCover } from './components/InvitationCover';
import { InvitationDetails } from './components/InvitationDetails';
import { fireOpeningConfetti } from './utils/exportInvite';
import { retroMusic } from './utils/retroMusic';

type ScreenState = 'cover' | 'opening' | 'details';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('cover');
  const [musicOn, setMusicOn] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setNotice(null);
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
      retroMusic.dispose();
    };
  }, []);

  const handleToggleMusic = useCallback(() => {
    setMusicOn((prev) => {
      const next = !prev;
      if (next) {
        retroMusic.start();
        showNotice('Retro party music on');
      } else {
        retroMusic.stop();
        showNotice('Music muted');
      }
      return next;
    });
  }, [showNotice]);

  const handleOpenInvitation = useCallback(() => {
    if (screen !== 'cover') return;
    fireOpeningConfetti();
    setScreen('opening');

    transitionTimerRef.current = window.setTimeout(() => {
      setScreen('details');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 580);
  }, [screen]);

  const handleBackToCover = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setScreen('cover');
  }, []);

  return (
    <div className="min-h-[100dvh] w-full bg-[#2C0611] text-[#FBF1E0]">
      {screen !== 'cover' && (
        <InvitationDetails
          musicOn={musicOn}
          onToggleMusic={handleToggleMusic}
          onBackToCover={handleBackToCover}
          onNotify={showNotice}
        />
      )}

      {screen !== 'details' && (
        <InvitationCover
          isExiting={screen === 'opening'}
          musicOn={musicOn}
          onToggleMusic={handleToggleMusic}
          onOpenInvitation={handleOpenInvitation}
        />
      )}

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#FBF1E0] text-[#4A0E1E] text-xs font-extrabold border-2 border-[#D6A954] shadow-xl whitespace-nowrap"
        >
          {notice}
        </div>
      )}
    </div>
  );
}
