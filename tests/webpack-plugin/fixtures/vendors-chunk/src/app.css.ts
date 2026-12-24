import { style } from '@vanilla-extract/css';
import { button } from '../library/button';

export const app = style([button, { color: process.env.TEST_COLOR }]);
