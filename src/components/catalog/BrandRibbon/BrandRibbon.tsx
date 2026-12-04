import { BRAND_LOGOS } from '../../../config/brandLogos';
import styles from './BrandRibbon.module.css';

/** Each half of the track repeats the logos so it is always wider than the screen. */
const REPEATS_PER_HALF = 3;
const HALF_LOGOS = Array.from({ length: REPEATS_PER_HALF }, () => BRAND_LOGOS).flat();

/**
 * Ribbon with the brand logos scrolling from right to left in a seamless loop.
 * The track holds two identical halves and moves by exactly one half, so the loop has no visible jump.
 */
export function BrandRibbon() {
  return (
    <section className={styles.area} aria-label="Marcas que revendemos">
      <ul className="visually-hidden">
        {BRAND_LOGOS.map((brand) => (
          <li key={brand.name}>{brand.name}</li>
        ))}
      </ul>

      <div className={styles.ribbon} aria-hidden="true">
        <div className={styles.track}>
          {[0, 1].map((half) => (
            <div key={half} className={styles.half}>
              {HALF_LOGOS.map((brand, index) => (
                <img
                  key={`${brand.name}-${index}`}
                  src={brand.src}
                  alt=""
                  className={styles.logo}
                  style={{ height: brand.height }}
                  draggable={false}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
