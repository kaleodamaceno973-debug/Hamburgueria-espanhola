import {createRoot} from 'react-dom/client';
import { ScrollProgress } from './components/ScrollProgress';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<><ScrollProgress /><App /></>);
