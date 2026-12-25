// Every design on the site. After any change here, run: node build.mjs
// image: 4:5 photo. thumb: smaller copy (optional). drawing: matching CAD picture (optional). model: 3D sample (leave out to show only the photo).
window.TORRA = {
  siteUrl: 'https://akshaydobariya.github.io/jewellery-website-concept',              // the web address once it is online, e.g. 'https://example.netlify.app'. Needed for link previews.
  isConcept: true,          // shows the "design concept" label. Remove only with Torra's approval.
  madeBy: '',               // your name, shown in the concept label
  madeByContact: '',        // your WhatsApp number or email, shown in the concept label

  whatsapp: '',             // Torra's WhatsApp number once they confirm it, e.g. '919876543210'
  phones: ['+91 261 2960030', '+91 261 2553493'],
  email: 'info@torrajewels.com',
  address: ['Plot No. J/20, Gujarat Hira Bourse', 'Gem and Jewellery Park, Ichchhapore', 'Surat 394510, Gujarat'],
  mapQuery: 'Gujarat Hira Bourse, Gem and Jewellery Park, Ichchhapore, Surat 394510',

  categories: ['Earrings', 'Ladies rings', 'Gents rings', 'Pendant sets', 'Bangles', 'Bracelets', 'Necklaces', 'Mangalsutras', 'Solitaires'],
  karats: ['9kt', '14kt', '18kt'],
  colours: { yellow: 'Yellow gold', rose: 'Rose gold', white: 'White gold' },

  products: [
    { id: 'S-101', name: 'Three-loop drop earrings', category: 'Earrings', image: 'images/drop.webp', thumb: 'images/drop-600.webp', drawing: 'images/drop-cad.webp', model: 'drop', colour: 'rose', stone: 'diamond', text: 'Two round halos above three hanging loops of small diamonds. Sold as a pair.' },
    { id: 'S-102', name: 'Pearl jhumka', category: 'Earrings', image: 'images/jhumka.webp', thumb: 'images/jhumka-600.webp', drawing: 'images/jhumka-cad.webp', model: 'jhumka', colour: 'yellow', stone: 'ruby', text: 'A beaded gold dome with pearl drops, hung from a ruby stud. Sold as a pair.' },
    { id: 'S-201', name: 'Sapphire halo ring', category: 'Ladies rings', image: 'images/halo.webp', thumb: 'images/halo-600.webp', drawing: 'images/halo-cad.webp', model: 'halo', colour: 'white', stone: 'sapphire', text: 'A round sapphire circled by diamonds, with more diamonds along the shoulders.' },
    { id: 'S-202', name: 'Full eternity band', category: 'Ladies rings', image: 'images/eternity.webp', thumb: 'images/eternity-600.webp', drawing: 'images/eternity-cad.webp', model: 'eternity', colour: 'yellow', stone: 'diamond', text: 'Round diamonds all the way around, held by shared beads so the stones sit close.' },
    { id: 'S-301', name: 'Seven-stone channel band', category: 'Gents rings', image: 'images/gents.webp', thumb: 'images/gents-600.webp', drawing: 'images/gents-cad.webp', model: 'gents', colour: 'yellow', stone: 'diamond', text: 'A wide, flat band with seven diamonds between two raised rails.' },
    { id: 'S-302', name: 'Signet with diamond', category: 'Gents rings', image: 'images/signet.webp', thumb: 'images/signet-600.webp', drawing: 'images/signet-cad.webp', model: 'signet', colour: 'white', stone: 'diamond', text: 'A broad signet shape with one round diamond and a fine border of stones.' },
    { id: 'S-401', name: 'Ruby halo set', category: 'Pendant sets', image: 'images/set.webp', thumb: 'images/set-600.webp', drawing: 'images/set-cad.webp', model: 'set', colour: 'rose', stone: 'ruby', text: 'A ruby pendant and matching studs, each circled by diamonds.' },
    { id: 'S-402', name: 'Emerald halo pendant', category: 'Pendant sets', image: 'images/pendant.webp', thumb: 'images/pendant-600.webp', drawing: 'images/pendant-cad.webp', model: 'pendant', colour: 'yellow', stone: 'emerald', text: 'One round emerald in a diamond halo, on a beaded chain. Studs can be made to match.' },
    { id: 'S-501', name: 'Bangle set of five', category: 'Bangles', image: 'images/bangles.webp', thumb: 'images/bangles-600.webp', drawing: 'images/bangles-cad.webp', model: 'bangles', colour: 'yellow', stone: 'diamond', text: 'Two rope twists, two plain bands and a diamond centre bangle, made to stack.' },
    { id: 'S-502', name: 'Single-line diamond bangle', category: 'Bangles', image: 'images/cuff.webp', thumb: 'images/cuff-600.webp', drawing: 'images/cuff-cad.webp', model: 'cuff', colour: 'rose', stone: 'diamond', text: 'One row of round diamonds between beaded edges.' },
    { id: 'S-601', name: 'Tennis bracelet', category: 'Bracelets', image: 'images/tennis.webp', thumb: 'images/tennis-600.webp', drawing: 'images/tennis-cad.webp', model: 'tennis', colour: 'white', stone: 'diamond', text: 'An unbroken line of matched round diamonds.' },
    { id: 'S-701', name: 'Emerald and pearl choker', category: 'Necklaces', image: 'images/choker.webp', thumb: 'images/choker-600.webp', drawing: 'images/choker-cad.webp', model: 'choker', colour: 'yellow', stone: 'emerald', text: 'Emeralds and diamonds in turn, finished with pearl drops.' },
    { id: 'S-702', name: 'Graduated diamond necklace', category: 'Necklaces', image: 'images/line.webp', thumb: 'images/line-600.webp', drawing: 'images/line-cad.webp', model: 'line', colour: 'white', stone: 'diamond', text: 'Diamonds that grow towards the centre and end in a halo drop.' },
    { id: 'S-801', name: 'Round diamond mangalsutra', category: 'Mangalsutras', image: 'images/mangalsutra.webp', thumb: 'images/mangalsutra-600.webp', drawing: 'images/mangalsutra-cad.webp', model: 'mangalsutra', colour: 'yellow', stone: 'diamond', text: 'Two strands of black beads with a round diamond pendant.' },
    { id: 'S-901', name: 'Six-prong solitaire', category: 'Solitaires', image: 'images/solitaire.webp', thumb: 'images/solitaire-600.webp', drawing: 'images/solitaire-cad.webp', model: 'solitaire', colour: 'yellow', stone: 'diamond', text: 'A round diamond in six prongs, with small diamonds on the shoulders.' },
    { id: 'S-902', name: 'Emerald-cut solitaire', category: 'Solitaires', image: 'images/step.webp', thumb: 'images/step-600.webp', drawing: 'images/step-cad.webp', model: 'step', colour: 'yellow', stone: 'diamond', text: 'A long step-cut diamond in four prongs, with small diamonds on the shoulders.' },
  ],
};
