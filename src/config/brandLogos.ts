import avonLogo from '../assets/brands/avon.svg';
import boticarioLogo from '../assets/brands/boticario.svg';
import eudoraLogo from '../assets/brands/eudora.svg';
import jequitiLogo from '../assets/brands/jequiti.svg';
import naturaLogo from '../assets/brands/natura.svg';

export interface BrandLogo {
  name: string;
  src: string;
  /** Rendered height in px, tuned so every logo has a similar visual weight. */
  height: number;
}

export const BRAND_LOGOS: BrandLogo[] = [
  { name: 'Natura', src: naturaLogo, height: 26 },
  { name: 'O Boticário', src: boticarioLogo, height: 22 },
  { name: 'Eudora', src: eudoraLogo, height: 24 },
  { name: 'Jequiti', src: jequitiLogo, height: 34 },
  { name: 'Avon', src: avonLogo, height: 20 },
];
