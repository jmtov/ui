import { render } from 'solid-js/web';
import { OverlayProvider, Toast, TooltipHost } from '../src';
import '../src/styles/tokens.css';
import '../src/styles/themes/dark.css';
import './themes/colaboradocs.css';
import './playground.css';
import App from './App';

const root = document.getElementById('root');
if (root) {
  render(
    () => (
      <OverlayProvider>
        <App />
        <TooltipHost />
        <Toast />
      </OverlayProvider>
    ),
    root,
  );
}
