import { style } from '@vanilla-extract/css';
import { vars } from './lib/index.js';
import './missing.js';

export const root = style({ padding: vars.space });
