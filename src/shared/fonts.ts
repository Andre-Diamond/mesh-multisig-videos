import {loadFont} from '@remotion/google-fonts/Outfit';

const {fontFamily} = loadFont('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});

/** Closest Remotion-ready stand-in for Geist Sans used in the product UI. */
export const meshFontFamily = fontFamily;
