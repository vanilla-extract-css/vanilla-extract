import { style } from '@vanilla-extract/css';

const color: string = 'red';

export const box = style({ color, backgroundImage: 'url(/image.png)' });
