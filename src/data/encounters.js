export const STARTING_CREW = 600

export const ENCOUNTER_ORDER = [
  'departure', 'aeolus', 'lotus',
  'cyclops_approach', 'cyclops_cave',
  'laestrygonians', 'circe_arrival', 'circe_hall',
  'hades', 'sirens', 'scylla',
  'helios', 'calypso', 'ithaca', 'suitors',
]

export const nodes = {
  departure: {
    act: 'Prologue',
    title: 'The Shores of Troy',
    text: 'Ten years of war are over. Troy burns on the horizon as your fleet of twelve ships prepares to sail. Six hundred men look to you — their king, their captain. How do you address them before the long journey home?',
    theme: 'Leadership',
    choices: [
      { label: 'Speak of glory — remind them of what they have won', crewDelta: 10, nextId: 'aeolus' },
      { label: 'Speak of home — remind them of who awaits them', crewDelta: 20, nextId: 'aeolus' },
      { label: 'Stay silent — a good captain leads by example', crewDelta: -10, nextId: 'aeolus' },
    ],
  },

  aeolus: {
    act: 'Act I',
    title: 'The Island of Winds',
    text: 'Aeolus, keeper of the winds, hosts your fleet for a month with feasting and song. On the day of departure he presses a leather bag into your hands — all dangerous winds bound inside, leaving only the West Wind to carry you home. The bag pulses with barely contained power.',
    theme: 'Trust and Temptation',
    choices: [
      { label: 'Guard the bag yourself, sleeping in short shifts', crewDelta: 0, nextId: 'lotus' },
      { label: 'Trust your crew — store it in the hold', crewDelta: -80, nextId: 'lotus' },
      { label: 'Ask Aeolus exactly what is inside before accepting', crewDelta: -5, nextId: 'lotus' },
    ],
  },

  lotus: {
    act: 'Act I',
    title: 'The Lotus Eaters',
    text: 'A strange island. The people here are gentle and offer your men a meal of lotus blossoms. Those who eat forget everything — Troy, Ithaca, wives and children. Three of your men sit smiling on the sand, showing no wish to ever leave.',
    theme: 'Duty vs. Temptation',
    choices: [
      { label: 'Drag the three men to the ships by force and sail at once', crewDelta: -10, nextId: 'cyclops_approach' },
      { label: 'Allow more crewmen to eat — it seems peaceful enough', crewDelta: -55, nextId: 'cyclops_approach' },
      { label: 'Eat sparingly yourself to understand, then order departure', crewDelta: -30, nextId: 'cyclops_approach' },
    ],
  },

  cyclops_approach: {
    act: 'Act II',
    title: 'The Island of the Cyclops',
    text: 'A lush island. Across a narrow strait, smoke curls from caves high on a cliff. Wild goats roam freely. Your men urge you to raid the provisions and sail on. But something — pride, or curiosity — draws you toward the caves.',
    theme: 'Caution vs. Curiosity',
    choices: [
      { label: 'Enter the largest cave to meet its inhabitant', crewDelta: 0, nextId: 'cyclops_cave' },
      { label: 'Take the wild goats and wine, and sail immediately', crewDelta: 20, nextId: 'laestrygonians' },
      { label: 'Send a scouting party of three while the fleet waits', crewDelta: -15, nextId: 'cyclops_cave' },
    ],
  },

  cyclops_cave: {
    act: 'Act II',
    title: 'Polyphemus, Son of Poseidon',
    text: 'Polyphemus returns at dusk and seals the cave with a boulder no twenty men could shift. He snatches two of your men and eats them for supper. He will eat two more at breakfast. You have one night. Your sword would kill him, but a dead Cyclops cannot move the boulder.',
    theme: 'Cunning vs. Strength',
    choices: [
      { label: 'Offer him wine and tell him your name is Nobody — then blind him', crewDelta: -20, nextId: 'laestrygonians' },
      { label: 'Rush him while he sleeps — strength against strength', crewDelta: -110, nextId: 'laestrygonians' },
      { label: 'Wait and look for another way out — patience is a weapon', crewDelta: -40, nextId: 'laestrygonians' },
    ],
  },

  laestrygonians: {
    act: 'Act II',
    title: 'The Laestrygonians',
    text: 'A calm harbor — almost all your ships sail in. But the Laestrygonians are giants. They hurl boulders from the clifftops, smashing ships like crockery. The sea runs red. Only the ships that anchored outside the harbor mouth have any hope of survival.',
    theme: 'Quick Decisions',
    choices: [
      { label: 'Cut the anchor lines and row with every last ounce of strength', crewDelta: -140, nextId: 'circe_arrival' },
      { label: 'Turn back into the harbor to rescue survivors', crewDelta: -210, nextId: 'circe_arrival' },
      { label: 'Use the confusion to slip past the giants along the far cliff wall', crewDelta: -75, nextId: 'circe_arrival' },
    ],
  },

  circe_arrival: {
    act: 'Act III',
    title: "Circe's Island",
    text: 'Aeaea. A scouting party has not returned. You find Circe\'s hall — she turned your men into pigs. She is beautiful and calm, pouring wine across a table she has set just for you. Hermes gave you a protective herb, but you will need wits as much as magic.',
    theme: 'Wisdom and Negotiation',
    choices: [
      { label: 'Draw your sword and threaten her until she restores your men', crewDelta: 10, nextId: 'circe_hall' },
      { label: 'Accept her wine — trust the protection Hermes gave you', crewDelta: -5, nextId: 'circe_hall' },
      { label: 'Refuse the wine and demand to negotiate as equals', crewDelta: 15, nextId: 'circe_hall' },
    ],
  },

  circe_hall: {
    act: 'Act III',
    title: 'A Year on Aeaea',
    text: "Circe has restored your men. She offers shelter, feasting, and rest for as long as you wish. Your crew begins to recover. But a year passes like a dream, and one evening your men gather and speak the word none of you have said aloud in months: home.",
    theme: 'Comfort vs. Purpose',
    choices: [
      { label: "Accept the full year — your men need this, and Circe's knowledge is priceless", crewDelta: 35, nextId: 'hades' },
      { label: 'Leave the moment your crew has eaten and slept — every hour matters', crewDelta: -15, nextId: 'hades' },
      { label: 'Stay one month, then ask Circe for guidance and set sail', crewDelta: 10, nextId: 'hades' },
    ],
  },

  hades: {
    act: 'Act III',
    title: 'The Land of the Dead',
    text: "Circe has told you the truth: before you can reach home, you must descend to the Underworld and consult the prophet Tiresias. You stand at the edge of the pit. The shades of the dead press in — soldiers from Troy, old companions. And then you see your mother.",
    theme: 'Grief and Resolve',
    choices: [
      { label: 'Hold the line — only Tiresias may drink until his prophecy is complete', crewDelta: 0, nextId: 'sirens' },
      { label: "Let your mother speak first — you cannot turn away from her", crewDelta: -10, nextId: 'sirens' },
      { label: 'Question every shade you recognize before the pit runs dry', crewDelta: -5, nextId: 'sirens' },
    ],
  },

  sirens: {
    act: 'Act IV',
    title: 'The Sirens',
    text: 'The sea goes glassy and windless. Then the singing begins — voices of impossible beauty, promising knowledge of everything that ever was or will be. Your helmsman, without realizing it, has begun to turn the ship toward the sound.',
    theme: 'Temptation and Control',
    choices: [
      { label: "Plug every man's ears with wax and lash yourself to the mast", crewDelta: 0, nextId: 'scylla' },
      { label: "Plug only the crew's ears — let yourself hear, bound to the mast", crewDelta: -5, nextId: 'scylla' },
      { label: 'Order the crew to row faster with their eyes shut and ears covered', crewDelta: -25, nextId: 'scylla' },
    ],
  },

  scylla: {
    act: 'Act IV',
    title: 'Scylla and Charybdis',
    text: 'The strait narrows. To port: Charybdis, a whirlpool that swallows ships whole, three times a day. To starboard: Scylla, six heads on long necks, guaranteed to take exactly six men — no more, no fewer. Tiresias warned you this moment was coming.',
    theme: 'Accepting Loss',
    choices: [
      { label: 'Sail close to Scylla — lose six, but save the ship and the rest', crewDelta: -6, nextId: 'helios' },
      { label: 'Attempt the center — time Charybdis between its cycles', crewDelta: -120, nextId: 'helios' },
      { label: "Arm yourself and the best fighters — if Scylla strikes, you'll strike back", crewDelta: -30, nextId: 'helios' },
    ],
  },

  helios: {
    act: 'Act IV',
    title: "The Cattle of the Sun",
    text: "Thrinakia — Tiresias was absolutely clear: do not touch the cattle of Helios. But storms pin you on the island for a month. Your supplies are gone. Your men's faces are gaunt. The cattle graze peacefully, fat and golden, just beyond the tree line.",
    theme: 'Discipline and Consequence',
    choices: [
      { label: 'Hold firm — fish, birds, roots, anything but the sacred cattle', crewDelta: -20, nextId: 'calypso' },
      { label: "Permit the men to eat — you cannot watch them starve", crewDelta: -350, nextId: 'calypso' },
      { label: 'Offer prayers to Helios and vow a temple — perhaps he will relent', crewDelta: -40, nextId: 'calypso' },
    ],
  },

  calypso: {
    act: 'Act V',
    title: "Calypso's Island",
    text: "You alone washed ashore on Ogygia. The nymph Calypso has kept you here for seven years, offering you immortality — eternal life, eternal youth, freedom from loss. Today, Hermes arrives with a message: Zeus commands your release. Calypso weeps.",
    theme: 'Mortality and Meaning',
    choices: [
      { label: "Accept immortality — nothing that awaits at home compares to this", crewDelta: 0, nextId: 'ithaca' },
      { label: "Build the raft yourself and leave at dawn — you choose Ithaca", crewDelta: 0, nextId: 'ithaca' },
      { label: "Ask Calypso to teach you everything she knows before you leave", crewDelta: 0, nextId: 'ithaca' },
    ],
  },

  ithaca: {
    act: 'Act V',
    title: 'The Return',
    text: "After twenty years, you recognize the harbor. Athena disguises you as an old beggar. The palace is overrun by suitors — over a hundred young lords who have eaten your stores for years, courted your wife Penelope, and assumed you are dead. Your son Telemachus does not know his own father.",
    theme: 'Identity and Patience',
    choices: [
      { label: "Walk into your own hall and declare yourself — these are your halls", crewDelta: -30, nextId: 'suitors' },
      { label: "Stay disguised, observe the suitors, and find your loyal allies", crewDelta: 30, nextId: 'suitors' },
      { label: "Reveal yourself to Telemachus alone and plan the reckoning together", crewDelta: 20, nextId: 'suitors' },
    ],
  },

  suitors: {
    act: 'Finale',
    title: 'The Trial of the Bow',
    text: "Penelope announces a contest: string Odysseus's great bow and shoot an arrow through twelve axe-heads in a row. The suitors fail, one by one, unable even to bend the bow. The beggar in the corner asks to try. Antinous laughs. The doors are sealed. You reach for the bow.",
    theme: 'Justice and Homecoming',
    choices: [
      { label: "String it, shoot through the axes, then turn the bow on the suitors", crewDelta: 0, nextId: 'ending' },
      { label: "Appeal once to the suitors' honor — offer mercy before the slaughter", crewDelta: 0, nextId: 'ending' },
      { label: "Signal Telemachus to move first, then string the bow and fire", crewDelta: 0, nextId: 'ending' },
    ],
  },
}

export const endings = {
  A: {
    title: 'The Triumphant Return',
    text: 'You guided your men across the wine-dark sea with wisdom and perseverance. Ithaca opens its arms to its king. The halls ring with reunion. The dead are mourned, the living celebrated. Your name will be told for a thousand years.',
  },
  B: {
    title: 'The Hollow Victory',
    text: 'You made it home — but at what cost. You will never stop counting the faces of those who left Troy with you and did not see Ithaca again. The mission is complete. The guilt is lifelong.',
  },
  C: {
    title: 'The Lone Survivor',
    text: 'You limp home alone, or with only a handful of men, carrying the weight of every choice you made. You survived when so many did not. Whether that is glory or punishment, only you can decide.',
  },
}

export function pickEnding(crew) {
  if (crew >= 200) return 'A'
  if (crew >= 50) return 'B'
  return 'C'
}
