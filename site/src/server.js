import { h } from 'preact';
import { renderToString } from 'preact-render-to-string';
import { Stage } from './stage.js';

export const stage = renderToString(h(Stage, {}));
export const layout = renderToString(h(Stage, { part: 'layout' }));
