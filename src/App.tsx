import './App.css';
import Report from './components/report';
import Settings from './components/settings';
import ThemeToggle from './components/themeToggle';
import Timer from './components/timer';
import { PomodoroProvider } from './pomodoro';

const IntFoc = () => {
  return (
    <>
      <Settings />
      <ThemeToggle />
      <Timer />
      <Report />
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
