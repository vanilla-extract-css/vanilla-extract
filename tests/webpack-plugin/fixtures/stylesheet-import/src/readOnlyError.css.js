import { style } from '@vanilla-extract/css';
import { vars } from './lib/index.js';

export const root = style({ padding: vars.space });

throw Object.freeze(new Error('Read-only failure'));
