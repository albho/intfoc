import { type ReactNode } from 'react';

interface SettingsSectionHeaderProps {
  svgPath: ReactNode;
  label: string;
  isUndoDisabled: boolean;
  handleUndoClick: () => void;
}

const SettingsSectionHeader = (props: SettingsSectionHeaderProps) => {
  return (
    <div className="flex gap-1 items-center mb-3">
      <svg
        aria-hidden="true"
        focusable="false"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        width="16px"
        height="16px"
        viewBox="0 -960 960 960"
      >
        {props.svgPath}
      </svg>
      <h3 className="font-mono text-sm uppercase">{props.label}</h3>
      <button
        type="button"
        title="Undo"
        aria-label="Undo"
        className="ml-auto text-foreground-0 opacity-25 enabled:opacity-100 enabled:hover:text-foreground-1 transition duration-150 ease-out"
        disabled={props.isUndoDisabled}
        onClick={props.handleUndoClick}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          className="text-inherit"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          height="20px"
          viewBox="0 -960 960 960"
          width="20px"
        >
          <path d="M288-192v-72h288q50 0 85-35t35-85q0-50-35-85t-85-35H330l93 93-51 51-180-180 180-180 51 51-93 93h246q80 0 136 56t56 136q0 80-56 136t-136 56H288Z" />
        </svg>
      </button>
    </div>
  );
};

export default SettingsSectionHeader;
