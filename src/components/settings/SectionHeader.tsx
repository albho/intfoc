import { type ReactNode } from 'react';
import { SvgUndo } from './svgs';

interface SectionHeaderProps {
  svg: ReactNode;
  label: string;
  isUndoDisabled: boolean;
  handleUndoClick: () => void;
}

const SectionHeader = (props: SectionHeaderProps) => {
  return (
    <div className="flex items-center mb-3">
      {props.svg}
      <h3 className="ml-2 font-mono text-sm uppercase">{props.label}</h3>
      <button
        type="button"
        title="Undo"
        aria-label="Undo"
        className="ml-auto opacity-25 enabled:opacity-100 enabled:hover:opacity-50 transition duration-250 ease-out"
        disabled={props.isUndoDisabled}
        onClick={props.handleUndoClick}
      >
        <SvgUndo />
      </button>
    </div>
  );
};

export default SectionHeader;
