import type { ImageMetadata } from 'astro';

import studioSeated from '../assets/images/portraits-people/studio-portrait-seated.jpg';
import windowLight from '../assets/images/portraits-people/window-light-portrait.jpg';
import character from '../assets/images/portraits-people/character-portrait-2024.jpg';
import isaac from '../assets/images/portraits-people/isaac-boots.jpg';
import session from '../assets/images/portraits-people/portrait-session.jpg';
import kiss from '../assets/images/weddings-engagements/candlelit-kiss.jpg';
import steps from '../assets/images/weddings-engagements/wedding-party-steps.jpg';
import surfboard from '../assets/images/lifestyle-events/beach-celebration-surfboard.jpg';
import mural from '../assets/images/lifestyle-events/mural-portrait.jpg';
import pavilion from '../assets/images/homes-gardens/jewish-center-east-hampton.jpg';
import marc from '../assets/images/brands-business/marc-jacobs-for-vogue.jpg';
import fragrance from '../assets/images/brands-business/fragrance-still-life.jpg';
import wyclef from '../assets/images/music-theater/wyclef-jean.jpg';
import guitarist from '../assets/images/music-theater/acoustic-guitarist.jpg';
import pinhole from '../assets/images/art-books/pinhole-seascape-figures.jpg';
import theseHamptons from '../assets/images/art-books/these-hamptons-book-cover.jpg';
import villageBeaches from '../assets/images/art-books/village-beaches-book-cover.jpg';
import vb01 from '../assets/images/art-books/village-beaches-2020-01.jpg';
import vb02 from '../assets/images/art-books/village-beaches-2020-02.jpg';
import vb03 from '../assets/images/art-books/village-beaches-2020-03.jpg';
import vb04 from '../assets/images/art-books/village-beaches-2020-04.jpg';
import vb05 from '../assets/images/art-books/village-beaches-2020-05.jpg';
import vb06 from '../assets/images/art-books/village-beaches-2020-06.jpg';
import vb07 from '../assets/images/art-books/village-beaches-2020-07.jpg';
import vb08 from '../assets/images/art-books/village-beaches-2020-08.jpg';
import vb09 from '../assets/images/art-books/village-beaches-2020-09.jpg';
import vb10 from '../assets/images/art-books/village-beaches-2020-10.jpg';

export const categories = ['Portraits', 'Events', 'Commercial', 'Landscape', 'Author'] as const;
export type Category = (typeof categories)[number];

export interface Work {
  src: ImageMetadata;
  alt: string;
  caption: string;
  category: Category;
}

const VB = 'Village Beaches — 2020';

/** Every photograph in the portfolio, in display order. Captions follow lehans.com. */
export const works: Work[] = [
  { src: studioSeated, category: 'Portraits', caption: 'Studio portrait — 2024', alt: 'A woman with long wavy brown hair, in a cream sweater and jeans, sits on a wooden chair with her arms folded on its back, looking calmly at the camera against a warm grey studio backdrop.' },
  { src: vb02, category: 'Landscape', caption: VB, alt: 'Hazy blue pinhole seascape with two figures in red, softly blurred, standing at the edge of the surf.' },
  { src: kiss, category: 'Events', caption: 'Wedding — 2024', alt: 'A couple in evening wear kiss in front of a softly blurred field of glowing candles.' },
  { src: theseHamptons, category: 'Author', caption: 'These Hamptons — 2013', alt: 'Cover of the book These Hamptons by Phillip Andrew Lehans, a grid of colourful Hamptons photographs around the title.' },
  { src: isaac, category: 'Portraits', caption: 'Isaac Boots', alt: 'Fitness trainer Isaac Boots, smiling in a pink tank top and patterned shorts, holds a black curly-haired dog under a striped awning.' },
  { src: vb08, category: 'Landscape', caption: VB, alt: 'Pale blue and violet pinhole seascape, sea and sky blending at a barely visible horizon.' },
  { src: wyclef, category: 'Events', caption: 'Wyclef Jean', alt: 'Wyclef Jean, wearing a light hooded sweatshirt, smiles while singing into a microphone and playing an electric guitar, lit by low golden evening sun.' },
  { src: vb03, category: 'Landscape', caption: VB, alt: 'Long-exposure pinhole photograph of a stone jetty stretching into a smooth, misty blue-green sea.' },
  { src: character, category: 'Portraits', caption: 'Character portrait — 2024', alt: 'A man with a full dark beard, in a pale green shirt and bright green trousers, sits with hands clasped in front of a weathered wooden barn wall.' },
  { src: marc, category: 'Commercial', caption: 'Marc Jacobs for Vogue', alt: "A smiling woman with long braids, dressed in pink, sits sideways in the open driver's door of a pink vintage car, one hand resting on her head." },
  { src: steps, category: 'Events', caption: 'Celebration — 2024', alt: 'A bride holding a bouquet of yellow flowers walks down wide stone steps from a columned building, followed by the groom and the wedding party.' },
  { src: villageBeaches, category: 'Author', caption: 'Village Beaches — 2023', alt: 'Cover of the book Village Beaches, Pinhole Photography of East Hampton, New York, by Phillip Andrew Lehans, showing a pale blue seascape.' },
  { src: session, category: 'Portraits', caption: 'Portrait session', alt: 'A young man in a light blue shirt sits cross-legged against a white wall, chin resting on his clasped hands, looking straight at the camera.' },
  { src: surfboard, category: 'Events', caption: 'Hamptons Resort Photography', alt: 'Six women in matching yellow sequinned dresses and sunglasses laugh as they lift a yellow surfboard above their heads on a sandy beach.' },
  { src: fragrance, category: 'Commercial', caption: 'Fragrance still life', alt: 'Still life of two fragrance bottles, one blue and one black, beside a zebra-print box on a sunlit wooden deck striped with shadows.' },
  { src: vb04, category: 'Landscape', caption: VB, alt: 'Pinhole photograph of dark boulders on pale sand, the sea behind them dissolved into soft white mist.' },
  { src: windowLight, category: 'Portraits', caption: 'Portrait. Studio, 2024.', alt: 'Black and white portrait of a woman seated cross-legged beside a tall window, lit only by soft daylight.' },
  { src: pinhole, category: 'Landscape', caption: 'Fine art. Limited edition.', alt: "Soft-focus pinhole seascape at dusk, the sea and sky in pale blues and pinks, with two small red-clad figures blurred at the water's edge." },
  { src: guitarist, category: 'Events', caption: 'Acoustic performance', alt: 'A moustached musician in a pink checked shirt, braces and cream trousers plays an acoustic guitar on a lawn edged with trees at dusk.' },
  { src: pavilion, category: 'Commercial', caption: 'Jewish Center, East Hampton, NY', alt: 'A modern timber-framed pavilion with a slatted roof among mature trees and planting beds, with guests gathering beneath it on a summer evening.' },
  { src: vb05, category: 'Landscape', caption: VB, alt: 'Black and white long exposure of rocks along the shore, with waves smoothed into fog around them.' },
  { src: mural, category: 'Portraits', caption: 'Lifestyle portrait', alt: 'A woman with a long ponytail in a black and orange sports top looks back over her shoulder in front of a vivid blue, orange and green painted mural.' },
  { src: vb01, category: 'Landscape', caption: VB, alt: 'Pinhole photograph of a sunset over the dunes, streaks of orange cloud against a deep blue sky above a curving shoreline.' },
  { src: vb06, category: 'Landscape', caption: VB, alt: 'Black and white pinhole photograph of an empty beach and a flat, silvery sea under an overcast sky.' },
  { src: vb09, category: 'Landscape', caption: VB, alt: 'A sandy path between dune grasses leads down to the sea under a soft pink and blue sky.' },
  { src: vb07, category: 'Landscape', caption: VB, alt: 'Black and white long exposure of a rock jetty running out into a misty, smoothed sea.' },
  { src: vb10, category: 'Landscape', caption: VB, alt: 'Black and white long exposure of weathered wooden posts standing in calm, misty water off a beach.' },
];

/** Look up a work by its image, so pages can reuse the shared alt text and caption. */
export const workFor = (src: ImageMetadata) => works.find((w) => w.src === src)!;
