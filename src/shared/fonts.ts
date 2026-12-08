/// <reference lib="dom.iterable" />
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

export const meshFontFamily = 'Geist Sans';

// Vendored from geist@1.7.2: dist/fonts/geist-sans/Geist-Variable.woff2.
// https://github.com/vercel/geist-font — SIL OFL 1.1, license beside the font.
if (typeof document !== 'undefined') {
  const url = staticFile('fonts/geist/Geist-Variable.woff2');
  const face = new FontFace(meshFontFamily, `url("${url}") format("woff2")`, {weight: '100 900'});
  const handle = delayRender('Load local Geist Sans');
  face.load().then((loaded) => {
    document.fonts.add(loaded);
    continueRender(handle);
  }).catch((error: unknown) => cancelRender(new Error(`Could not load ${url}: ${error}`)));
}
