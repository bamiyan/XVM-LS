import { h, hydrate } from 'preact';
import { Stage } from './stage.js';

hydrate(h(Stage, {}), document.getElementById('stage'));
hydrate(h(Stage, { part: 'layout' }), document.getElementById('layout'));
