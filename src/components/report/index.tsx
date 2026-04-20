import { usePomodoroContext } from '../../pomodoro';
import ReportCurrentCycle from './ReportCurrentCycle';
import ReportSummary from './ReportSummary';

const Report = () => {
  const { state } = usePomodoroContext();

  const reportPages = [
    {
      id: 'report-current-cycle',
      label: 'Current cycle',
      component: (
        <ReportCurrentCycle
          currentPhase={state.currentPhase}
          history={state.history}
        />
      ),
    },
    {
      id: 'report-summary',
      label: 'Summary',
      component: (
        <ReportSummary
          currentPhase={state.currentPhase}
          history={state.history}
        />
      ),
    },
  ];

  return (
    <section>
      {reportPages.map(page => (
        <div key={page.id}>
          <div>{page.label}</div>
          <div>{page.component}</div>
        </div>
      ))}
    </section>
  );
};

export default Report;
