import { motion } from 'motion/react';

export const SvgTimer = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    className="size-4"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
  >
    <path d="M360-816v-72h240v72H360Zm84 432h72v-240h-72v240Zm-94.92 261.49q-60.92-26.5-106.49-72.08-45.58-45.57-72.08-106.49Q144-362 144-432q0-70 26.51-130.92 26.5-60.92 72.08-106.49 45.57-45.58 106.49-72.08Q410-768 479.56-768q58.28 0 111.86 19.5T691-694l52-51 50 50-51 52q35 45 54.5 98.81T816-431.86q0 69.86-26.51 130.78-26.5 60.92-72.08 106.49-45.57 45.58-106.49 72.08Q550-96 480-96q-70 0-130.92-26.51ZM667-245q77-77 77-187t-77-187q-77-77-187-77t-187 77q-77 77-77 187t77 187q77 77 187 77t187-77ZM480-432Z" />
  </svg>
);

export const SvgNotification = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    className="size-4"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
  >
    <path d="M518-492ZM479.79-96Q450-96 429-117.15T408-168h144q0 30-21.21 51t-51 21ZM192-216v-72h48v-240q0-87 53.5-153T432-763v-53q0-20 14-34t34-14q20 0 34 14t14 34v53q32 6 60.5 20.5T640-708l-52 51q-22-19-49.59-29-27.59-10-58.37-10Q410-696 361-647t-49 119v240h456v72H192Zm483-222-51-51q11-11 16-24t5-27q0-14-5-26.5T624-590l51-51q20 20 31 46t11 55q0 29-11 55.5T675-438Zm51 51q31-30 47-69.55 16-39.54 16-82.95 0-43.41-16-82.95Q757-662 726-693l51-51q41 41 62.5 93.5t21.5 110q0 57.5-21.5 110.5T777-336l-51-51Z" />
  </svg>
);

export const SvgLocalStorage = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    className="size-4"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
  >
    <path d="m437-402 221-221-55-54-166 166-81-81-55 54 136 136ZM48-144v-72h864v72H48Zm120-120q-29.7 0-50.85-21.15Q96-306.3 96-336v-408q0-29.7 21.15-50.85Q138.3-816 168-816h624q29.7 0 50.85 21.15Q864-773.7 864-744v408q0 29.7-21.15 50.85Q821.7-264 792-264H168Zm0-72h624v-408H168v408Zm0 0v-408 408Z" />
  </svg>
);

export const SvgUndo = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    className="size-5"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
  >
    <path d="M288-192v-72h288q50 0 85-35t35-85q0-50-35-85t-85-35H330l93 93-51 51-180-180 180-180 51 51-93 93h246q80 0 136 56t56 136q0 80-56 136t-136 56H288Z" />
  </svg>
);

export const MotionSvgGear = () => (
  <motion.svg
    key="gear"
    aria-hidden="true"
    focusable="false"
    className="size-5 p-px"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.15, ease: 'easeOut' }}
  >
    <path d="m403-96-22-114q-23-9-44.5-21T296-259l-110 37-77-133 87-76q-2-12-3-24t-1-25q0-13 1-25t3-24l-87-76 77-133 110 37q19-16 40.5-28t44.5-21l22-114h154l22 114q23 9 44.5 21t40.5 28l110-37 77 133-87 76q2 12 3 24t1 25q0 13-1 25t-3 24l87 76-77 133-110-37q-19 16-40.5 28T579-210L557-96H403Zm77-240q60 0 102-42t42-102q0-60-42-102t-102-42q-60 0-102 42t-42 102q0 60 42 102t102 42Z" />
  </motion.svg>
);

export const MotionSvgClose = () => (
  <motion.svg
    key="close"
    aria-hidden="true"
    focusable="false"
    className="size-5 p-px"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.15, ease: 'easeOut' }}
  >
    <path d="m291-240-51-51 189-189-189-189 51-51 189 189 189-189 51 51-189 189 189 189-51 51-189-189-189 189Z" />
  </motion.svg>
);
