export const modules = [
  { code: "01", name: "Power", detail: "2.4 MW / solar rim", note: "Solar arrays chase the long, low sunlight at the lunar south pole. On the Moon, every watt is life support." },
  { code: "02", name: "Water", detail: "18.6 t / ice reserve", note: "Water is drinking supply, radiation shielding, oxygen feedstock, and propellant potential — if it can be accessed and processed." },
  { code: "03", name: "Shelter", detail: "6 crew / pressure-safe", note: "A habitat is less a house than a survival machine: pressure, heat rejection, air renewal, sleep, repair, and a door between people and vacuum." },
  { code: "04", name: "Signal", detail: "99.98% / relay link", note: "Surface crews need navigation and reliable links to orbit and Earth. A base without a signal is just a very expensive campout." },
];

export const notes = [["A", "The lunar south pole holds shadows that may preserve water ice.", "NASA / Moon to Mars"], ["B", "Gateway is a small outpost supporting surface missions and science in lunar orbit.", "NASA / Gateway"], ["C", "The goal is a sustained presence on and around the Moon — not a one-off visit.", "NASA / Artemis IV"]] as const;

export const missions = [
  { number: "I", name: "Artemis I", status: "COMPLETE · 2022", tone: "bg-cream/10", detail: "Uncrewed Orion flight test. Proved the capsule’s deep-space systems and returned from a lunar-distance mission." },
  { number: "II", name: "Artemis II", status: "COMPLETE · APR 2026", tone: "bg-acid text-ink", detail: "Four astronauts flew Orion around the Moon and back on the first crewed Artemis test flight." },
  { number: "III", name: "Artemis III", status: "IN DEVELOPMENT · 2027", tone: "bg-rust", detail: "NASA currently describes this as an in-space test mission for landers, life support, communications, propulsion, and new moonwalking suits." },
  { number: "IV", name: "Artemis IV", status: "PLANNED · 2028", tone: "bg-cream text-ink", detail: "Gateway’s Lunar I-Hab is delivered; crew enter the lunar station and two astronauts are planned to conduct a South Pole surface expedition." },
];

export const baseLayers = [["01", "Gateway", "A lunar-orbit waypoint", "A small international station in near-rectilinear halo orbit. It is designed to support crew, visiting spacecraft, science payloads, and surface sorties — not to be a moonbase itself."], ["02", "Cargo landers", "Bring before people", "NASA’s evolving architecture includes a lunar surface cargo lander: the freight layer needed to deliver equipment, experiments, spares, and eventually habitation hardware."], ["03", "Surface habitat", "Live longer, work farther", "An initial lunar surface habitat is an architecture element under development. The exact hardware, location, crew duration, and schedule are not finalized."], ["04", "Mobility + comms", "Make distance usable", "Rovers, surface-to-surface links, relay satellites, and ground stations turn isolated landings into a connected operating zone."]] as const;

export const cargo = [{ icon: "☀", name: "Solar sail", mass: 24, note: "A fold-out field of power for the bright ridge." }, { icon: "◒", name: "Water loop", mass: 18, note: "A tiny closed circuit for the thing we always need." }, { icon: "⌂", name: "Sleep pod", mass: 42, note: "One quiet, pressurized place to be off-duty." }, { icon: "⌁", name: "Seed archive", mass: 8, note: "A future garden in an extremely small suitcase." }, { icon: "◉", name: "Disco ball", mass: 3, note: "Mission control says no. The crew says morale." }, { icon: "✦", name: "Field radio", mass: 11, note: "For weather, science, and exactly one bad playlist." }];

export const transmissions = ["SOUTH POLE CALLING: bring extra socks. Dust gets everywhere.", "ORBITAL MEMO: the Moon is 4.5 billion years old and still has no reception bars.", "FIELD NOTE: daylight is a resource. Shadow is also a resource. Weird neighborhood.", "CREW CHANNEL: someone labeled the coffee maker 'critical infrastructure.' Correct.", "RIM STATUS: solar panels awake. Human optimism stubbornly nominal."];

export const agcSnippet = `P31              TC       P20FLGON
                 CAF      V06N33      # TIG
                 TC       VNPOOH
                 TC       INTPRET
                 CLEAR    DLOAD
                          UPDATFLG
                          TIG
                 STCALL   TDEC1       # INTEGRATE STATE VECTORS TO TIG
                          LEMPREC
                 VLOAD    SETPD`;
