import { type ReactNode } from 'react';

interface SettingsSectionHeaderProps {
  svgPath: ReactNode;
  label: string;
  isUndoDisabled: boolean;
  handleUndoClick: () => void;
}

const SettingsSectionHeader = (props: SettingsSectionHeaderProps) => {
  return (
    <div className="flex items-center mb-3">
      <svg
        aria-hidden="true"
        focusable="false"
        className="size-4"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 -960 960 960"
      >
        {props.svgPath}
      </svg>
      <h3 className="ml-2 font-mono text-sm uppercase">{props.label}</h3>
      <button
        type="button"
        title="Undo"
        aria-label="Undo"
        className="ml-auto opacity-25 enabled:opacity-100 enabled:hover:opacity-50 transition duration-150 ease-out"
        disabled={props.isUndoDisabled}
        onClick={props.handleUndoClick}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          className="size-5 text-inherit"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 -960 960 960"
        >
          <path d="M288-192v-72h288q50 0 85-35t35-85q0-50-35-85t-85-35H330l93 93-51 51-180-180 180-180 51 51-93 93h246q80 0 136 56t56 136q0 80-56 136t-136 56H288Z" />
        </svg>
      </button>
    </div>
  );
};

export default SettingsSectionHeader;
