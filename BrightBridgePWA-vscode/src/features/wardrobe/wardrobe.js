// Barry's wardrobe catalogue. Prices are in Bridge Points and are paced to the
// existing rewards economy (5 pts per check-in plus streak bonuses): a Common piece
// takes a day or two, a Rare about a week, and the Golden Crown about a month.

export const RARITIES = {
  "common": {
    "label": "Common",
    "fg": "#625C57",
    "bg": "#EDE3DE",
    "ring": "#D9CBC4",
    "tint": "#F3EAE6"
  },
  "uncommon": {
    "label": "Uncommon",
    "fg": "#33704F",
    "bg": "#E1EEE4",
    "ring": "#9CC3A9",
    "tint": "#EAF3EC"
  },
  "rare": {
    "label": "Rare",
    "fg": "#2A5C9E",
    "bg": "#E0EAF7",
    "ring": "#8FB0DD",
    "tint": "#E9F0FA"
  },
  "epic": {
    "label": "Epic",
    "fg": "#73389E",
    "bg": "#EEE2F6",
    "ring": "#B98FD6",
    "tint": "#F3EAF9"
  },
  "legendary": {
    "label": "Legendary",
    "fg": "#8A5A00",
    "bg": "#FBEFCF",
    "ring": "#E2B54A",
    "tint": "#FDF4DC"
  }
}

export const WARDROBE_TABS = [{"id": "tops", "label": "Tops"}, {"id": "bottoms", "label": "Bottoms"}, {"id": "scarves", "label": "Scarves"}, {"id": "hats", "label": "Hats"}, {"id": "earrings", "label": "Earrings"}, {"id": "shoes", "label": "Shoes"}, {"id": "rare", "label": "Rare"}]

export const SLOT_LABELS = {"hat": "Hat", "top": "Top", "bottom": "Bottoms", "scarf": "Scarf", "earrings": "Earrings", "shoes": "Shoes", "face": "Face", "back": "Back", "charm": "Charm", "aura": "Aura", "sprout": "Sprout"}

// Barry's own art layers: the body sits under clothes, the sprout above hats.
export const BASE_LAYERS = [{ art: 'barry_stage', z: 20 }, { art: 'sprout_stage', z: 75 }]

export const STARTER_OWNED = ['top_hoodie', 'sh_sneakers', 'hat_beanie', 'sc_knit', 'er_pearl', 'rr_glasses', 'bot_cords']
export const STARTER_EQUIPPED = { top: 'top_hoodie', hat: 'hat_beanie', scarf: 'sc_knit', shoes: 'sh_sneakers', bottom: 'bot_cords' }

export const WARDROBE_ITEMS = [
  {"id": "top_hoodie", "name": "BrightBridge Hoodie", "tab": "tops", "slot": "top", "rarity": "common", "price": 0, "flavor": "The original. Soft plum fleece, a kangaroo pocket, and the bridge right over Barry's heart.", "layers": [{"art": "top_hoodie", "z": 40}], "thumb": "top_hoodie_t"},
  {"id": "top_breton", "name": "Breton Stripe Tee", "tab": "tops", "slot": "top", "rarity": "common", "price": 8, "flavor": "Navy stripes and a tiny anchor. Steady, even when the seas aren't.", "layers": [{"art": "top_breton", "z": 40}], "thumb": "top_breton_t"},
  {"id": "top_sweater", "name": "Sage Cable-Knit Sweater", "tab": "tops", "slot": "top", "rarity": "uncommon", "price": 20, "flavor": "Three cables, one stitched heart. Wearing it feels like a long exhale.", "layers": [{"art": "top_sweater", "z": 40}], "thumb": "top_sweater_t"},
  {"id": "top_raincoat", "name": "Puddle Day Raincoat", "tab": "tops", "slot": "top", "rarity": "rare", "price": 38, "flavor": "Toggle buttons and a pointed collar in sunshine yellow, for the grey days.", "layers": [{"art": "top_raincoat", "z": 40}], "thumb": "top_raincoat_t"},
  {"id": "bot_cords", "name": "Toffee Corduroys", "tab": "bottoms", "slot": "bottom", "rarity": "common", "price": 7, "flavor": "Wide-wale cord with a brass buckle. Cozy, but make it fashion.", "layers": [{"art": "bot_cords", "z": 42}], "thumb": "bot_cords_t"},
  {"id": "bot_pjs", "name": "Cloud Nine PJ Pants", "tab": "bottoms", "slot": "bottom", "rarity": "common", "price": 9, "flavor": "Drawstring bow, cloud print. Rest days count too.", "layers": [{"art": "bot_pjs", "z": 42}], "thumb": "bot_pjs_t"},
  {"id": "bot_overalls", "name": "Garden Denim Overalls", "tab": "bottoms", "slot": "bottom", "rarity": "uncommon", "price": 22, "flavor": "Brass buttons, orange topstitching, and a pencil tucked in for journaling on the go.", "layers": [{"art": "bot_overalls", "z": 42}], "thumb": "bot_overalls_t"},
  {"id": "bot_tutu", "name": "Blush Tulle Tutu", "tab": "bottoms", "slot": "bottom", "rarity": "rare", "price": 40, "flavor": "Three layers of tulle and a satin bow. No reason needed.", "layers": [{"art": "bot_tutu", "z": 42}], "thumb": "bot_tutu_t"},
  {"id": "sc_bandana", "name": "Cherry Dot Bandana", "tab": "scarves", "slot": "scarf", "rarity": "common", "price": 5, "flavor": "Knotted at the side, polka dots on parade.", "layers": [{"art": "sc_bandana", "z": 50}], "thumb": "sc_bandana_t"},
  {"id": "sc_knit", "name": "Chunky Rust Scarf", "tab": "scarves", "slot": "scarf", "rarity": "common", "price": 6, "flavor": "Big ribs and fringe tails. A hug you can wear.", "layers": [{"art": "sc_knit", "z": 50}], "thumb": "sc_knit_t"},
  {"id": "sc_tartan", "name": "Highland Tartan Scarf", "tab": "scarves", "slot": "scarf", "rarity": "uncommon", "price": 16, "flavor": "Cranberry, forest green, and one thread of gold.", "layers": [{"art": "sc_tartan", "z": 50}], "thumb": "sc_tartan_t"},
  {"id": "sc_rainbow", "name": "Every-Feeling Scarf", "tab": "scarves", "slot": "scarf", "rarity": "rare", "price": null, "flavor": "One stripe for every feeling. All of them are welcome here.", "layers": [{"art": "sc_rainbow", "z": 50}], "thumb": "sc_rainbow_t", "milestone": {"counter": "feelings", "target": 3, "label": "Check in as good, okay and stressed at least once"}},
  {"id": "hat_beanie", "name": "Honey Knit Beanie", "tab": "hats", "slot": "hat", "rarity": "common", "price": 6, "flavor": "Hand-ribbed, with a little hole for Barry's sprout.", "layers": [{"art": "hat_beanie", "z": 70}], "thumb": "hat_beanie_t"},
  {"id": "hat_bucket", "name": "Lavender Gingham Bucket", "tab": "hats", "slot": "hat", "rarity": "common", "price": 9, "flavor": "For picnic days and pretending you're on vacation.", "layers": [{"art": "hat_bucket", "z": 70}], "thumb": "hat_bucket_t"},
  {"id": "hat_daisy", "name": "Daisy Sun Hat", "tab": "hats", "slot": "hat", "rarity": "uncommon", "price": 15, "flavor": "Woven straw, a rose ribbon, and one very proud daisy.", "layers": [{"art": "hat_daisy", "z": 70}], "thumb": "hat_daisy_t"},
  {"id": "hat_beret", "name": "Plum Felt Beret", "tab": "hats", "slot": "hat", "rarity": "uncommon", "price": 18, "flavor": "Comes with an enamel heart pin and big artist energy.", "layers": [{"art": "hat_beret", "z": 70}], "thumb": "hat_beret_t"},
  {"id": "hat_pirate", "name": "Captain's Tricorn", "tab": "hats", "slot": "hat", "rarity": "rare", "price": 42, "flavor": "Skull, crossbones, one dramatic feather. Arr you okay? Barry's asking.", "layers": [{"art": "hat_pirate", "z": 70}], "thumb": "hat_pirate_t", "isNew": true},
  {"id": "hat_hardhat", "name": "Bridge Builder Hard Hat", "tab": "hats", "slot": "hat", "rarity": "rare", "price": null, "flavor": "Earned, never bought: for reaching out to the people you care about.", "layers": [{"art": "hat_hardhat", "z": 70}], "thumb": "hat_hardhat_t", "milestone": {"counter": "streak", "target": 15, "label": "Reach a 15-day check-in streak"}},
  {"id": "er_pearl", "name": "Pearl Drops", "tab": "earrings", "slot": "earrings", "rarity": "common", "price": 7, "flavor": "A gold hook and a soft, blush-lit pearl. Quietly fancy.", "layers": [{"art": "er_pearl", "z": 55}], "thumb": "er_pearl_t"},
  {"id": "er_hoops", "name": "Golden Hoops", "tab": "earrings", "slot": "earrings", "rarity": "uncommon", "price": 14, "flavor": "Big, bright, and catching the light from every angle.", "layers": [{"art": "er_hoops", "z": 55}], "thumb": "er_hoops_t"},
  {"id": "er_berry", "name": "Strawberry Charms", "tab": "earrings", "slot": "earrings", "rarity": "uncommon", "price": 16, "flavor": "Tiny seeds, leafy caps. Sweet on both ears.", "layers": [{"art": "er_berry", "z": 55}], "thumb": "er_berry_t"},
  {"id": "er_star", "name": "Wish-Star Dangles", "tab": "earrings", "slot": "earrings", "rarity": "rare", "price": 32, "flavor": "Three gold beads and a star. Make a wish, Barry's listening.", "layers": [{"art": "er_star", "z": 55}], "thumb": "er_star_t"},
  {"id": "sh_sneakers", "name": "Cherry Canvas Sneakers", "tab": "shoes", "slot": "shoes", "rarity": "common", "price": 8, "flavor": "Red canvas, white toe caps, double-knotted for walks.", "layers": [{"art": "sh_sneakers", "z": 45}], "thumb": "sh_sneakers_t"},
  {"id": "sh_slippers", "name": "Cloud Buddy Slippers", "tab": "shoes", "slot": "shoes", "rarity": "uncommon", "price": 15, "flavor": "Fluffy, blushing, and very happy to see you.", "layers": [{"art": "sh_slippers", "z": 45}], "thumb": "sh_slippers_t"},
  {"id": "sh_rainboots", "name": "Puddle Jumper Boots", "tab": "shoes", "slot": "shoes", "rarity": "uncommon", "price": 17, "flavor": "Glossy yellow with a pull tab. Pairs with the Puddle Day Raincoat.", "layers": [{"art": "sh_rainboots", "z": 45}], "thumb": "sh_rainboots_t"},
  {"id": "sh_hikers", "name": "Trailblazer Boots", "tab": "shoes", "slot": "shoes", "rarity": "rare", "price": 36, "flavor": "Lug soles, red laces, brass eyelets. For the long way round.", "layers": [{"art": "sh_hikers", "z": 45}], "thumb": "sh_hikers_t"},
  {"id": "rr_glasses", "name": "Round Reading Glasses", "tab": "rare", "slot": "face", "rarity": "uncommon", "price": 12, "flavor": "Wire rims and a little lens glint, for reading your journal back.", "layers": [{"art": "rr_glasses", "z": 60}], "thumb": "rr_glasses_t"},
  {"id": "rr_rose", "name": "Rose Boutonnière", "tab": "rare", "slot": "charm", "rarity": "rare", "price": 30, "flavor": "Pinned with gold, just over the heart.", "layers": [{"art": "rr_rose", "z": 52}], "thumb": "rr_rose_t"},
  {"id": "rr_mask", "name": "Midnight Masquerade", "tab": "rare", "slot": "face", "rarity": "rare", "price": 45, "flavor": "Plum velvet, gold filigree, a single lilac feather.", "layers": [{"art": "rr_mask", "z": 60}], "thumb": "rr_mask_t"},
  {"id": "rr_fireflies", "name": "Firefly Friends", "tab": "rare", "slot": "aura", "rarity": "rare", "price": 48, "flavor": "Eight little lights that keep Barry company after dark.", "layers": [{"art": "rr_fireflies", "z": 88, "float": true}], "thumb": "rr_fireflies_t"},
  {"id": "rr_bird", "name": "Pip the Bluebird", "tab": "rare", "slot": "charm", "rarity": "epic", "price": 90, "flavor": "Pip perches on Barry's head (or hat) and hums along.", "layers": [{"art": "rr_bird", "z": 85, "float": true}], "thumb": "rr_bird_t"},
  {"id": "rr_wings", "name": "Dreamy Butterfly Wings", "tab": "rare", "slot": "back", "rarity": "epic", "price": 110, "flavor": "Lilac-to-peach wings with pearl spots. Lighter than they look.", "layers": [{"art": "rr_wings", "z": 10}], "thumb": "rr_wings_t"},
  {"id": "rr_halo", "name": "Halo of Calm", "tab": "rare", "slot": "aura", "rarity": "epic", "price": null, "flavor": "A warm ring of light for steady breathing. Glows on its own.", "layers": [{"art": "rr_halo", "z": 88, "float": true}], "thumb": "rr_halo_t", "milestone": {"counter": "streak", "target": 7, "label": "Reach a 7-day check-in streak"}},
  {"id": "hat_crown", "name": "Golden Crown", "tab": "rare", "slot": "hat", "rarity": "legendary", "price": 250, "flavor": "Ruby, sapphires, emeralds, and a velvet lining. The long-term goal.", "layers": [{"art": "hat_crown", "z": 70}], "thumb": "hat_crown_t"},
  {"id": "rr_bloom", "name": "Sprout Bloom", "tab": "rare", "slot": "sprout", "rarity": "legendary", "price": null, "flavor": "Barry's sprout finally flowers. It's been growing with you all along.", "layers": [{"art": "rr_bloom", "z": 86}], "thumb": "rr_bloom_t", "milestone": {"counter": "rare", "target": 1, "label": "Reach a 30-day streak or a perfect month"}},
  {"id": "rr_cape", "name": "Starlight Cape", "tab": "rare", "slot": "back", "rarity": "legendary", "price": null, "flavor": "Midnight blue, embroidered stars, plum lining, two star clasps.", "layers": [{"art": "rr_cape_back", "z": 10}, {"art": "rr_cape_front", "z": 51}], "thumb": "rr_cape_back_t", "milestone": {"counter": "checkins", "target": 30, "label": "Complete 30 check-ins"}},
]

export const ITEMS_BY_ID = Object.fromEntries(WARDROBE_ITEMS.map((item) => [item.id, item]))
