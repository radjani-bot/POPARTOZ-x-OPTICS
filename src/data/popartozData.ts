import type { ThemeArchive, MediumPatternType } from '../types/studio';

export type { ThemeArchive, MediumPatternType };

// ============================================================================
// COMPLETE DATABASE OF ALL 48 STREET ART, POP ART, SURREALISM & ELECTRO-ACOUSTIC THEMES
// ============================================================================

export const THEME_DATABASE: ThemeArchive[] = [
  {
    id: 'warhol-factory',
    index: 1,
    name: "Andy Warhol Factory Silkscreens & Campbell's Soup Cans",
    code: 'WAR-01',
    medium: 'SILKSCREEN // HALFTONE INK',
    pattern: 'silkscreen',
    objects: [
      'A screenprinted Campbell’s Condensed Tomato Soup tin can with peeling label',
      'A stacked wooden Brillo soap pad shipping carton with misaligned ink registration',
      'A classic contoured green glass Coca-Cola bottle fizzing with halftone foam',
      'A giant unpeeling yellow Velvet Underground pop-art banana',
      'A vintage silver-foiled Polaroid Big Shot portrait camera with flash cube'
    ],
    anatomy: [
      'quadruple off-register silkscreened Marilyn Monroe lips in neon cyan and coral',
      'an aluminum-foil covered Silver Factory mannequin arm holding a rubber squeegee',
      'a high-contrast halftone cow head chewing on a strip of 16mm celluloid film',
      'Andy Warhol’s platinum silver wig sprouting Pop Art price tags and barcodes',
      'pop-art manicured hands dripping glossy enamel screenprinting ink'
    ]
  },
  {
    id: 'lichtenstein-pulp',
    index: 2,
    name: 'Roy Lichtenstein Ben-Day Dots & Pulp Comic Romance',
    code: 'LIC-02',
    medium: 'BEN-DAY DOTS // COMIC INK',
    pattern: 'halftone',
    objects: [
      'A jagged yellow comic-book speech bubble exploding with bold "WHAM!" lettering',
      'A heavy 1960s cherry-red rotary desk telephone ringing off the hook',
      'A bundled stack of cartoon dynamite sticks tied to a ticking alarm clock',
      'A mid-century rabbit-ear CRT television projecting giant Ben-Day dot patterns',
      'A dramatic comic-strip fighter jet cockpit canopy with halftone reflections'
    ],
    anatomy: [
      'a weeping romance-comic girl’s eyes shedding oversized Ben-Day dot teardrops',
      'a clenched comic-book superhero fist punching through a paper panel frame',
      'a dramatic blonde comic hairdo swept by graphic black brush-stroke wind lines',
      'a screaming pop-art mouth filled with heavy black ink cross-contours',
      'two interlocking halftone lovers’ hands framed by jagged explosion stars'
    ]
  },
  {
    id: 'basquiat-crowns',
    index: 3,
    name: 'Jean-Michel Basquiat Neo-Expressionist Crowns & Anatomy',
    code: 'BAS-03',
    medium: 'OIL STICK // PALLET COLLAGE',
    pattern: 'collage',
    objects: [
      'A crudely painted three-pointed golden street-king crown dripping oil stick',
      'A stack of nailed wooden pallet slats covered in crossed-out notebook poetry',
      'A battered brass bebop jazz saxophone inscribed with "ORNITHOLOGY" and © symbols',
      'An exposed anatomical Gray’s Anatomy ribcage crate wired with street detritus',
      'A neo-expressionist boxing ring bell mounted on a scarred wooden door'
    ],
    anatomy: [
      'a grinning skeletal griot skull with glowing X-ray teeth and dreadlock locs',
      'frenetic oil-stick scribbled anatomical arms flexing with exposed muscle tendons',
      'a wide-eyed prophet head crowned with glowing halo spikes and copyright marks',
      'a raw beating anatomical heart labeled with white chalk medical callouts',
      'a roaring street boxer jaw wired with jagged neon expressionist brushstrokes'
    ]
  },
  {
    id: 'haring-radiant',
    index: 4,
    name: 'Keith Haring Radiant Subway Chalk & Kinetic Barking Dogs',
    code: 'HAR-04',
    medium: 'SUBWAY CHALK // MARKER LINE',
    pattern: 'stencil',
    objects: [
      'A bold black-outlined radiant television set emitting thick kinetic motion lines',
      'A hovering saucer UFO projecting a striped energy beam onto black subway paper',
      'A monolithic pop-shop vinyl totem carved with interlocking hieroglyphic puzzles',
      'A glowing radiant pyramid pulsing with thick chalk rhythm dashes',
      'A giant cartoon wristwatch ticking with dancing stick-figure numerals'
    ],
    anatomy: [
      'an iconic squared-snout barking dog head surrounded by radiant vibration lines',
      'a three-eyed smiling cartoon face outlined in thick continuous marker strokes',
      'intertwined faceless kinetic dancers holding up a glowing pulsating red heart',
      'a radiant crawling baby silhouette haloed by bold black energy dashes',
      'four rhythmic cartoon arms juggling glowing atomic orbs in unison'
    ]
  },
  {
    id: 'banksy-stencil',
    index: 5,
    name: 'Banksy Stencil Graffiti & Satirical Urban Guerilla',
    code: 'BNK-05',
    medium: 'MULTI-LAYER STENCIL // AEROSOL',
    pattern: 'stencil',
    objects: [
      'A battered aerosol spray paint can held inside an ornate shredded gilded frame',
      'A polycarbonate police riot shield stuffed with a fresh bouquet of wildflowers',
      'A weathered brick wall section featuring a floating red heart-shaped balloon',
      'A twin-lens municipal CCTV surveillance camera perched on a bent steel pole',
      'A bulletproof vest emblazoned with a hand-painted Union Jack flag'
    ],
    anatomy: [
      'a cheeky stenciled street rat wearing a radar dish and holding a dripping roller',
      'a masked urban thrower’s torso hurling a bouquet of colorful halftone flowers',
      'a chimp head wearing a sandwich-board sign reading "LAUGH NOW" in stencil font',
      'a pair of grayscale stenciled angel wings bolted onto a rusty iron spine',
      'a surveillance-hound snout made of clustering security camera lenses'
    ]
  },
  {
    id: 'kaws-vinyl',
    index: 6,
    name: 'KAWS Companion Vinyl Toys & Crossed-Out Eye Pop',
    code: 'KAW-06',
    medium: 'CAST VINYL // ACRYLIC FLAT',
    pattern: 'chrome',
    objects: [
      'A matte-finish dissected anatomical vinyl art-toy torso with exposed organs',
      'A high-gloss chrome twisted balloon dog sculpture with specular highlights',
      'A vacuum-formed transparent plastic collector blister-pack toy box',
      'A giant plush streetwear cushion stitched with signature X-cross seams',
      'A satin-finished fiberglass Pop capsule pod with pneumatic hinges'
    ],
    anatomy: [
      'a bulbous cross-boned companion skull head with deeply recessed X-eyes',
      'oversized puffy four-fingered cartoon gloves marked with stitched X-palms',
      'a colorful cross-sectioned anatomical brain exposed inside a vinyl cranium',
      'floppy cartoon hound ears drooping over a melancholy vinyl toy face',
      'interlocking gloved cartoon hands covering a pair of glowing X-shaped eyes'
    ]
  },
  {
    id: 'obey-wheatpaste',
    index: 7,
    name: 'Shepard Fairey Constructivist Wheatpaste & Obey Propaganda',
    code: 'OBEY-07',
    medium: 'WHEATPASTE // SCREENPRINT',
    pattern: 'editorial',
    objects: [
      'A galvanized steel bucket overflowing with wheatpaste glue and a long-handled roller',
      'A vintage Constructivist iron megaphone speaker painted with sunburst rays',
      'A heavy industrial cogwheel medallion stamped with a five-pointed star',
      'An antique cast-iron letterpress roller dripping crimson and teal poster ink',
      'A layered wall of torn street posters revealing decades of weathered paper strata'
    ],
    anatomy: [
      'a high-contrast stenciled André the Giant face framed by brutalist typography',
      'a raised constructivist fist clutching a bundle of dripping paintbrushes',
      'a stoic revolutionary profile emerging from torn layers of floral wallpaper',
      'two symmetrical screenprinted eyes staring out from a lotus mandala halo',
      'propaganda-inked forearms unrolling a freshly printed manifesto scroll'
    ]
  },
  {
    id: 'magritte-bowler',
    index: 8,
    name: 'René Magritte Bowler Hats, Green Apples & Cloud Doors',
    code: 'MAG-08',
    medium: 'SURREAL OIL // MATTE GOUACHE',
    pattern: 'editorial',
    objects: [
      'A crisp green Granny Smith apple hovering directly in front of a tailored suit torso',
      'A bourgeois black felt bowler hat floating inside a blue sky with cumulus clouds',
      'A carved wooden paneled door cut open to reveal a nocturnal seascape inside',
      'A polished briarwood tobacco pipe floating above "Ceci n’est pas une pipe" script',
      'A colossal porous granite boulder levitating effortlessly beside a window frame'
    ],
    anatomy: [
      'a faceless Belgian gentleman’s head composed entirely of daytime sky and clouds',
      'a flock of sky-patterned doves bursting out of an open woolen overcoat chest',
      'two mirror-image backs of a man’s head staring into an infinite barbershop mirror',
      'a pair of pale surrealist hands erasing their own wrists with a cloud sponge',
      'a stone-petrified bird wing sprouting from a crisp white starched collar'
    ]
  },
  {
    id: 'dali-melting',
    index: 9,
    name: 'Salvador Dalí Melting Chronometers & Lobster Telephones',
    code: 'DAL-09',
    medium: 'SURREALIST LITHOGRAPH // INK',
    pattern: 'collage',
    objects: [
      'A soft camembert-melting gold pocket watch draped over a dead olive branch',
      'A glossy bakelite rotary telephone crowned with a bright crimson Atlantic lobster',
      'A human torso cabinet perforated with open wooden bureau drawers',
      'A surrealist Mae West lip-shaped satin sofa framed by golden curtains',
      'A cracked cosmic egg resting on a sunlit Catalonian desert plinth'
    ],
    anatomy: [
      'Salvador Dalí’s upturned waxed moustache curling like twin radar antennas',
      'spindly stilt-like insectoid elephant legs balancing on gilded obelisks',
      'a soft malleable sleep-visage propped up by seven forked wooden crutches',
      'a swarm of carpenter ants crawling out of a keyhole in a human palm',
      'a blooming desert rose morphing into a floating operatic soprano mouth'
    ]
  },
  {
    id: 'murakami-superflat',
    index: 10,
    name: 'Takashi Murakami Superflat Smiling Flowers & Kaiju Pop',
    code: 'MUR-10',
    medium: 'SUPERFLAT ACRYLIC // FOIL',
    pattern: 'polkadot',
    objects: [
      'A dense spherical bouquet of wide-smiling Superflat rainbow daisy flowers',
      'A glossy polka-dotted psychedelic magic mushroom studded with anime eyes',
      'A hyper-detailed chrome cyber-mecha vending machine dispensing capsule toys',
      'A towering triple-scoop melting soft-serve ice cream cone with candy sprinkles',
      'A lacquered Japanese Daruma doll painted with acid-pop geometric camouflage'
    ],
    anatomy: [
      'Mr. DOB’s big-eared mouse-like head splitting into a razor-toothed kaiju grin',
      'twelve joyful pastel flower petals radiating around a wide laughing mouth',
      'a cluster of glossy wet anime eyes crying sparkling rainbow prism beams',
      'tentacles of liquid acrylic paint swirling into traditional nihonga clouds',
      'a dual-faced Kawaii cherub morphing into a multi-horned cosmic spirit'
    ]
  },
  {
    id: 'subway-boombox',
    index: 11,
    name: '1980s NYC Subway Boomboxes, B-Boys & Aerosol Cans',
    code: 'BMX-11',
    medium: 'AEROSOL FAT-CAP // MARKER',
    pattern: 'stencil',
    objects: [
      'A massive chrome JVC dual-cassette ghettoblaster boombox with twin woofers',
      'A corrugated stainless-steel IRT subway car door bombed with wildstyle burners',
      'A bandolier of dented Krylon and Rust-Oleum aerosol cans with fat-cap nozzles',
      'A flattened corrugated cardboard breakdance spin-mat taped with duct tape',
      'A chrome Shure Unidyne stage microphone wrapped in electrical tape'
    ],
    anatomy: [
      'a B-Boy torso wearing a Kangol bucket hat and a colossal gold rope chain',
      'paint-stained graffiti writer hands throwing up 3D wildstyle finger arrows',
      'two pulsing subwoofer eyeballs vibrating inside a chrome cassette deck',
      'an articulated robot-popping arm joint made of subway turnstile bars',
      'a beatboxing mouth spitting tangible neon soundwave lightning bolts'
    ]
  },
  {
    id: 'skate-zines',
    index: 12,
    name: '1990s Skate Zines, Screaming Hand Stickers & Thrasher Collages',
    code: 'SKT-12',
    medium: 'XEROX ZINE // SLAP STICKER',
    pattern: 'halftone',
    objects: [
      'A scratched 7-ply Canadian maple skateboard deck covered in slap-stickers',
      'A photocopied high-contrast punk skate fanzine stapled with crooked binding',
      'A yellow-painted curb-cut fire hydrant scarred with aluminum truck grinds',
      'A battered VHS camcorder fitted with an ultra-wide fisheye skate lens',
      'A dented street-construction metal sawhorse plastered in vinyl decals'
    ],
    anatomy: [
      'a Jim Phillips-style severed blue Screaming Hand with a roaring tongue in its palm',
      'scabbed and bandaged skater knees bursting through shredded Dickies chinos',
      'a cyclopean polyurethane Spitfire skateboard wheel eye rimmed with flames',
      'a snarling cartoon punk skull spitting broken skateboard ball-bearings',
      'six hyper-extended cartoon fingers executing a mid-air kickflip on a fingerboard'
    ]
  },
  {
    id: 'arcade-pixel',
    index: 13,
    name: 'Vintage Neon Arcade Cabinets, Pinball Backglass & 8-Bit Glitch',
    code: 'ARC-13',
    medium: 'CRT SCANLINE // SILKSCREEN GLASS',
    pattern: 'mosaic',
    objects: [
      'A wood-grain 1981 upright arcade cabinet with a glowing CRT bezel and joystick',
      'A silkscreened vintage pinball backglass flashing with tilt bumpers and targets',
      'A translucent atomic-purple handheld cartridge with exposed gold PCB pins',
      'A glowing red "INSERT COIN // 25¢" steel arcade reject button housing',
      'A tangled bundle of colorful ribbon cables and 8-bit microswitches'
    ],
    anatomy: [
      'a voxel-constructed 8-bit skull disintegrating into floating square pixels',
      'hyper-muscular arcade fighter arms mashing glowing red microswitch buttons',
      'a glitching scanline face split horizontally into RGB color-channel bands',
      'a Pac-Man yellow chomping jaw gobbling a trail of glowing white power-pellets',
      'a robotic glove hand encased in a vintage 1989 Nintendo Power Glove controller'
    ]
  },
  {
    id: 'diner-jukebox',
    index: 14,
    name: 'Retro Diner Chrome, Milkshakes, Jukeboxes & Neon Signs',
    code: 'KUS-14',
    medium: 'AIRBRUSH CHROME // NEON TUBE',
    pattern: 'chrome',
    objects: [
      'A glowing Wurlitzer 1015 bubbler jukebox framed in ribbed chrome and neon tubes',
      'A fluted fountain glass overflowing with a triple-cherry whipped-cream sundae',
      'A 1959 Cadillac Eldorado tailfin assembly with twin bullet brake lights',
      'A retro turquoise Hamilton Beach triple-spindle milkshake mixer',
      'A roadside Googie-architecture neon motel sign with a flashing starburst arrow'
    ],
    anatomy: [
      'glossy red pin-up lips biting into a neon-lit maraschino cherry on a stem',
      'a pair of roller-skating carhop arms balancing a chrome tray of floating burgers',
      'a pompadour rockabilly hairdo sculpted out of swirling vanilla soft-serve',
      'cat-eye rhinestone spectacles reflecting twin atomic drive-in movie screens',
      'chrome-plated robotic fingers snapping to a 45-RPM vinyl rock-and-roll beat'
    ]
  },
  {
    id: 'punk-xerox',
    index: 15,
    name: 'Punk Xerox Zines, Ransom Note Typography & Safety Pins',
    code: 'ZIN-15',
    medium: 'HIGH-CONTRAST XEROX // CUTOUT',
    pattern: 'collage',
    objects: [
      'A Jamie Reid-style punk ransom-note manifesto cut from mismatched newsprint headlines',
      'Astudded black leather motorcycle jacket plastered in safety pins and D-rings',
      'A blown-out Marshall guitar amplifier stack with a torn checkerboard grille cloth',
      'A photocopied DIY cassette J-card glued together with rubber cement and staples',
      'A pair of heavy forged tailor’s shears slicing through a tabloid newspaper'
    ],
    anatomy: [
      'a punk safety-pinned lip pierced through a torn Queen Elizabeth postage portrait',
      'a towering liberty-spiked mohawk hairdo stiffened with neon teal spray paint',
      'an oversized cut-out magazine mouth screaming in coarse newsprint halftone dots',
      'four paper-cutout arms wielding rubber stamps, glue brushes, and X-Acto blades',
      'a snarling two-tone ska checkerboard skull wearing dark Ray-Ban Wayfarers'
    ]
  },
  {
    id: 'crt-television',
    index: 16,
    name: '1960s CRT Television Sets, Test Patterns & Static Rabbits',
    code: 'TV-16',
    medium: 'HALFTONE TELEVISION // MOIRÉ',
    pattern: 'halftone',
    objects: [
      'A walnut-veneered 1965 Zenith console television displaying an Indian-head test pattern',
      'A pair of telescoping chrome rabbit-ear indoor TV antennas wrapped in tinfoil',
      'A Nam June Paik-style stacked pyramid of flickering monochrome CRT monitors',
      'A vintage rotary VHF/UHF channel selector dial clicking between snowy frequencies',
      'A pressurized glass cathode-ray picture tube glowing with phosphor green scanlines'
    ],
    anatomy: [
      'a human head replaced by a curved glass TV screen broadcasting static snow',
      'hypnotic concentric moiré-pattern eyes spinning inside a television bezel',
      'a 1960s evening news anchor mouth speaking in visible halftone dot waves',
      'two magnetic-coil hands bending a live television broadcast beam with bare fingers',
      'a pair of rabbit-ear antenna horns sprouting directly from a plaster forehead'
    ]
  },
  {
    id: 'turntablism-vinyl',
    index: 17,
    name: 'Crate-Digging 12-Inch Vinyl Sleeves, Turntables & Sampler Pads',
    code: 'VNY-17',
    medium: 'VINYL GROOVE // RISOGRAPH SLEEVE',
    pattern: 'silkscreen',
    objects: [
      'A direct-drive Technics SL-1200 turntable platter with a strobe-dot ring',
      'A classic beige Akai MPC60 drum sampler with sixteen velocity-sensitive rubber pads',
      'A milk crate overflowing with rare 12-inch promo vinyl records in kraft sleeves',
      'A two-channel scratch DJ battle mixer with a razor-sharp crossfader knob',
      'A bright yellow plastic 45-RPM spider insert adapter for 7-inch soul singles'
    ],
    anatomy: [
      'a diamond-needle tonearm growing out of a finger to scratch a spinning vinyl ribcage',
      'a pair of giant cushioned DJ headphones clamping around a vinyl-record head',
      'sixteen rhythmic fingertips drumming a boom-bap beat on rubber sampler pads',
      'a warped vinyl LP face melting into concentric spiral audio grooves',
      'a crate-digger’s dusty thumb flipping rapidly through a stack of wax records'
    ]
  },
  {
    id: 'kaiju-sofubi',
    index: 18,
    name: 'Japanese Kaiju Sofubi Vinyl Monsters & Blister Packs',
    code: 'TOY-18',
    medium: 'SOFUBI VINYL // METALLIC SPRAY',
    pattern: 'chrome',
    objects: [
      'A vintage 1970s Marusan unpainted cyan soft-vinyl Kaiju monster torso with articulation seams',
      'A colorful Japanese toy header card stapled to a crinkly cellophane polybag',
      'A miniature die-cast Chogokin robot rocket-fist launcher with spring trigger',
      'A crushed miniature cardboard Tokyo transmission tower wrapped in high-voltage wires',
      'A translucent glow-in-the-dark vinyl capsule egg filled with monster parts'
    ],
    anatomy: [
      'a dorsal fin row of metallic-sprayed Godzilla spines glowing with atomic halftone fire',
      'a three-headed vinyl dragon neck tangling around a street lamp post',
      'compound bug-like Ultraman kaiju eyes painted in iridescent teal lacquer',
      'articulated soft-vinyl monster claws bursting through a printed cardboard blister card',
      'an exposed translucent vinyl stomach revealing miniature swallowed subway cars'
    ]
  },
  {
    id: 'torn-hoardings',
    index: 19,
    name: 'Torn Street Hoardings, Decollage Posters & Urban Layers',
    code: 'BILL-19',
    medium: 'DECOLLAGE // TORN PAPER STRATA',
    pattern: 'collage',
    objects: [
      'A Raymond Hains-style shredded galvanized metal billboard hoarding with 40 layers of posters',
      'A weathered plywood construction fence plastered with overlapping concert bills',
      'A rusted municipal utility box wrapped in torn fluorescent circus typography',
      'A jagged slab of peeled street-poster sediment resembling geological canyon rock',
      'A wooden bill-poster’s ladder leaning against a wall of shredded cinema faces'
    ],
    anatomy: [
      'a fragmented human face formed by three different torn magazine poster layers',
      'jagged paper-tear fingers peeling back their own skin to reveal halftone newsprint',
      'a smiling billboard mouth split horizontally by a strip of neon yellow caution tape',
      'decoupage eyes peering out from deep excavations in a thick wall of wheatpaste',
      'two arms made of rolled-up wet subway posters dripping starch glue'
    ]
  },
  {
    id: 'freakshow-posters',
    index: 20,
    name: 'Surrealist Freakshow Posters, Fortune Tellers & Eyes',
    code: 'CIR-20',
    medium: 'WOODBLOCK BANNER // DISTRESSED INK',
    pattern: 'editorial',
    objects: [
      'A coin-operated glass Zoltar fortune-teller booth glowing with carnival bulbs',
      'A weathered canvas sideshow banner painted with bold woodblock slab-serif lettering',
      'A velvet-lined magician’s levitation box sawed cleanly in half with twin handsaws',
      'A brass palmistry mechanical hand machine dispensing stamped horoscope cards',
      'An antique wooden carnival wheel-of-fortune painted with mystic tarot symbols'
    ],
    anatomy: [
      'a mystic palmistry hand with a wide unblinking human eye embedded in the center palm',
      'conjoined twin carnival heads sharing a single handlebar moustache and bowler hat',
      'a sword-swallower’s X-ray throat illuminated by a glowing neon carnival tube',
      'a floating crystal ball cranium swirling with miniature halftone constellations',
      'six fortune-teller fingers dealing translucent surrealist tarot cards in mid-air'
    ]
  },
  {
    id: 'retro-atomic-labs',
    index: 21,
    name: 'Retro-Futurist Atomic Labs, Rayguns & Vacuum Tubes',
    code: 'LAB-21',
    medium: 'PULP SCI-FI HALFTONE // CHROME',
    pattern: 'electro',
    objects: [
      'A finned die-cast chrome Buck Rogers atomic disintegrator raygun with glass coils',
      'A bank of glowing glass triode vacuum tubes mounted on a wrinkle-paint steel chassis',
      'A mid-century brass Van de Graaff electrostatic generator sphere spitting sparks',
      'A 1950s planetary tin-toy space station spinning with lithographed tin astronauts',
      'A heavy bakelite Geiger counter clicking wildly with a glowing radium dial'
    ],
    anatomy: [
      'a fishbowl glass astronaut helmet filled with floating halftone brain-coral',
      'two robotic master-slave teleoperator claws holding a glowing uranium isotope cube',
      'a cyclopean radar-screen eye sweeping with a rotating green phosphor line',
      'exposed copper-wound solenoid ribs arcing with blue high-voltage Jacob’s ladders',
      'a pulp sci-fi mutant cranium with exposed glass vacuum-tube neural synapses'
    ]
  },
  {
    id: 'botanical-surrealism',
    index: 22,
    name: 'Pop-Surrealist Carnivorous Botany & Eyeball Blossoms',
    code: 'BOT-22',
    medium: 'BOTANICAL PLATE // ACID SCREENPRINT',
    pattern: 'polkadot',
    objects: [
      'A crackled celadon porcelain vase overflowing with carnivorous pitcher plants',
      'A Victorian cast-iron Wardian glass terrarium dome steaming with jungle mist',
      'A gnarled hollow bonsai trunk twisted around a floating anatomical heart',
      'A terracotta greenhouse pot cracked open by giant pulsing Monstera roots',
      'A vintage botanical press clamping glowing bioluminescent fern fronds'
    ],
    anatomy: [
      'a cluster of snapping Venus flytrap jaws lined with long human eyelashes',
      'blooming velvet orchid petals with wet blinking eyeballs at their pistils',
      'vascular monstera leaves veined with pulsing red and blue human arteries',
      'a sunflower head whose seed-disk is a honeycomb of tiny whispering mouths',
      'entwining ivy tendrils sprouting manicured human fingers that climb the frame'
    ]
  },
  {
    id: 'bootleg-cassettes',
    index: 23,
    name: 'Bootleg Mixtape Cassettes, Chrome Walkmans & Magnetic Tape',
    code: 'CAS-23',
    medium: 'RISOGRAPH J-CARD // MAGNETIC TAPE',
    pattern: 'silkscreen',
    objects: [
      'A transparent TDK SA-90 chrome audio cassette with hand-scrawled sharpie label',
      'A brushed-aluminum Sony Walkman TPS-L2 portable cassette player with orange foam headphones',
      'A tangled bird’s-nest of unspooled brown magnetic tape ribbon and a wooden hexagonal pencil',
      'A dual-well high-speed bootleg cassette duplicator rack with bouncing VU meters',
      'A folding cardboard boombox case plastered with underground hip-hop mixtape labels'
    ],
    anatomy: [
      'twin spinning cassette-reel eyes winding a ribbon of magnetic tape out of a mouth',
      'a pair of orange foam Walkman headphones melting into oversized cartoon ears',
      'a thumb and index finger twisting a #2 pencil directly through a cassette hub ribcage',
      'a magnetic tape-head tongue reading analog audio waveforms off a human forearm',
      'a tangle of glossy brown ferric-oxide tape morphing into wild Medusa hair'
    ]
  },
  {
    id: 'lucha-masks',
    index: 24,
    name: 'Lucha Libre Masks, Street Sticker Slaps & Spray Caps',
    code: 'MSK-24',
    medium: 'VINYL STICKER SLAP // STENCIL',
    pattern: 'stencil',
    objects: [
      'A metallic silver-and-teal Lucha Libre wrestling mask laced tightly at the back',
      'A stack of die-cut "HELLO MY NAME IS" postal slap-stickers covered in handstyles',
      'A dual-filter street artist respirator mask crusted in dried acrylic overspray',
      'A crown of clogged NY Fat and Astro Fat aerosol spray nozzle caps',
      'A stacked wooden street-shrine totem built from found traffic cones and crates'
    ],
    anatomy: [
      'a horned Japanese Oni street-demon face spitting clouds of teal aerosol mist',
      'muscular masked Luchador arms locked in a dramatic mid-air flying bodypress',
      'three rotating totem heads—one a gas mask, one a Luchador, one a vinyl skull',
      'glowing halftone eyes peering through the jagged eyeholes of a sticker-bombed mask',
      'a finger pressing down on a fat-cap nozzle growing directly out of a human shoulder'
    ]
  },
  {
    id: 'beuys-grigaliunas',
    index: 25,
    name: 'Joseph Beuys Felt, Fat & Aviation Mythology (Grigaliūnas Printmaking)',
    code: 'BYS-25',
    medium: 'FELT & STAMP PRINT // ARCHIVE SILKSCREEN',
    pattern: 'editorial',
    objects: [
      'A heavy stacked bundle of industrial grey wool felt blankets bound with copper wire and a red cross stamp',
      'A vintage Luftwaffe Ju-87 Stuka aircraft canopy fragment encrusted with Crimean tallow fat and felt',
      'A Kęstutis Grigaliūnas-style multi-layered archival silkscreen postcard grid stamped with bureaucratic ink seals',
      'A wooden sled strapped with a survival flashlight, a felt roll, and a wedge of sculpted animal fat',
      'A blackboard covered in chalk diagrams of social sculpture, honeybees, and directional arrows'
    ],
    anatomy: [
      'Joseph Beuys’s iconic felt fedora hat and fishing vest merging with a wild Eurasian hare head',
      'archival halftone hands holding two copper-and-iron galvanic battery plates wired to a felt heart',
      'a shamanic profile whispering instructions to a stiff dead hare cradled in felt-wrapped arms',
      'winged aviator goggles fused with a Baltic printmaker’s registration crosshairs and rubber stamps',
      'two felt-booted legs standing inside a corner wedge of melting organic beeswax and tallow'
    ]
  },
  {
    id: 'time-life-covers',
    index: 26,
    name: '1960s–80s TIME & LIFE Magazine Editorial Covers & Halftone Frames',
    code: 'LIF-26',
    medium: 'EDITORIAL LETTERPRESS // CMYK HALFTONE',
    pattern: 'editorial',
    objects: [
      'An iconic crimson-bordered TIME Magazine cover frame with a diagonal yellow corner banner',
      'A vintage 1968 LIFE Magazine gatefold spread featuring a red rectangular logo badge and barcode',
      'A classic Associated Press wirephoto teletype receiver printing coarse halftone news strips',
      'A stack of glossy mid-century newsstand magazines bound with twine on a street kiosk',
      'A press photographer’s Graflex Speed Graphic camera with a giant crumpled aluminum flashbulb'
    ],
    anatomy: [
      'a "Person of the Year" halftone portrait head split into misaligned cyan, magenta, and black plates',
      'a pair of manicured hands holding up an empty red TIME magazine border frame around their own torso',
      'Apollo-era astronaut helmet visors reflecting 1960s civil-rights marches and ticker-tape parades',
      'a Cold War diplomat’s face constructed from spliced LIFE magazine photo-essay strips',
      'pointing Uncle Sam editorial cartoon fingers bursting through a newsprint headline banner'
    ]
  },
  {
    id: 'oldenburg-soft',
    index: 27,
    name: 'Claes Oldenburg Giant Soft Vinyl Everyday Sculptures',
    code: 'OLD-27',
    medium: 'STUFFED VINYL // CANVAS STITCHING',
    pattern: 'chrome',
    objects: [
      'A colossal sagging kapok-stuffed shiny vinyl cheeseburger with a giant fabric pickle slice',
      'A forty-foot weathering steel clothespin monument clamping a stack of urban clouds',
      'A deflated soft white vinyl ghostly drum kit sagging over a wooden gallery plinth',
      'A giant stitched-canvas three-way electrical plug dangling a heavy fabric power cord',
      'An oversized soft-vinyl typewriter with drooping mushy cloth keys and a giant eraser'
    ],
    anatomy: [
      'pudgy stitched-vinyl mannequin limbs stuffed with foam and leaking kapok batting at the seams',
      'a giant melting canvas ice-cream cone head flopping upside down over a tailored collar',
      'two glossy patent-leather soft-sculpture lips clamping a monumental lipstick tube',
      'drooping stuffed-fabric fingers trying to dial a sagging giant cloth payphone',
      'a torso made of a monumental stitched-vinyl baked potato bursting with butter pats'
    ]
  },
  {
    id: 'rosenquist-billboard',
    index: 28,
    name: 'James Rosenquist Giant Billboard Cut-Ups & Chrome Fragments',
    code: 'ROS-28',
    medium: 'BILLBOARD SIGN PAINT // SPLICED OIL',
    pattern: 'silkscreen',
    objects: [
      'A monumental F-111 fighter-jet nosecone spliced with a tangled plate of canned tomato spaghetti',
      'A gleaming 1960s Ford chrome bumper fragment intersecting a giant hair-dryer hood',
      'A sliced commercial billboard panel showing a giant tire tread and a green dollar bill',
      'A towering airbrushed slice of bacon wrapped around a glowing incandescent light bulb',
      'A sign-painter’s wooden scaffold plank suspended in front of a 50-foot toothpaste smile'
    ],
    anatomy: [
      'a giant technicolor billboard woman’s smiling mouth spliced vertically with chrome car grilles',
      'manicured 1960s housewife hands diving into a surreal sea of glossy orange spaghetti strands',
      'a child’s face sitting under a futuristic chrome hair-dryer dome that radiates atomic mushroom clouds',
      'interlocking billboard-scale eyes sliced into diagonal venetian-blind strips of sky and skin',
      'a sign-painter’s forearm wielding a four-inch bristle brush across a giant nostril'
    ]
  },
  {
    id: 'rauschenberg-combines',
    index: 29,
    name: 'Robert Rauschenberg Solvent Transfer Combines & Street Relics',
    code: 'RAU-29',
    medium: 'SOLVENT TRANSFER // COMBINE ASSEMBLAGE',
    pattern: 'collage',
    objects: [
      'A stuffed taxidermy Angora goat girdled around the waist by a white-walled rubber automobile tire',
      'A vertical wood-framed Combine canvas topped by a perched taxidermy bald eagle and a pillow',
      'A crumpled galvanized street danger sign bolted to a paint-splattered quilt and clock face',
      'A solvent-transferred collage of JFK portraits, NASA Saturn V rockets, and classical Rubens Venus plates',
      'An open wooden crate housing a working portable radio and a pair of paint-encrusted work boots'
    ],
    anatomy: [
      'solvent-rubbed halftone arms streaked with raw turpentine washes and expressive impasto drips',
      'a taxidermy eagle head wearing a crown of flattened tin cans and street-found license plates',
      'an X-ray skeletal torso printed in cyanotype blueprint ink beside a dangling light bulb',
      'hands emerging from a paint-splattered patchwork quilt to adjust a rooftop water tower',
      'a double-exposed paraffined newspaper face stamped with red stencil shipping numbers'
    ]
  },
  {
    id: 'hamilton-british-pop',
    index: 30,
    name: 'Richard Hamilton British Mid-Century Collages & Consumer Pop',
    code: 'HAM-30',
    medium: 'MAGAZINE CUTOUT // BRITISH POP COLLAGE',
    pattern: 'collage',
    objects: [
      'Agiant red Tootsie Pop lollipop emblazoned with the word "POP" held like a tennis racket',
      'A 1956 reel-to-reel magnetic tape recorder sitting on a modern geometric rug beside a canned ham',
      'A futuristic Hoover constellation spherical vacuum cleaner floating down a long staircase hose',
      'A framed comic-book romance poster hanging next to a Ford Fairlane automotive crest',
      'A black-and-white overhead photograph of a crowded beach serving as an entire room ceiling'
    ],
    anatomy: [
      'a bronzed vintage bodybuilder torso flexing biceps while holding a colossal "POP" lollipop',
      'a pin-up lampshade head crowned with a glowing 1950s domestic interior lampshade',
      'a cut-out magazine housewife arm vacuuming the surface of planet Earth suspended in the sky',
      'Mick Jagger’s handcuffed wrists framed inside a gelatin-silver relief print with pastel swipes',
      'a composite consumer face built from Braun appliance vents, Chrysler tailfins, and lipstick ads'
    ]
  },
  {
    id: 'paolozzi-robots',
    index: 31,
    name: 'Eduardo Paolozzi Sci-Fi Pulp & Tin Robot Collages',
    code: 'PAO-31',
    medium: 'BUNK! COLLAGE // BRONZE BRUTALISM',
    pattern: 'mosaic',
    objects: [
      'A brutalist cast-bronze mechanical torso packed with salvaged clockwork gears and typewriter parts',
      'A 1952 "BUNK!" screenprint assemblage of American pulp sci-fi magazine covers and aircraft diagrams',
      'A lithographed Japanese tinplate toy robot chest with a flip-open sparking chest monitor',
      'A heavy industrial hydraulic manifold block painted in dazzlingazzle-camouflage pop stripes',
      'A stack of perforated IBM punch-cards wired into a vintage aviation gyroscope'
    ],
    anatomy: [
      'a cybernetic collage head sliced horizontally to reveal automotive pistons, radio tubes, and pin-up smiles',
      'articulated cast-iron robot arms gripping a bright red Coca-Cola bottle and a Raygun',
      'a square brutalist bronze skull studded with brass bolts, cogwheels, and watchful dial gauges',
      'mechanical hand-pincers assembling a paper cut-out brain from Popular Mechanics diagrams',
      'a split-face profile—half classical Greek statue, half printed circuit board and turbine blades'
    ]
  },
  {
    id: 'hockney-poolside',
    index: 32,
    name: 'David Hockney California Poolside & Acrylic Flats',
    code: 'HOK-32',
    medium: 'FLAT ACRYLIC // POLAROID JOINER GRID',
    pattern: 'mosaic',
    objects: [
      'A cantilevered yellow diving board jutting over a flat turquoise Los Angeles swimming pool',
      'An exploding white-and-cyan graphic acrylic water splash frozen in crisp hard-edge brushstrokes',
      'A multi-perspective cubist grid of 64 overlapping Polaroid SX-70 white-bordered instant photos',
      'A pair of mid-century tubular steel lawn chairs beside a minimalist glass-walled California bungalow',
      'A potted Beverly Hills twin palm tree casting sharp unblended cobalt-blue shadows'
    ],
    anatomy: [
      'a sun-bather’s back patterned with rippling rhythmic turquoise pool-water caustic lines',
      'David Hockney’s signature round yellow-framed spectacles perched on a fragmented Polaroid joiner face',
      'two swimmer legs kicking into a flat geometric splash of white acrylic streaks',
      'a double-portrait torso dressed in a crisp striped blazer sitting in an empty pastel room',
      'a multi-angle cubist hand holding a wet paintbrush and a Polaroid camera simultaneously'
    ]
  },
  {
    id: 'wesselmann-cutouts',
    index: 33,
    name: 'Tom Wesselmann Great American Still Life Cutouts',
    code: 'WES-33',
    medium: 'LASER-CUT ALUMINUM // BILLBOARD ENAMEL',
    pattern: 'silkscreen',
    objects: [
      'A giant vacuum-formed illuminated plastic bottle of Four Roses bourbon beside a bowl of oranges',
      'A shaped laser-cut aluminum canvas featuring a giant dangling car keychain and a pair of sunglasses',
      'A mid-century kitchen interior collage with a real working wall clock and a framed Mondrian print',
      'A flat enamel-painted still life of a glowing television set, a pack of Tareyton cigarettes, and a rose',
      'A monumental cut-out Matisse-pink dresser topped with giant glossy nail polish bottles'
    ],
    anatomy: [
      'a monumental cut-out mouth with glossy crimson lips exhaling a sculptural curl of blue cigarette smoke',
      'a flat unshaded pastel-pink silhouette torso framed by a bright yellow bathroom towel and tiled wall',
      'a giant bare foot and painted red toenails jutting out from behind a coastal seascape window',
      'bold black-line contour hands applying bright coral lipstick in a shaped aluminum mirror',
      'a faceless sun-tanned pin-up profile with stark white bikini tan-lines and a single parted lip'
    ]
  },
  {
    id: 'indiana-totems',
    index: 34,
    name: 'Robert Indiana Monumental Typographic Pop Totems (LOVE/HOPE)',
    code: 'IND-34',
    medium: 'COR-TEN STEEL // STENCIL HERALDRY',
    pattern: 'stencil',
    objects: [
      'A monumental polychrome aluminum stacked-letter "LOVE" sculpture with a tilted diagonal letter O',
      'A weathered wooden dock pilings totem stenciled with brass shipping wheel hoops and bold numerals',
      'A circular highway-sign tondo painted in hard-edge red, yellow, and cobalt with the word "EAT"',
      'An flashing electric carnival sign matrix wired with incandescent bulbs spelling "ELECTRIC EAT"',
      'A suite of ten monumental silkscreened Arabic numerals from 0 to 9 in vibrant heraldic color blocks'
    ],
    anatomy: [
      'a geometric human torso constructed from interlocking Cor-Ten steel serif letters and tilted O-rings',
      'stenciled heraldic arms holding a giant wooden carpenter’s stencil brush and brass numeral plates',
      'a face whose eyes are twin tilted Clarendon-font letter Os painted in crimson and ultramarine',
      'mechanical wooden peg-legs protruding from the base of a 19th-century herm totem beam',
      'a glowing neon-bulb heart beating inside the negative counter-space of a giant steel letter V'
    ]
  },
  {
    id: 'ruscha-ribbon',
    index: 35,
    name: 'Ed Ruscha Sunset Strip Gas Stations & Liquid Ribbon Words',
    code: 'RUS-35',
    medium: 'GUNPOWDER & ORGANIC JUICE // AIRBRUSH',
    pattern: 'silkscreen',
    objects: [
      'An elongated isometric Standard Oil service station blazing with dramatic diagonal white searchlights',
      'An accordion-folded 25-foot continuous photographic panorama of every building on the Sunset Strip',
      'A stack of trompe-l’œil floating strips of crumpled paper spelling out "OOF" and "HONK" against a gradient sky',
      'A burning Los Angeles County Museum of Art building engulfed in stylized airbrushed flames',
      'A Hollywood Hills silhouette sign viewed from behind against a smoggy crimson sunset gradient'
    ],
    anatomy: [
      'a surrealist tongue unrolling into a curling three-dimensional paper ribbon that spells "LIQUID"',
      'airbrushed fingertips flicking glowing water droplets across a gunpowder-shaded desert horizon',
      'a head formed by a floating cluster of glistening caviar eggs, maple syrup puddles, and petals',
      'two long isometric arms stretching like gas-station canopy beams across a twilight sky',
      'a deadpan West Coast profile wearing dark sunglasses that reflect a burning palm tree'
    ]
  },
  {
    id: 'koons-chrome',
    index: 36,
    name: 'Jeff Koons Mirror-Polished Chrome Balloon Animals',
    code: 'KOO-36',
    medium: 'MIRROR STAINLESS STEEL // HIGH-GLOSS',
    pattern: 'chrome',
    objects: [
      'A ten-foot mirror-polished magenta stainless-steel twisted Balloon Dog with knotted nozzle nose',
      'A vacuum-sealed transparent acrylic showcase containing three floating Spalding basketballs in water',
      'A mirror-polished stainless-steel inflatable rabbit holding a carrot with seamless specular reflections',
      'A gilded Rococo porcelain sculpture of Michael Jackson and his pet chimpanzee Bubbles',
      'A giant forty-foot topiary terrier puppy covered in thousands of blooming marigolds and begonias'
    ],
    anatomy: [
      'a bulbous twisted-balloon animal torso squeezing through a tight chrome knot waist',
      'mirror-polished silver hands reflecting a warped fisheye panorama of a white-cube gallery',
      'a shiny inflatable metallic rabbit head with tall pinched balloon ears and no facial features',
      'porcelain-smooth cherub arms hugging a giant gleaming chrome Play-Doh mound',
      'a pair of high-gloss cyan balloon legs tied together at the ankles with a squeaky rubber valve'
    ]
  },
  {
    id: 'scharf-cosmic',
    index: 37,
    name: 'Kenny Scharf Cosmic Cavern & Day-Glo Cartoon Blobs',
    code: 'SCH-37',
    medium: 'DAY-GLO SPRAY // BLACKLIGHT ACRYLIC',
    pattern: 'polkadot',
    objects: [
      'A customized 1961 Cadillac sedan completely encrusted in fluorescent plastic dinosaurs, toys, and neon swirls',
      'A blacklight-reactive Cosmic Cavern installation packed with Day-Glo painted toaster ovens and ducts',
      'A retro-futurist Jetsons-style space-age kidney-shaped coffee table orbiting a ringed planet',
      'A swirling vortex of glossy airbrushed donuts, eyeballs, and atomic boomerangs',
      'A vintage rotary telephone covered in glowing UV-reactive green slime and plastic googly eyes'
    ],
    anatomy: [
      'a smiling cyclopean Day-Glo blob monster head with a twisting soft-serve antenna and sharp friendly teeth',
      'four stretchy elastic cartoon tentacles juggling glowing radioactive bowling balls and cosmic donuts',
      'a Flintstones-meets-alien ecstatic face laughing with three forked neon tongues',
      'bioluminescent airbrushed arms sprouting smaller smiling blob-heads from every knuckle',
      'a swirling galaxy torso where planets with cartoon faces orbit a central glowing eyeball'
    ]
  },
  {
    id: 'kusama-polkadot',
    index: 38,
    name: 'Yayoi Kusama Polka-Dot Infinity & Pumpkin Hallucinations',
    code: 'KUS-38',
    medium: 'INFINITY POLKA DOT // MIRROR ROOM',
    pattern: 'polkadot',
    objects: [
      'A giant ribbed yellow-and-black polka-dotted fiberglass Kabocha pumpkin sculpture on a pier',
      'A hexagonal infinity mirror room hung with hundreds of glowing color-changing LED glass spheres',
      'A vintage wooden rowboat completely upholstered in hundreds of sewn white fabric phallic soft-tubes',
      'A dining room table, chairs, and macaroni-covered coat obliterated beneath fluorescent sticker dots',
      'A sprawling red-and-white polka-dotted organic tentacle garden rising from a checkered floor'
    ],
    anatomy: [
      'Yayoi Kusama’s bright crimson bob wig and wide hypnotic eyes covered in matching red polka dots',
      'an self-obliterating human torso dissolving entirely into an infinite net of yellow-and-black dots',
      'soft polka-dotted fabric tentacles sprouting like Medusa locks from a porcelain mannequin neck',
      'two hands sticking colorful round price-tag dots onto their own wrists in an endless mirror reflection',
      'a blooming giant flower head whose petals are covered in hypnotic cellular infinity nets'
    ]
  },
  {
    id: 'blake-psychedelic',
    index: 39,
    name: 'Peter Blake & Heinz Edelmann Psychedelic Pop (Yellow Submarine)',
    code: 'RET-39',
    medium: 'PSYCHEDELIC CEL // VICTORIAN TIN COLLAGE',
    pattern: 'polkadot',
    objects: [
      'A bright yellow periscope-topped cartoon submarine with red-and-white striped propellers',
      'A Peter Blake wooden carnival target board covered in Victorian medals, wrestling badges, and Elvis pins',
      'A Sgt. Pepper’s marching-band bass drum skin hand-painted with fairground floral lettering',
      'A giant three-dimensional typography block of the word "LOVE" emerging from a sea of green monsters',
      'A Victorian toy-theater proscenium arch packed with cut-outwaxwork celebrities and brass horns'
    ],
    anatomy: [
      'a Blue Meanie cartoon face wearing fuzzy Mickey-Mouse ears, yellow spectacles, and a six-gun smile',
      'a Victorian circus strongman torso covered in enamel union badges, tartan sashes, and tattooed hearts',
      'an elongated psychedelic Glove-monster hand flying through the air with a menacing pointer finger',
      'four colorful Edwardian satin marching-band arms playing brass tubas that spout rainbow bubbles',
      'a vacuum-snouted "Nowhere Man" creature sucking up its own halftone background into nothingness'
    ]
  },
  {
    id: 'sots-art',
    index: 40,
    name: 'Sots Art: Komar & Melamid / Erik Bulatov Propagandist Pop',
    code: 'SOV-40',
    medium: 'AGITPROP BANNER // SOVIET POP MASHUP',
    pattern: 'editorial',
    objects: [
      'A crimson velvet Soviet Politburo banner embroidered in gold bullion with a giant Coca-Cola script logo',
      'An Erik Bulatov 3D perspective red typographic barricade blocking a serene blue sky horizon',
      'A monumental cast-plaster bust of Lenin wearing a pair of Mickey Mouse ears and a McDonald’s pin',
      'A vintage red communal apartment refrigerator overflowing with black caviar tins and Pravda clippings',
      'A Socialist Realist tractor wheel fused with a giant Andy Warhol dollar-sign silkscreen'
    ],
    anatomy: [
      'a Young Pioneer bugler torso blowing a brass horn that emits a speech bubble of American comic-book "POW!"',
      'a stern constructivist worker’s arm holding a hammer and sickle that morphs into a hot-dog and Campbell’s can',
      'two stenciled profile heads of Marx and Engels fused with Elvis Presley and Marilyn Monroe in halftone',
      'a heroic cosmonaut helmet visor reflecting a neon Times Square billboard inside Red Square',
      'pointing agitprop poster fingers breaking through a painted sky grid labeled "NO ENTRY"'
    ]
  },
  {
    id: 'bode-wholecar',
    index: 41,
    name: '1970s NYC Subway Whole-Car Graffiti & Vaughan Bodē Characters',
    code: 'NYC-41',
    medium: 'AEROSOL WHOLE-CAR // UNDERGROUND COMIX',
    pattern: 'stencil',
    objects: [
      'A 1974 NYC Transit Authority Redbird subway car completely covered top-to-bottom in a cloud-filled whole-car burner',
      'A dripping 3D bubble-letter throw-up outlined in electric teal with white starburst shines',
      'A crate of vintage Borden Krylon Jungle Green and Icy Grape spray cans with needle-nose caps',
      'A third-rail wooden cover-board glowing with high-voltage cartoon lightning arcs in a dark tunnel',
      'A black-book sketch pad open to a double-page foldout of interlocking wildstyle arrows and crowns'
    ],
    anatomy: [
      'a Vaughan Bodē Cheech Wizard cartoon figure wearing an oversized yellow star-spangled wizard hat right down to the ankles',
      'a curvy underground-comix lizard character smoking a cigar and leaning against a 3D graffiti letter',
      'chunky cartoon boots kicking out from underneath a giant yellow wizard hat with no visible torso',
      'a graffiti-bombed cartoon cloud face spitting fat-cap paint drips and subway token coins',
      'muscular B-boy forearms emerging from a 3D wildstyle letter block to hold a dripping paint roller'
    ]
  },
  {
    id: 'tile-invader',
    index: 42,
    name: '8-Bit Ceramic Tile Mosaics & Pixel Street Invasion',
    code: 'INV-42',
    medium: 'CERAMIC TILE MOSAIC // GROUT GRID',
    pattern: 'mosaic',
    objects: [
      'A heavy square grid of glazed bathroom ceramic tiles grouted directly onto a weathered Paris limestone corner',
      'A Rubikcubism sculpture built entirely from 300 twisted Rubik’s Cubes forming a pixelated pop portrait',
      'A mason’s steel notched trowel smeared with grey tile mortar beside a bucket of cyan ceramic squares',
      'An 8-bit pixelated street directional sign pointing toward "MOON // LEVEL 01"',
      'A QR-code mosaic plaque built from black and seafoam-mint vitreous glass tesserae'
    ],
    anatomy: [
      'a pixelated 1978 Space Invader alien crab torso constructed from 48 glossy ceramic bathroom tiles',
      'a human face disintegrating on one side into coarse 1-inch square grouted ceramic mosaic blocks',
      'two blocky 8-bit pixel hands holding a real steel mason’s trowel to cement their own fingers in place',
      'a cyclopean mosaic eye made of concentric square vitreous tiles staring from a brick chimney',
      'stepped staircase-edge pixel legs marching horizontally across a mortar-jointed wall cornice'
    ]
  },
  {
    id: 'os-gemeos',
    index: 43,
    name: 'Os Gêmeos Yellow-Skinned Folk Giants & Boombox Castles',
    code: 'OSG-43',
    medium: 'BRAZILIAN FOLK GRAFFITI // SEQUIN SPRAY',
    pattern: 'polkadot',
    objects: [
      'A whimsical multi-turreted favela castle built entirely out of stacked vintage boomboxes and loudspeakers',
      'A giant floating wooden rowboatrigged with patchwork circus-tent sails and a gramophone horn',
      'An ornate Brazilian folk-art accordion stretched wide to reveal a miniature glowing city inside its bellows',
      'A vintage spray-painted train car covered in intricate geometric crochet, polka-dots, and argyle patterns',
      'A towering patchwork suitcase bursting open with flying tropical fish, cassette tapes, and stars'
    ],
    anatomy: [
      'an iconic Os Gêmeos lemon-yellow skinned giant head with wide-set almond eyes and a thin penciled moustache',
      'spindly elongated yellow limbs clad in a patchwork suit of mismatched floral, plaid, and polka-dot fabrics',
      'a yellow-skinned folk character lifting up the hem of their own shirt to reveal a hollow starry night sky torso',
      'two giant yellow hands holding a tiny delicate red bird while standing on a miniature subway car',
      'a masked yellow minstrel head wearing a sequined harlequin cap that sprouts blooming megaphone flowers'
    ]
  },
  {
    id: 'modular-electro-acoustics',
    index: 44,
    name: 'Modular Synthesizers & Scientific Art of Electro-Acoustics',
    code: 'MOD-44',
    medium: 'EURORACK PATCH // LISSAJOUS OSCILLOGRAM',
    pattern: 'electro',
    objects: [
      'A towering monolithic Buchla and Moog modular synthesizer walnut cabinet choked with tangled 3.5mm patch cord spaghetti',
      'A glowing green Tektronix cathode-ray laboratory oscilloscope displaying a complex 3D Lissajous phase knot',
      'A geometric wall of fibrous acoustic polyurethane foam wedges inside a dead-silent scientific anechoic chamber',
      'A 1960s electro-acoustic studio reel-to-reel tape loop system threaded across seven brass mic-stand pulleys',
      'A precision Brüel & Kjær brass laboratory condenser measurement microphone and frequency spectrum analyzer'
    ],
    anatomy: [
      'an anatomical cranium replaced by a brushed-aluminum Eurorack faceplate perforated with 64 blinking CV jack sockets',
      'vein-like bundles of braided red, teal, and yellow 3.5mm mono patch cables plugging directly from a heart into an ear',
      'a pair of glowing green phosphor oscilloscope eyes tracing synchronized sine and sawtooth waveforms',
      'sixteen laboratory-coated fingers simultaneously tweaking knurled bakelite attenuator knobs and voltage sliders',
      'a mouth emitting visible Chladni-plate geometric sand resonance patterns and high-contrast spectral sonogram bands'
    ]
  },
  {
    id: 'sorayama-chrome',
    index: 45,
    name: 'Hajime Sorayama Hyper-Chrome Sexy Robots & Airbrush Pin-Ups',
    code: 'CHR-45',
    medium: 'LIQUID CHROME AIRBRUSH // SPECULAR POP',
    pattern: 'chrome',
    objects: [
      'A mirror-polished liquid-mercury gynoid torso with gold-plated hydraulic waist pistons and rib vents',
      'An Iwata precision double-action airbrush spraying a fine mist of metallic silver and neon cyan acrylic',
      'A gleaming chrome robotic Doberman Pinscher with glowing laser-diode eyes and articulated titanium paws',
      'A 1980s grid-lined horizon plinth reflecting twin desert suns and neonmagenta lens flares',
      'A transparent acrylic maintenance pod wired with braided steel coolant hoses and vacuum gauges'
    ],
    anatomy: [
      'a seamless chrome-plated feminine android face with glossy red airbrushed lips and a single glowing visor seam',
      'articulated silver ball-jointed fingers holding a melting chrome electric guitar with laser strings',
      'a translucent crystal skull revealing a golden clockwork positron brain and fiber-optic nerve bundles',
      'two mirror-chrome legs reflecting warped 1950s diner checkerboard floors and neon palm trees',
      'a robotic angel torso sprouting razor-sharp polished steel turbine-blade wings'
    ]
  },
  {
    id: 'memphis-sottsass',
    index: 46,
    name: 'Ettore Sottsass Memphis Milano Terrazzo & Laminate Totems',
    code: 'MEM-46',
    medium: 'BACTERIO LAMINATE // TERRAZZO TOTEM',
    pattern: 'terrazzo',
    objects: [
      'Ettore Sottsass’s monumental Carlton room-divider totem built from angled pastel and black-and-white striped laminate',
      'A Michele De Lucchi First chair with tilted spherical Memphis armrests and speckled terrazzo base',
      'A playful Tahiti table lamp shaped like a yellow-headed duck with a polka-dotted neck',
      'A cylindrical column patterned with squiggly Abet Laminati "Bacterio" camo and neon squiggles',
      'A Peter Shire Bel Air asymmetrical armchair combining a red shark-fin triangle with a seafoam sphere'
    ],
    anatomy: [
      'a geometric human head constructed from stacked Memphis Milano cones, tilted cylinders, and checkered spheres',
      'two flat zig-zagging lightning-bolt arms painted in black-and-white Dalmatian spots and mint laminate',
      'a torso patterned in speckled Venetian terrazzo stone with a spinning yellow triangle for a heart',
      'tubular powder-coated steel legs ending in mismatched spherical and pyramid shoes',
      'a face whose nose is a tilted red architectural wedge and whose eyes are concentric black-and-white targets'
    ]
  },
  {
    id: 'bass-rand-kinetics',
    index: 47,
    name: 'Saul Bass & Paul Rand Mid-Century Cut-Paper Kinetics',
    code: 'PAU-47',
    medium: 'CUT CONSTRUCTION PAPER // SWISS WOODCUT',
    pattern: 'collage',
    objects: [
      'A jagged Saul Bass cut-paper spiral vortex spinning out of a fractured Hitchcockian window frame',
      'Paul Rand’s iconic rebus puzzle blocks combining a graphical Eye, a Bee, and a striped letter M',
      'A mid-century Blue Note jazz album cover grid framed in stark two-tone cyan and ink-black photography',
      'An Anatomy of a Murder segmented black paper silhouette disassembled into seven floating body parts',
      'A stack of torn vermilion, ochre, and seafoam construction-paper shapes pinned to an animation stand'
    ],
    anatomy: [
      'a jagged scissor-cut black paper arm emerging from a crooked rectangular doorway to grip a brass horn',
      'a minimalist Paul Rand geometric face composed of a single paper-clip nose, two dot eyes, and a torn-paper hat',
      'a dizzying Vertigo Lissajous spirograph spiral spinning directly inside the iris of a wide cut-out eye',
      'four angular cut-paper jazz musician hands snapping rhythmic white-ink sparks into the night',
      'a fragmented silhouette torso whose ribs are bold Swiss sans-serif typographic bars'
    ]
  },
  {
    id: 'dada-photomontage',
    index: 48,
    name: 'Hannah Höch & Max Ernst Dadaist Photomontage',
    code: 'DAD-48',
    medium: 'WEIMAR PHOTOMONTAGE // FROTTAGE ENGRAVING',
    pattern: 'collage',
    objects: [
      'A Hannah Höch "Cut with the Kitchen Knife" photomontage wheel of ball-bearings, locomotives, and Weimar headlines',
      'Max Ernst’s Celebes boiler-tank elephant torso topped by a horned mechanical cuff and a headless statue',
      'A pair of heavy forged tailor’s shears slicing through a 1920s illustrated rotogravure newspaper',
      'A vintage bellows press camera with a giant single halftone human eye staring out of the brass lens',
      'A frottage-textured wooden floorboards assemblage sprouting Victorian steel-engraved sea monsters'
    ],
    anatomy: [
      'mismatched photomontage eyes—one a magnified camera shutter, the other a monocled general’s eye',
      'a Max Ernst bird-headed Loplop creature wearing a Victorian frock coat and Victorian engraving wings',
      'an oversized cut-out rotogravure mouth screaming Dadaist nonsense syllables in tilted woodtype',
      'four paper-cutout arms wielding rubber stamps, ball-bearings, glue brushes, and X-Acto blades',
      'a cranium split open to reveal a fluttering collage of anatomical plates, zeppelins, and typewriters'
    ]
  }
];

export const ACTION_OPTIONS: string[] = [
  'wheatpasting a surrealist manifesto with a dripping long-handled brush',
  'shaking a rattling aerosol spray can in a defiant street-corner stance',
  'patching a tangle of 3.5mm modular synth cables into a glowing oscilloscope',
  'moonwalking effortlessly across a halftone comic-strip panel border',
  'hitting a freeze-pose on a taped corrugated cardboard breakdance mat',
  'floating weightlessly three feet off the ground like a Magritte gentleman',
  'pulling a neon silkscreen squeegee across a wet canvas frame',
  'kickflipping over a melting Dalí pocket watch on a battered skateboard',
  'scratching a warped 12-inch vinyl record on a levitating turntable',
  'slapping a stack of vinyl street-art stickers onto a rusted lamppost',
  'lounging inside a shredded gilded museum frame with theatrical nonchalance',
  'projecting radiant Keith Haring kinetic motion lines from every joint'
];

export const LEGWEAR_OPTIONS: string[] = [
  'wearing oversized chunky 80s shell-toe sneakers with fat untied laces',
  'clad in paint-splattered canvas studio overalls and high-top skate shoes',
  'rocking X-marked vinyl Companion boots with dripping seafoam teal paint',
  'sporting melting Dalí clockwork boots casting stark halftone shadows',
  'dressed in Ben-Day dot patterned pop-art tights and patent leather go-go boots',
  'wearing cuffed raw-denim jeans with checkerboard slip-on skate sneakers',
  'clad in Keith Haring radiant-lined track pants and winged street high-tops',
  'sporting distressed punk tartan trousers fastened with giant safety pins and combat boots',
  'wearing tailored Magritte charcoal trousers hovering above wingtip brogues',
  'dressed in metallic silver Factory Chelsea boots trailed by screenprint registration marks',
  'rocking lab-coat trousers wrapped in braided modular synth patch cords and anti-static boots',
  'wearing mismatched comic-strip halftone socks inside translucent vinyl sneakers'
];

export const MASTER_STYLE_PREFIX = 
  "Hyper-stylized Pop Art, Street Art, and Neo-Surrealist mixed-media illustration on textured urban heavy cotton paper and weathered concrete wall surface. Bold screenprint halftones, Ben-Day dots, razor-sharp multi-layer stencil cuts, wheatpaste poster tears, expressive acrylic spray paint drips, and oil stick neo-expressionist scribbles reminiscent of Andy Warhol, Roy Lichtenstein, Keith Haring, Basquiat, Banksy, KAWS, Shepard Fairey, and René Magritte. High-impact graphic contrast with vibrant halftone cyan, seafoam teal, acid pop accents, stark ink outlines, and exposed raw paper grain. Crisp street-gallery aesthetic, tactile paint splatter, halftone registration marks, and ample negative space. Scene: ";

export const DEFAULT_CLI_PARAMS = '--chaos 99 --raw --profile a96bwng 22wydg9 --stylize 999 --hd --ar 3:4 --v 9';

export const CLI_PRESET_CHIPS: { label: string; value: string }[] = [
  { label: 'DEFAULT MASTER PRESET (--v 9)', value: '--chaos 99 --raw --profile a96bwng 22wydg9 --stylize 999 --hd --v 9' },
  { label: 'MOODBOARD P-RO (84rfprl)', value: '--chaos 99 --raw --profile 84rfprl --stylize 999 --hd --ar 3:4 --v 9' },
  { label: 'MASTER + P-RO (a96bwng 22wydg9 84rfprl)', value: '--chaos 99 --raw --profile a96bwng 22wydg9 84rfprl --stylize 999 --hd --ar 3:4 --v 9' },
  { label: 'PROFILE A ONLY (a96bwng)', value: '--chaos 99 --raw --profile a96bwng --stylize 999 --hd --v 9' },
  { label: 'PROFILE B ONLY (22wydg9)', value: '--chaos 99 --raw --profile 22wydg9 --stylize 999 --hd --v 9' },
  { label: 'CONTROLLED CHAOS (35)', value: '--chaos 35 --raw --profile a96bwng 22wydg9 --stylize 750 --hd --v 9' },
  { label: 'VERTICAL PRINT (--ar 3:4 --v 9)', value: '--chaos 99 --raw --profile a96bwng 22wydg9 --stylize 999 --hd --ar 3:4 --v 9' },
];

export const POP_FINISHER_SUFFIX =
  'Bold graphic contours, halftone shading, and tactile mixed-media street art texture throughout.';

export const ELECTRO_FINISHER_SUFFIX =
  'Precision oscilloscopic waveforms, braided patch-cable geometry, and tactile silkscreen print texture throughout.';
