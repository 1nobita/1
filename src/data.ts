/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DesignStyle, PresetRoom } from "./types";

// Import our custom-generated images to let Vite package them safely
import livingBefore from "./assets/images/living_before_1780246186082.png";
import livingScandi from "./assets/images/living_after_scandi_1780246207214.png";
import livingMcm from "./assets/images/living_after_mcm_1780246227237.png";
import livingIndustrial from "./assets/images/living_after_industrial_1780246248555.png";

export { livingBefore, livingScandi, livingMcm, livingIndustrial };

export const DESIGN_STYLES: DesignStyle[] = [
  {
    id: "scandi",
    name: "Scandinavian",
    description: "Focuses on simplicity, functionality, and connection to nature. Characterized by bright, airy spaces, wood textures, cozy textiles (hygge), and clean lines.",
    characteristics: [
      "Light oak or ash wood species",
      "Soft neutral colors with pastels",
      "Organic textures (bouclé, wool, linen)",
      "Zero clutter and highly functional layouts",
      "Potted greenery and air-purifying plants"
    ],
    colorPalette: ["#F5F5F3", "#E3DCD5", "#C8BEB5", "#89908F", "#5C5E5B"],
    suggestedProducts: [
      {
        name: "Sleek Light Oak Coffee Table",
        price: "$249",
        matchScore: 96,
        image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=minimalist+light+oak+coffee+table",
        category: "Furniture",
        description: "Elegant, solid light-oak table featuring tapered solid legs and a soft satin coat finish."
      },
      {
        name: "Ribbed Ceramic Pleated Lamp",
        price: "$79",
        matchScore: 92,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=pleated+ceramic+table+lamp",
        category: "Lighting",
        description: "Tactile pleated fabric shade over an organic, off-white ribbed stoneware base."
      },
      {
        name: "Cozy Bouclé Accent Dining Chair",
        price: "$389",
        matchScore: 98,
        image: "https://images.unsplash.com/photo-1598198414976-ddb788ec80c1?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=cream+boucle+accent+chair",
        category: "Furniture",
        description: "Ergonomic modern lounge chair wrapped in premium ultra-soft cream bouclé wool fabric."
      },
      {
        name: "Textured Cream Wool Area Rug",
        price: "$299",
        matchScore: 91,
        image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=thick+textured+cream+wool+rug",
        category: "Textiles",
        description: "Hand-braided 100% genuine neutral ivory wool fibers for high comfort."
      }
    ]
  },
  {
    id: "mcm",
    name: "Mid-Century Modern",
    description: "Combines organic shapes with clean geometric aesthetics from the 1950s and 60s. Uses rich wood veneers, tapered legs, and vibrant accents.",
    characteristics: [
      "Warm walnut or teak wood finishes",
      "Iconic tapered 'toothpick' legs",
      "Vibrant organic accents (Teal, Mustard, Rust)",
      "Sleek low-profile structural design",
      "Graphic geo-shapes and brass fixtures"
    ],
    colorPalette: ["#4E3629", "#D28E3D", "#B35431", "#1E4F5A", "#E4DCCF"],
    suggestedProducts: [
      {
        name: "Mid-Century Tapered Walnut Coffee Table",
        price: "$319",
        matchScore: 94,
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=mid+century+modern+walnut+coffee+table",
        category: "Furniture",
        description: "Classic rounded surfboard aesthetic crafted with rich American Walnut veneers."
      },
      {
        name: "Polished Brass Sputnik Chandelier",
        price: "$169",
        matchScore: 90,
        image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=brass+sputnik+chandelier",
        category: "Lighting",
        description: "A gorgeous 8-arm brass finish ceiling fixture displaying clean planetary lines."
      },
      {
        name: "Tailored Teal Retro Lounge Chair",
        price: "$349",
        matchScore: 95,
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=teal+mid+century+accent+chair",
        category: "Furniture",
        description: "Distinctive angular solid wood frame upholstered in water-resistant deep teal linen blend."
      },
      {
        name: "Mustard Retro Geometric Rug",
        price: "$199",
        matchScore: 89,
        image: "https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=mid+century+mustard+geometric+rug",
        category: "Textiles",
        description: "Eye-catching mid-century layout with intersecting cream, mustard, and charcoal blocks."
      }
    ]
  },
  {
    id: "industrial",
    name: "Industrial",
    description: "Inspired by factory spaces and warehouses. Emphasizes raw materials like steel, concrete, distressed bricks, wood, and distressed leather.",
    characteristics: [
      "Exposed red clay or painted bricks",
      "Matte black iron framework",
      "Rich cognac or dark brown antique leathers",
      "Reclaimed, heavily grained woods",
      "Exposed Edison bulbs and factory hardware"
    ],
    colorPalette: ["#1F1F1F", "#493427", "#735E50", "#A8988D", "#D4C5B9"],
    suggestedProducts: [
      {
        name: "Reclaimed Wood & Iron Coffee Table",
        price: "$289",
        matchScore: 95,
        image: "https://images.unsplash.com/photo-1551298370-9d3d53740c72?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=reclaimed+wood+metal+industrial+coffee+table",
        category: "Furniture",
        description: "A solid block of distressed Douglas fir resting on thick matte black iron pipe frames."
      },
      {
        name: "3-Bulb Hanging Edison Cage Pendant",
        price: "$129",
        matchScore: 92,
        image: "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=industrial+metal+cage+edison+chandelier",
        category: "Lighting",
        description: "Suspended matte black steel cage pendants guarding warm amber glow filaments."
      },
      {
        name: "Cognac Leather vintage Club Chair",
        price: "$499",
        matchScore: 97,
        image: "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=cognac+leather+industrial+club+chair",
        category: "Furniture",
        description: "Deep structured tub-chair wrapped in distressed cognac top-grain cowhide leather."
      },
      {
        name: "Charcoal Distressed Abstract Area Rug",
        price: "$189",
        matchScore: 88,
        image: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=charcoal+distressed+vintage+rug",
        category: "Textiles",
        description: "Features faded watercolor distress patterns over ultra-low pile slate charcoal weave."
      }
    ]
  },
  {
    id: "minimal",
    name: "Minimalist Focus",
    description: "The peak of functional aestheticism. Uses highly refined spatial gaps, ultra-subtle tone progressions, and concealed built-in items.",
    characteristics: [
      "Monochromatic colors (whites, warm bones)",
      "Unbroken floating structures",
      "Hidden cord corridors and flush hinges",
      "Vast air margins and white space",
      "Ultra-fine brushed metal edge profiles"
    ],
    colorPalette: ["#FFFFFF", "#F9F9FB", "#E8E8E8", "#A2A2A2", "#111111"],
    suggestedProducts: [
      {
        name: "Floating Wall-Mount Console",
        price: "$350",
        matchScore: 98,
        image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=floating+minimalist+tv+console",
        category: "Furniture",
        description: "Ultra-matte textured lacquer drawer with flush soft-close seams and internal power cords."
      }
    ]
  },
  {
    id: "boho",
    name: "Bohemian Rhapsody",
    description: "An expressive style layering globally acquired craft works, warm organic materials like rattan, macrame, and sun-soaked earth pigments.",
    characteristics: [
      "Woven rattan or hand-spun jute",
      "Macrame and fringed tapestry hangings",
      "Terracotta and spice secondary tones",
      "Vintage Turkish textiles and cushions",
      "Draped organic cotton and foliage cascades"
    ],
    colorPalette: ["#9E5A44", "#C6824D", "#D8B47E", "#727756", "#E8DFD1"],
    suggestedProducts: [
      {
        name: "Handwoven Jute Drum Pouf",
        price: "$85",
        matchScore: 94,
        image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=400&q=80",
        link: "https://www.google.com/search?tbm=shop&q=jute+woven+pouf+stool",
        category: "Furniture",
        description: "Thick hand-woven natural dried jute rope floor seats around sturdy polystyrene bean cores."
      }
    ]
  }
];

export const PRESET_ROOMS: PresetRoom[] = [
  {
    id: "living_room",
    name: "Outdated Living Room",
    description: "A standard family room with dated features: tired beige couches, white flat walls, basic table configurations, and uneven lighting distribution.",
    originalImage: livingBefore,
    styles: {
      scandi: {
        imageUrl: livingScandi,
        description: "The room has been fully converted into a Scandinavian sanctuary. By capitalizing on light neutral colors and raw pale timbers, we expanded the room's apparent size and harnessed maximum daylight.",
        analysis: [
          "Light cream bouclé fabric brings softness and cozy texture (hygge) to replace the dated sofa.",
          "Pale neutral oak furniture emphasizes daylight bounce and creates clean structural sights.",
          "Large leafy ceramic green plants filter air and add an indispensable bio-organic focal anchor.",
          "An off-white low-pile braided wool rug covers the entire high-traffic surface securely."
        ],
        shoppableItems: [
          {
            id: "sc_item_1",
            name: "Sleek Light Oak Coffee Table",
            price: "$249",
            matchScore: 95,
            image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=400&q=80",
            link: "https://www.google.com/search?tbm=shop&q=minimalist+light+oak+coffee+table",
            category: "Furniture",
            description: "Elegant, solid light-oak table featuring tapered solid legs and a soft satin coat finish."
          },
          {
            id: "sc_item_2",
            name: "Cozy Bouclé Accent Dining Chair",
            price: "$389",
            matchScore: 98,
            image: "https://images.unsplash.com/photo-1598198414976-ddb788ec80c1?auto=format&fit=crop&w=400&q=80",
            link: "https://www.google.com/search?tbm=shop&q=cream+boucle+accent+chair",
            category: "Furniture",
            description: "Ergonomic modern lounge chair wrapped in premium ultra-soft cream bouclé wool fabric."
          },
          {
            id: "sc_item_3",
            name: "Textured Cream Wool Area Rug",
            price: "$299",
            matchScore: 91,
            image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=400&q=80",
            link: "https://www.google.com/search?tbm=shop&q=thick+textured+cream+wool+rug",
            category: "Textiles",
            description: "Hand-braided 100% genuine neutral ivory wool fibers for high comfort."
          },
          {
            id: "sc_item_4",
            name: "Ribbed Ceramic Pleated Table Lamp",
            price: "$79",
            matchScore: 92,
            image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80",
            link: "https://www.google.com/search?tbm=shop&q=pleated+ceramic+table+lamp",
            category: "Lighting",
            description: "Tactile pleated fabric shade over an organic, off-white ribbed stoneware base."
          }
        ]
      },
      mcm: {
        imageUrl: livingMcm,
        description: "The room is reimagined into a curated Mid-Century Modern retro lounge. Integrating deep rich walnut panel silhouettes with vibrant modern teal structures gives the layout dramatic editorial impact.",
        analysis: [
          "Classic surfboard walnut wood tables deliver historic warmth and tapered 'toothpick' structures.",
          "Rich teal lounge seating creates a stunning focus backdrop for conversation blocks.",
          "A sleek geometric pattern wool rug coordinates the color blocks smoothly across the layout.",
          "A magnificent 8-arm brass Sputnik pendant brings the ceiling plane alive with planetary orbits."
        ],
        shoppableItems: [
          {
            id: "mcm_item_1",
            name: "Mid-Century Tapered Walnut Coffee Table",
            price: "$319",
            matchScore: 94,
            image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=400&q=80",
            link: "https://www.google.com/search?tbm=shop&q=mid+century+modern+walnut+coffee+table",
            category: "Furniture",
            description: "Classic rounded surfboard aesthetic crafted with rich American Walnut veneers."
          },
          {
            id: "mcm_item_2",
            name: "Tailored Teal Retro Lounge Chair",
            price: "$349",
            matchScore: 95,
            image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=400&q=80",
            link: "https://www.google.com/search?tbm=shop&q=teal+mid+century+accent+chair",
            category: "Furniture",
            description: "Distinctive angular solid wood frame upholstered in water-resistant deep teal linen blend."
          },
          {
            id: "mcm_item_3",
            name: "Polished Brass Sputnik Chandelier",
            price: "$169",
            matchScore: 90,
            image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=400&q=80",
            link: "https://www.google.com/search?tbm=shop&q=brass+sputnik+chandelier",
            category: "Lighting",
            description: "A gorgeous 8-arm brass finish ceiling fixture displaying clean planetary lines."
          },
          {
            id: "mcm_item_4",
            name: "Mustard Retro Geometric Rug",
            price: "$199",
            matchScore: 89,
            image: "https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=400&q=80",
            link: "https://www.google.com/search?tbm=shop&q=mid+century+mustard+geometric+rug",
            category: "Textiles",
            description: "Eye-catching mid-century layout with intersecting cream, mustard, and charcoal blocks."
          }
        ]
      },
      industrial: {
        imageUrl: livingIndustrial,
        description: "Reimagined as a high-character Industrial loft room. Exposing the structural honesty of masonry facades and raw oiled-steel iron frames establishes robust, timeless gravity.",
        analysis: [
          "An authentic distressed red clay brick wallpaper or slate masonry veneer transforms the focal wall.",
          "A rich worn cognac leather couch anchors the floor plane with organic texture.",
          "Reclaimed solid pine tables with hefty black industrial pipe framing offer raw material weight.",
          "Exposed iron hardware sockets and vintage amber filament track lights create deep warm atmosphere."
        ],
        shoppableItems: [
          {
            id: "ind_item_1",
            name: "Reclaimed Wood & Iron Coffee Table",
            price: "$289",
            matchScore: 95,
            image: "https://images.unsplash.com/photo-1551298370-9d3d53740c72?auto=format&fit=crop&w=400&q=80",
            link: "https://www.google.com/search?tbm=shop&q=reclaimed+wood+metal+industrial+coffee+table",
            category: "Furniture",
            description: "A solid block of distressed Douglas fir resting on thick matte black iron pipe frames."
          },
          {
            id: "ind_item_2",
            name: "Cognac Leather vintage Club Chair",
            price: "$499",
            matchScore: 97,
            image: "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=400&q=80",
            link: "https://www.google.com/search?tbm=shop&q=cognac+leather+industrial+club+chair",
            category: "Furniture",
            description: "Deep structured tub-chair wrapped in distressed cognac top-grain cowhide leather."
          },
          {
            id: "ind_item_3",
            name: "3-Bulb Hanging Edison Cage Pendant",
            price: "$129",
            matchScore: 92,
            image: "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&w=400&q=80",
            link: "https://www.google.com/search?tbm=shop&q=industrial+metal+cage+edison+chandelier",
            category: "Lighting",
            description: "Suspended matte black steel cage pendants guarding warm amber glow filaments."
          },
          {
            id: "ind_item_4",
            name: "Charcoal Distressed Abstract Area Rug",
            price: "$189",
            matchScore: 88,
            image: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&w=400&q=80",
            link: "https://www.google.com/search?tbm=shop&q=charcoal+distressed+vintage+rug",
            category: "Textiles",
            description: "Features faded watercolor distress patterns over ultra-low pile slate charcoal weave."
          }
        ]
      }
    }
  }
];
