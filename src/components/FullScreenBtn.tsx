import { useEffect, useState, type RefObject } from 'react';
import { SvgEnterFullScreen, SvgExitFullScreen } from './assets/svgs';

type FullscreenDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type FullscreenElement = HTMLDivElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

interface FullScreenBtnProps {
  fullScreenRef: RefObject<HTMLDivElement | null>;
}

const FullScreenBtn = (props: FullScreenBtnProps) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const syncFullscreenState = () => {
      const doc = document as FullscreenDocument;
      const fullscreenElement =
        doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;

      setIsFullscreen(fullscreenElement === props.fullScreenRef?.current);
    };

    syncFullscreenState();

    document.addEventListener('fullscreenchange', syncFullscreenState);
    document.addEventListener(
      'webkitfullscreenchange',
      syncFullscreenState as EventListener,
    );

    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreenState);
      document.removeEventListener(
        'webkitfullscreenchange',
        syncFullscreenState as EventListener,
      );
    };
  }, []);

  const enterFullscreen = async () => {
    const el = props.fullScreenRef?.current as FullscreenElement | null;
    if (!el) return;

    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      }
    } catch {
      // noop
    }
  };

  const exitFullscreen = async () => {
    const doc = document as FullscreenDocument;

    try {
      if (doc.exitFullscreen) {
        await doc.exitFullscreen();
      } else if (doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
      }
    } catch {
      // noop
    }
  };

  return isFullscreen ? (
    <button
      type="button"
      title="Exit fullscreen"
      aria-label="Exit fullscreen"
      className="absolute top-1 right-1 m-px opacity-50 hover:opacity-100 transition duration-250 ease-out z-20"
      onClick={exitFullscreen}
    >
      <SvgExitFullScreen />
    </button>
  ) : (
    <button
      type="button"
      title="Enter fullscreen"
      aria-label="Enter fullscreen"
      className="absolute top-1 right-1 m-px opacity-50 hover:opacity-100 transition duration-250 ease-out z-20"
      onClick={enterFullscreen}
    >
      <SvgEnterFullScreen />
    </button>
  );
};

export default FullScreenBtn;
