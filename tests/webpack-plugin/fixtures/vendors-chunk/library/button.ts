// Simulates a precompiled library, where the file scope is relative to the library's root and
// refers to a source file that doesn't exist
import { style } from '@vanilla-extract/css';
import { endFileScope, setFileScope } from '@vanilla-extract/css/fileScope';

setFileScope('src/button.css.ts', 'library');
export const button = style({ padding: 1 });
endFileScope();
