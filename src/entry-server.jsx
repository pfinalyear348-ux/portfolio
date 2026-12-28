// Used only by "npm run build": turns the home page into plain HTML so visitors see it at once.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export const render = () => renderToString(<StaticRouter location="/"><App /></StaticRouter>);
