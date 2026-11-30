import {useEffect, useRef} from 'react';

export default function App() {
  const frameRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    const focusGame = () => {
      const frame = frameRef.current;
      if (!frame) return;
      try {
        frame.focus();
        frame.contentWindow?.focus();
      } catch {
        // Ignore cross-origin focus errors if any
      }
    };

    window.addEventListener('pointerdown', focusGame);
    return () => window.removeEventListener('pointerdown', focusGame);
  }, []);

  return (
    <main className="fixed inset-0 w-full h-full overflow-hidden bg-[#9fd3f0]">
      <iframe
        ref={frameRef}
        src="/assets/aistudio/cargo_life_instcolor_fixed_4c62bea4.html"
        title="CARGO LIFE"
        className="w-full h-full border-0 block"
        allow="fullscreen"
        tabIndex={0}
        onLoad={() => {
          try {
            frameRef.current?.focus();
            frameRef.current?.contentWindow?.focus();
          } catch {
            // Ignore focus errors
          }
        }}
      />
    </main>
  );
}
