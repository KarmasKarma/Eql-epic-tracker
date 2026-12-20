/* Louie's Pub — Collections data, Rulers of Kunark book (Dec 20, 2026).
   Structure/counts: client achievement tables via eqldb (34 Kunark
   Collections achievements). Piece names + droppers: EQL Wiki set/item
   pages (src:'eql'); src:'classic' = classic-era sources only
   (Allakhazam/P99), flagged in UI. Epic names: EQL Wiki Class Epic
   Quest List. Trakanon loc wiki-documented (y, x), he roams.
   NOTE: epic chapter is 20 items (13 single + BST 2 + RNG 2 + WAR 3),
   so the book totals 120 pieces, not the 121 in early research. */
const COLLECTIONS={
 "chapters": [
  {
   "id": "iksar",
   "name": "The Planes of Hate and Fear: Iksar",
   "points": 10,
   "note": "Iksar planar sets. Every piece of a set drops from the same mob(s) \u2014 farm the mob, fill the page. Set pages on the wiki tag these as Hate/Fear revamp era; verify against your book in game.",
   "pages": [
    {
     "id": "greenmist",
     "name": "Greenmist Armor",
     "cls": "SHD \u00b7 Iksar",
     "note": "No hands piece; has a mask instead.",
     "items": [
      {
       "n": "Greenmist Helm",
       "slot": "Head",
       "from": "a nightmare",
       "zone": "Plane of Fear",
       "src": "eql"
      },
      {
       "n": "Greenmist Mask",
       "slot": "Face",
       "from": "a nightmare",
       "zone": "Plane of Fear",
       "src": "eql"
      },
      {
       "n": "Greenmist Breastplate",
       "slot": "Chest",
       "from": "a nightmare",
       "zone": "Plane of Fear",
       "src": "eql"
      },
      {
       "n": "Greenmist Vambraces",
       "slot": "Arms",
       "from": "a nightmare",
       "zone": "Plane of Fear",
       "src": "eql"
      },
      {
       "n": "Greenmist Bracer",
       "slot": "Wrist",
       "from": "a nightmare",
       "zone": "Plane of Fear",
       "src": "eql"
      },
      {
       "n": "Greenmist Greaves",
       "slot": "Legs",
       "from": "a nightmare",
       "zone": "Plane of Fear",
       "src": "eql"
      },
      {
       "n": "Greenmist Boots",
       "slot": "Feet",
       "from": "a nightmare",
       "zone": "Plane of Fear",
       "src": "eql"
      }
     ]
    },
    {
     "id": "legionnaire-scale",
     "name": "Legionnaire Scale Armor",
     "cls": "WAR \u00b7 Iksar",
     "note": "Only set here with a pauldron. Pauldron drops from a kiraikuei / a repulsive rat (no Grandmaster R`Tal documented).",
     "items": [
      {
       "n": "Legionnaire Scale Helm",
       "slot": "Head",
       "from": "a kiraikuei, Grandmaster R`Tal, a repulsive rat",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Legionnaire Scale Pauldron",
       "slot": "Shoulders",
       "from": "a kiraikuei, Grandmaster R`Tal, a repulsive rat",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Legionnaire Scale Breastplate",
       "slot": "Chest",
       "from": "a kiraikuei, Grandmaster R`Tal, a repulsive rat",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Legionnaire Scale Vambraces",
       "slot": "Arms",
       "from": "a kiraikuei, Grandmaster R`Tal, a repulsive rat",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Legionnaire Scale Bracers",
       "slot": "Wrist",
       "from": "a kiraikuei, Grandmaster R`Tal, a repulsive rat",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Legionnaire Scale Gauntlets",
       "slot": "Hands",
       "from": "a kiraikuei, Grandmaster R`Tal, a repulsive rat",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Legionnaire Scale Greaves",
       "slot": "Legs",
       "from": "a kiraikuei, Grandmaster R`Tal, a repulsive rat",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Legionnaire Scale Boots",
       "slot": "Feet",
       "from": "a kiraikuei, Grandmaster R`Tal, a repulsive rat",
       "zone": "Plane of Hate",
       "src": "eql"
      }
     ]
    },
    {
     "id": "scaled-hierophant",
     "name": "Scaled Hierophant Armor",
     "cls": "SHM \u00b7 Iksar",
     "note": "Has a cloak; no face or shoulders piece.",
     "items": [
      {
       "n": "Scaled Hierophant Helm",
       "slot": "Head",
       "from": "a spite golem",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Scaled Hierophant Cloak",
       "slot": "Back",
       "from": "a spite golem",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Scaled Hierophant Breastplate",
       "slot": "Chest",
       "from": "a spite golem",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Scaled Hierophant Vambraces",
       "slot": "Arms",
       "from": "a spite golem",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Scaled Hierophant Bracers",
       "slot": "Wrist",
       "from": "a spite golem",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Scaled Hierophant Gauntlets",
       "slot": "Hands",
       "from": "a spite golem",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Scaled Hierophant Greaves",
       "slot": "Legs",
       "from": "a spite golem",
       "zone": "Plane of Hate",
       "src": "eql"
      },
      {
       "n": "Scaled Hierophant Boots",
       "slot": "Feet",
       "from": "a spite golem",
       "zone": "Plane of Hate",
       "src": "eql"
      }
     ]
    }
   ]
  },
  {
   "id": "kunark-armor",
   "name": "Kunark Class Armor",
   "points": 10,
   "note": "11 class sets, 7 pieces each. <strong>Trakanon (Sebilis) drops every chest piece; Venril Sathir (Karnor's Castle) drops the legs</strong> \u2014 Wild Lord's Trousers are the documented exception. No MNK/NEC/WIZ/MAG/ENC set in this chapter.",
   "pages": [
    {
     "id": "cobalt",
     "name": "Cobalt Armor",
     "cls": "WAR",
     "items": [
      {
       "n": "Cobalt Helm",
       "slot": "Head",
       "from": "froglok reet knight / shaman / wizard, sebilite juggernaut",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Cobalt Breastplate",
       "slot": "Chest",
       "from": "Trakanon",
       "zone": "The Ruins of Sebilis",
       "src": "eql",
       "loc": "-2133, -679",
       "note": "Also Trakanon (triggered). Trakanon roams; loc is the wiki-documented spot."
      },
      {
       "n": "Cobalt Vambraces",
       "slot": "Arms",
       "from": "froglok zol knight",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Cobalt Bracer",
       "slot": "Wrist",
       "from": "myconid adept / priest / reaver / warrior",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Cobalt Gauntlets",
       "slot": "Hands",
       "from": "a drolvarg captain",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Cobalt Greaves",
       "slot": "Legs",
       "from": "Venril Sathir",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Cobalt Boots",
       "slot": "Feet",
       "from": "caller of Sathir",
       "zone": "Karnor's Castle",
       "src": "eql"
      }
     ]
    },
    {
     "id": "donals",
     "name": "Donal's Mourning Armor",
     "cls": "CLR",
     "items": [
      {
       "n": "Donal's Helm of Mourning",
       "slot": "Head",
       "from": "froglok commander",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Donal's Chestplate of Mourning",
       "slot": "Chest",
       "from": "Trakanon",
       "zone": "The Ruins of Sebilis",
       "src": "eql",
       "loc": "-2133, -679",
       "note": "Also Trakanon (triggered). Trakanon roams; loc is the wiki-documented spot."
      },
      {
       "n": "Donal's Vambraces of Mourning",
       "slot": "Arms",
       "from": "froglok ostiary",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Donal's Bracer of Mourning",
       "slot": "Wrist",
       "from": "froglok pickler",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Donal's Gauntlets of Mourning",
       "slot": "Hands",
       "from": "a construct, a cursed hand, Hangnail",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Donal's Leggings of Mourning",
       "slot": "Legs",
       "from": "Venril Sathir",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Donal's Boots of Mourning",
       "slot": "Feet",
       "from": "a drolvarg warlord",
       "zone": "Karnor's Castle",
       "src": "eql"
      }
     ]
    },
    {
     "id": "deepwater",
     "name": "Deepwater Armor",
     "cls": "PAL",
     "items": [
      {
       "n": "Deepwater Helm",
       "slot": "Head",
       "from": "crypt caretaker",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Deepwater Breastplate",
       "slot": "Chest",
       "from": "Trakanon",
       "zone": "The Ruins of Sebilis",
       "src": "eql",
       "loc": "-2133, -679",
       "note": "Trakanon roams; loc is the wiki-documented spot."
      },
      {
       "n": "Deepwater Vambraces",
       "slot": "Arms",
       "from": "Emperor Chottal",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Deepwater Bracer",
       "slot": "Wrist",
       "from": "a sebilite golem, frenzied pox scarab",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Deepwater Gauntlets",
       "slot": "Hands",
       "from": "skeletal scryer",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Deepwater Greaves",
       "slot": "Legs",
       "from": "Venril Sathir",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Deepwater Boots",
       "slot": "Feet",
       "from": "skeletal warlord",
       "zone": "Karnor's Castle",
       "src": "eql"
      }
     ]
    },
    {
     "id": "tolans",
     "name": "Tolan's Darkwood Armor",
     "cls": "RNG",
     "items": [
      {
       "n": "Tolan's Darkwood Helm",
       "slot": "Head",
       "from": "Baron Yosig",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Tolan's Darkwood Breastplate",
       "slot": "Chest",
       "from": "Trakanon",
       "zone": "The Ruins of Sebilis",
       "src": "eql",
       "loc": "-2133, -679",
       "note": "Also Trakanon (triggered). Trakanon roams; loc is the wiki-documented spot."
      },
      {
       "n": "Tolan's Darkwood Vambraces",
       "slot": "Arms",
       "from": "blood of chottal",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Tolan's Darkwood Bracer",
       "slot": "Wrist",
       "from": "Brogg",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Tolan's Darkwood Gauntlets",
       "slot": "Hands",
       "from": "skeletal captain",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Tolan's Darkwood Greaves",
       "slot": "Legs",
       "from": "Venril Sathir, Drusella Sathir",
       "zone": "Karnor's Castle",
       "src": "eql",
       "note": "Wiki lists both droppers in Karnor's."
      },
      {
       "n": "Tolan's Darkwood Boots",
       "slot": "Feet",
       "from": "skeletal caretaker",
       "zone": "Karnor's Castle",
       "src": "eql"
      }
     ]
    },
    {
     "id": "blood-ember",
     "name": "Blood Ember Armor",
     "cls": "SHD",
     "items": [
      {
       "n": "Blood Ember Helm",
       "slot": "Head",
       "from": "sebilite juggernaut",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Blood Ember Breastplate",
       "slot": "Chest",
       "from": "Trakanon",
       "zone": "The Ruins of Sebilis",
       "src": "eql",
       "loc": "-2133, -679",
       "note": "Trakanon roams; loc is the wiki-documented spot."
      },
      {
       "n": "Blood Ember Vambraces",
       "slot": "Arms",
       "from": "skeletal champion / harbinger / baron / duke, spectral revenant",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Blood Ember Bracer",
       "slot": "Wrist",
       "from": "spectral harbinger / duke; Spectral Commander (Trakanon's Teeth)",
       "zone": "The Ruins of Sebilis",
       "src": "eql",
       "note": "Also drops in Trakanon's Teeth."
      },
      {
       "n": "Blood Ember Gauntlets",
       "slot": "Hands",
       "from": "Construct of Sathir",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Blood Ember Greaves",
       "slot": "Legs",
       "from": "Venril Sathir",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Blood Ember Boots",
       "slot": "Feet",
       "from": "Knight of Sathir",
       "zone": "Karnor's Castle",
       "src": "eql"
      }
     ]
    },
    {
     "id": "elder-spiritists",
     "name": "Elder Spiritist's Armor",
     "cls": "DRU",
     "items": [
      {
       "n": "Elder Spiritist's Helm",
       "slot": "Head",
       "from": "Gangrenous Scarab",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Elder Spiritist's Breastplate",
       "slot": "Chest",
       "from": "Trakanon",
       "zone": "The Ruins of Sebilis",
       "src": "eql",
       "loc": "-2133, -679",
       "note": "Trakanon roams; loc is the wiki-documented spot."
      },
      {
       "n": "Elder Spiritist's Vambraces",
       "slot": "Arms",
       "from": "a drolvarg captain / sentry, Hangnail",
       "zone": "Karnor's Castle",
       "src": "eql",
       "note": "Exception: Karnor's, not Sebilis."
      },
      {
       "n": "Elder Spiritist's Bracer",
       "slot": "Wrist",
       "from": "Gruplinort",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Elder Spiritist's Gauntlets",
       "slot": "Hands",
       "from": "Hangnail",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Elder Spiritist's Greaves",
       "slot": "Legs",
       "from": "Venril Sathir",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Elder Spiritist's Boots",
       "slot": "Feet",
       "from": "Mortiferous Protector",
       "zone": "Howling Stones",
       "src": "eql",
       "note": "Exception: Howling Stones (needs Charasis key), not Karnor's."
      }
     ]
    },
    {
     "id": "singing-steel",
     "name": "Singing Steel Armor",
     "cls": "BRD",
     "items": [
      {
       "n": "Singing Steel Helm",
       "slot": "Head",
       "from": "Froggy",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Singing Steel Breastplate",
       "slot": "Chest",
       "from": "Trakanon",
       "zone": "The Ruins of Sebilis",
       "src": "eql",
       "loc": "-2133, -679",
       "note": "Trakanon roams; loc is the wiki-documented spot."
      },
      {
       "n": "Singing Steel Vambraces",
       "slot": "Arms",
       "from": "froglok repairer",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Singing Steel Bracer",
       "slot": "Wrist",
       "from": "froglok armorer",
       "zone": "The Ruins of Sebilis",
       "src": "eql",
       "note": "Sebilis armory."
      },
      {
       "n": "Singing Steel Gauntlets",
       "slot": "Hands",
       "from": "decayed kylong iksar / prisoner / soldier, skeletal watcher / guardian",
       "zone": "Karnor's Castle",
       "src": "eql",
       "note": "Also Skeletal Guardian in Kaesora."
      },
      {
       "n": "Singing Steel Greaves",
       "slot": "Legs",
       "from": "Venril Sathir",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Singing Steel Boots",
       "slot": "Feet",
       "from": "a drolvarg bodyguard / guardian / sentry",
       "zone": "Karnor's Castle",
       "src": "eql"
      }
     ]
    },
    {
     "id": "mrylokars",
     "name": "Mrylokar's Armor",
     "cls": "ROG",
     "items": [
      {
       "n": "Mrylokar's Helm",
       "slot": "Head",
       "from": "froglok armsman",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Mrylokar's Breastplate",
       "slot": "Chest",
       "from": "Trakanon",
       "zone": "The Ruins of Sebilis",
       "src": "eql",
       "loc": "-2133, -679",
       "note": "Also Trakanon (triggered). Trakanon roams; loc is the wiki-documented spot."
      },
      {
       "n": "Mrylokar's Vambraces",
       "slot": "Arms",
       "from": "froglok bartender",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Mrylokar's Bracer",
       "slot": "Wrist",
       "from": "froglok chef",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Mrylokar's Gauntlets",
       "slot": "Hands",
       "from": "Spectral Turnkey",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Mrylokar's Greaves",
       "slot": "Legs",
       "from": "Venril Sathir",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Mrylokar's Boots",
       "slot": "Feet",
       "from": "undead jailer",
       "zone": "Karnor's Castle",
       "src": "eql"
      }
     ]
    },
    {
     "id": "jaundiced-bone",
     "name": "Jaundiced Bone Armor",
     "cls": "SHM",
     "items": [
      {
       "n": "Jaundiced Bone Helm",
       "slot": "Head",
       "from": "an iksar necromancer",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Jaundiced Bone Breastplate",
       "slot": "Chest",
       "from": "Trakanon",
       "zone": "The Ruins of Sebilis",
       "src": "eql",
       "loc": "-2133, -679",
       "note": "Trakanon roams; loc is the wiki-documented spot."
      },
      {
       "n": "Jaundiced Bone Vambraces",
       "slot": "Arms",
       "from": "a necrosis scarab",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Jaundiced Bone Bracer",
       "slot": "Wrist",
       "from": "Arch Duke Iatol",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Jaundiced Bone Gauntlets",
       "slot": "Hands",
       "from": "Sentry of Sathir, construct of Sathir",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Jaundiced Bone Greaves",
       "slot": "Legs",
       "from": "Venril Sathir",
       "zone": "Karnor's Castle",
       "src": "eql"
      },
      {
       "n": "Jaundiced Bone Boots",
       "slot": "Feet",
       "from": "Skeletal Berserker",
       "zone": "Karnor's Castle",
       "src": "eql"
      }
     ]
    },
    {
     "id": "wild-lords",
     "name": "Wild Lord's Armor",
     "cls": "BST",
     "items": [
      {
       "n": "Wild Lord's Crown",
       "slot": "Head",
       "from": "Froggy",
       "zone": "The Ruins of Sebilis",
       "src": "classic",
       "note": "EQL Wiki lists the zone, no mob; mob is classic-sourced."
      },
      {
       "n": "Wild Lord's Tunic",
       "slot": "Chest",
       "from": "Trakanon",
       "zone": "The Ruins of Sebilis",
       "src": "classic",
       "loc": "-2133, -679",
       "note": "Trakanon roams; loc is the wiki-documented spot."
      },
      {
       "n": "Wild Lord's Sleeves",
       "slot": "Arms",
       "from": "Grave Master Zo`lun",
       "zone": "Chardok",
       "src": "classic",
       "note": "EQL Wiki documents no dropper; classic sources say Chardok."
      },
      {
       "n": "Wild Lord's Bracer",
       "slot": "Wrist",
       "from": "froglok armorer",
       "zone": "The Ruins of Sebilis",
       "src": "classic"
      },
      {
       "n": "Wild Lord's Gauntlets",
       "slot": "Hands",
       "from": "spectral turnkey; the Crypt Keeper (Howling Stones)",
       "zone": "Karnor's Castle",
       "src": "classic",
       "note": "Also Howling Stones per classic sources."
      },
      {
       "n": "Wild Lord's Trousers",
       "slot": "Legs",
       "from": "Drusella Sathir",
       "zone": "Karnor's Castle",
       "src": "eql",
       "note": "EQL Wiki lists Drusella only \u2014 classic sources say Venril Sathir. Verify in game."
      },
      {
       "n": "Wild Lord's Sandals",
       "slot": "Feet",
       "from": "Skeletal Captain",
       "zone": "Karnor's Castle",
       "src": "eql"
      }
     ]
    },
    {
     "id": "wrath",
     "name": "Wrath Armor",
     "cls": "BER",
     "items": [
      {
       "n": "Coif of Wrath",
       "slot": "Head",
       "from": "froglok armsman",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Tunic of Wrath",
       "slot": "Chest",
       "from": "Trakanon",
       "zone": "The Ruins of Sebilis",
       "src": "eql",
       "loc": "-2133, -679",
       "note": "Trakanon roams; loc is the wiki-documented spot."
      },
      {
       "n": "Sleeves of Wrath",
       "slot": "Arms",
       "from": "froglok bartender",
       "zone": "The Ruins of Sebilis",
       "src": "classic"
      },
      {
       "n": "Bracer of Wrath",
       "slot": "Wrist",
       "from": "froglok chef",
       "zone": "The Ruins of Sebilis",
       "src": "eql"
      },
      {
       "n": "Gloves of Wrath",
       "slot": "Hands",
       "from": "spectral turnkey; froglok chef (Sebilis)",
       "zone": "Karnor's Castle",
       "src": "classic",
       "note": "Also Sebilis per classic sources."
      },
      {
       "n": "Leggings of Wrath",
       "slot": "Legs",
       "from": "Venril Sathir",
       "zone": "Karnor's Castle",
       "src": "classic"
      },
      {
       "n": "Boots of Wrath",
       "slot": "Feet",
       "from": "Undead Jailer",
       "zone": "Karnor's Castle",
       "src": "eql"
      }
     ]
    }
   ]
  },
  {
   "id": "epics",
   "name": "Class Epic Weapons",
   "points": 10,
   "note": "Quest rewards, not drops \u2014 walkthroughs on the <a href=\"index.html\">Epics page</a>. Page assignment confirmed by the achievement's 16 steps; item names from the EQL Wiki epic list. Druid/SHD spelling differs between wiki and official announcement \u2014 wiki spelling shown.",
   "pages": [
    {
     "id": "bard-epic",
     "name": "Bard Epic",
     "cls": "BRD",
     "items": [
      {
       "n": "Singing Short Sword",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "beastlord-epic",
     "name": "Beastlord Epic",
     "cls": "BST",
     "items": [
      {
       "n": "Claw of the Savage Spirit",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      },
      {
       "n": "Claw of the Savage Spirit",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "berserker-epic",
     "name": "Berserker Epic",
     "cls": "BER",
     "items": [
      {
       "n": "Kerasian Axe of Ire",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "cleric-epic",
     "name": "Cleric Epic",
     "cls": "CLR",
     "items": [
      {
       "n": "Water Sprinkler of Nem Ankh",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "druid-epic",
     "name": "Druid Epic",
     "cls": "DRU",
     "items": [
      {
       "n": "Nature Walkers Scimitar",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "enchanter-epic",
     "name": "Enchanter Epic",
     "cls": "ENC",
     "items": [
      {
       "n": "Staff of the Serpent",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "magician-epic",
     "name": "Magician Epic",
     "cls": "MAG",
     "items": [
      {
       "n": "Orb of Mastery",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "monk-epic",
     "name": "Monk Epic",
     "cls": "MNK",
     "items": [
      {
       "n": "Celestial Fists",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "necromancer-epic",
     "name": "Necromancer Epic",
     "cls": "NEC",
     "items": [
      {
       "n": "Scythe of the Shadowed Soul",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "paladin-epic",
     "name": "Paladin Epic",
     "cls": "PAL",
     "items": [
      {
       "n": "Fiery Defender",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "ranger-epic",
     "name": "Ranger Epic",
     "cls": "RNG",
     "items": [
      {
       "n": "Swiftwind",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      },
      {
       "n": "Earthcaller",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "rogue-epic",
     "name": "Rogue Epic",
     "cls": "ROG",
     "items": [
      {
       "n": "Ragebringer",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "shadow-knight-epic",
     "name": "Shadow Knight Epic",
     "cls": "SHD",
     "items": [
      {
       "n": "Innoruuk's Curse",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "shaman-epic",
     "name": "Shaman Epic",
     "cls": "SHM",
     "items": [
      {
       "n": "Spear of Fate",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "warrior-epic",
     "name": "Warrior Epic",
     "cls": "WAR",
     "items": [
      {
       "n": "Jagged Blade of War",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      },
      {
       "n": "Blade of Strategy",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      },
      {
       "n": "Blade of Tactics",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    },
    {
     "id": "wizard-epic",
     "name": "Wizard Epic",
     "cls": "WIZ",
     "items": [
      {
       "n": "Staff of the Four",
       "slot": "Epic weapon",
       "from": "Epic quest reward",
       "zone": "",
       "src": "quest"
      }
     ]
    }
   ]
  }
 ]
};
