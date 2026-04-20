import './App.css';
import Timer from './components/Timer';
import { PomodoroProvider } from './pomodoro';

const IntFoc = () => {
  return (
    <>
      <Timer />
    </>
  );
};

export default function App() {
  return (
    <PomodoroProvider>
      <IntFoc />
    </PomodoroProvider>
  );
}
