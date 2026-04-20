import { PomodoroProvider } from './pomodoro';
import './App.css';

const IntFoc = () => {
  return <></>;
};

export default function App() {
  return (
    <PomodoroProvider>
      <IntFoc />
    </PomodoroProvider>
  );
}
