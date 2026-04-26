import IntFocAscii from './IntFocAscii';

const Footer = () => {
  return (
    <footer className="mt-6">
      <h2 className="text-xl text-pretty">
        A Pomodoro-style{' '}
        <span className="font-mono underline decoration-2">Int</span>
        erval <span className="font-mono underline decoration-2">Foc</span>us
        timer for productivity
      </h2>
      <h3 className="text-lg mt-4">What is the Pomodoro Technique?</h3>
      <p className="text-foreground-1 mt-1">
        The{' '}
        <a
          href="https://www.pomodorotechnique.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Pomodoro Technique
        </a>{' '}
        is a time management system developed in the 1980s by Francesco Cirillo.
      </p>
      <p className="text-foreground-1 mt-1">
        The method entails breaking work into 25&#8209;minute focus sessions,
        each followed by a 5&#8209;minute break. After four sessions, a longer
        break—typically 15 to 30 minutes—is taken.
      </p>
      <h3 className="text-lg mt-4">IntFoc features—a quick overview</h3>

      <p className="text-foreground-1 mt-1">
        Set your own durations for{' '}
        <span className="font-mono font-semibold uppercase text-sm bg-accent-surface-0 text-accent-0 px-1 rounded">
          focus
        </span>{' '}
        ,{' '}
        <span className="font-mono font-semibold uppercase text-sm bg-accent-surface-1 text-accent-1 px-1 rounded">
          short break
        </span>{' '}
        , and{' '}
        <span className="font-mono font-semibold uppercase text-sm bg-accent-surface-2 text-accent-2 px-1 rounded">
          long break
        </span>
        , and choose how many intervals make up a cycle. You can have sessions
        start automatically when one ends, turn notification sounds on or off,
        and your settings and history are saved locally.
      </p>

      <p className="text-foreground-1 mt-1">
        Use the{' '}
        <span className="font-mono font-semibold uppercase text-sm bg-line px-1 rounded">
          spacebar
        </span>{' '}
        to quickly start or pause. See where you are in your current cycle, view
        your elapsed time, switch to fullscreen, or turn off the background
        animation if you prefer a simpler view.
      </p>

      <IntFocAscii />
      <div className="flex items-center justify-between py-4 border-t border-line text-foreground-1">
        <span className="font-mono text-sm">© 2026 IntFoc</span>
        <span className="font-mono text-sm">
          <a
            href="https://github.com/albho/intfoc"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>{' '}
          ·{' '}
          <a
            href="https://github.com/albho/intfoc/issues/new"
            target="_blank"
            rel="noopener noreferrer"
          >
            Report issue
          </a>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
