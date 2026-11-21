import { render } from 'preact';
import { registerSW } from 'virtual:pwa-register';
import { TallyCounter } from './TallyCounter';
import './style.css';

registerSW({ immediate: true });

render(<TallyCounter />, document.getElementById('app')!);
