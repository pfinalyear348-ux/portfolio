// A photo that downloads at the size the screen needs.
// "npm run build" makes the smaller copies (see vite.config.js), so just add the original to public/.
import { WIDTHS } from '../../photo-widths.js';

export default function Photo({ src, sizes, ...props }) {
  const canShrink = import.meta.env.PROD && /\.(jpe?g|png)$/i.test(src || '');
  const srcSet = canShrink
    ? WIDTHS.map((w) => `${src.replace(/\.\w+$/, '')}-${w}.webp ${w}w`).join(', ')
    : undefined;
  // sizes and srcSet come before src so the browser never starts on the large original.
  return <img decoding="async" sizes={srcSet && sizes} srcSet={srcSet} src={src} {...props} />;
}
