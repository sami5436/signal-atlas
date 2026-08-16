"use client";

import { useEffect, useRef, useState } from "react";
import { agcSnippet, baseLayers, cargo, missions, modules, notes, transmissions } from "../data/atlas";
import { AtlasHeader } from "../components/atlas/AtlasHeader";
import { MoonHero } from "../components/atlas/MoonHero";

/*const modules = [
  { code: "01", name: "Power", detail: "2.4 MW / solar rim", note: "Solar arrays chase the long, low sunlight at the lunar south pole. On the Moon, every watt is life support.", active: true },
  { code: "02", name: "Water", detail: "18.6 t / ice reserve", note: "Water is drinking supply, radiation shielding, oxygen feedstock, and propellant potential — if it can be accessed and processed.", active: false },
  { code: "03", name: "Shelter", detail: "6 crew / pressure-safe", note: "A habitat is less a house than a survival machine: pressure, heat rejection, air renewal, sleep, repair, and a door between people and vacuum.", active: false },
  { code: "04", name: "Signal", detail: "99.98% / relay link", note: "Surface crews need navigation and reliable links to orbit and Earth. A base without a signal is just a very expensive campout.", active: false },
];

const notes = [
  ["A", "The lunar south pole holds shadows that may preserve water ice.", "NASA / Moon to Mars"],
  ["B", "Gateway is a small outpost supporting surface missions and science in lunar orbit.", "NASA / Gateway"],
  ["C", "The goal is a sustained presence on and around the Moon — not a one-off visit.", "NASA / Artemis IV"],
];

const missions = [
  { number: "I", name: "Artemis I", status: "COMPLETE · 2022", tone: "bg-cream/10", detail: "Uncrewed Orion flight test. Proved the capsule’s deep-space systems and returned from a lunar-distance mission." },
  { number: "II", name: "Artemis II", status: "COMPLETE · APR 2026", tone: "bg-acid text-ink", detail: "Four astronauts flew Orion around the Moon and back on the first crewed Artemis test flight." },
  { number: "III", name: "Artemis III", status: "IN DEVELOPMENT · 2027", tone: "bg-rust", detail: "NASA currently describes this as an in-space test mission for landers, life support, communications, propulsion, and new moonwalking suits." },
  { number: "IV", name: "Artemis IV", status: "PLANNED · 2028", tone: "bg-cream text-ink", detail: "Gateway’s Lunar I-Hab is delivered; crew enter the lunar station and two astronauts are planned to conduct a South Pole surface expedition." },
];

const baseLayers = [
  ["01", "Gateway", "A lunar-orbit waypoint", "A small international station in near-rectilinear halo orbit. It is designed to support crew, visiting spacecraft, science payloads, and surface sorties — not to be a moonbase itself."],
  ["02", "Cargo landers", "Bring before people", "NASA’s evolving architecture includes a lunar surface cargo lander: the freight layer needed to deliver equipment, experiments, spares, and eventually habitation hardware."],
  ["03", "Surface habitat", "Live longer, work farther", "An initial lunar surface habitat is an architecture element under development. The exact hardware, location, crew duration, and schedule are not finalized."],
  ["04", "Mobility + comms", "Make distance usable", "Rovers, surface-to-surface links, relay satellites, and ground stations turn isolated landings into a connected operating zone."],
];

const cargo = [
  { icon: "☀", name: "Solar sail", mass: 24, note: "A fold-out field of power for the bright ridge." },
  { icon: "◒", name: "Water loop", mass: 18, note: "A tiny closed circuit for the thing we always need." },
  { icon: "⌂", name: "Sleep pod", mass: 42, note: "One quiet, pressurized place to be off-duty." },
  { icon: "⌁", name: "Seed archive", mass: 8, note: "A future garden in an extremely small suitcase." },
  { icon: "◉", name: "Disco ball", mass: 3, note: "Mission control says no. The crew says morale." },
  { icon: "✦", name: "Field radio", mass: 11, note: "For weather, science, and exactly one bad playlist." },
];

const transmissions = [
  "SOUTH POLE CALLING: bring extra socks. Dust gets everywhere.",
  "ORBITAL MEMO: the Moon is 4.5 billion years old and still has no reception bars.",
  "FIELD NOTE: daylight is a resource. Shadow is also a resource. Weird neighborhood.",
  "CREW CHANNEL: someone labeled the coffee maker 'critical infrastructure.' Correct.",
  "RIM STATUS: solar panels awake. Human optimism stubbornly nominal.",
];

const agcSnippet = `P31              TC       P20FLGON
                 CAF      V06N33      # TIG
                 TC       VNPOOH
                 TC       INTPRET
                 CLEAR    DLOAD
                          UPDATFLG
                          TIG
                 STCALL   TDEC1       # INTEGRATE STATE VECTORS TO TIG
                          LEMPREC
                 VLOAD    SETPD`;
*/

export default function Home() {
  const [activeModule, setActiveModule] = useState(0);
  const [mode, setMode] = useState<"today" | "future">("today");
  const [manifest, setManifest] = useState<number[]>([0, 1]);
  const [transmission, setTransmission] = useState(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [showHamilton, setShowHamilton] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const manifestMass = manifest.reduce((total, index) => total + cargo[index].mass, 0);
  const toggleCargo = (index: number) => setManifest((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.22;
    void audio.play().then(() => setIsAudioPlaying(true)).catch(() => setIsAudioPlaying(false));
  }, []);
  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setIsAudioPlaying(true);
      } catch {
        setIsAudioPlaying(false);
      }
    } else {
      audio.pause();
      setIsAudioPlaying(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-ink text-cream selection:bg-acid selection:text-ink">
      <audio ref={audioRef} autoPlay loop preload="auto" onPlay={() => setIsAudioPlaying(true)} onPause={() => setIsAudioPlaying(false)} src="https://www.nasa.gov/wp-content/uploads/2015/01/590333main_ringtone_eagleHasLanded_extended.mp3" />
      <div className="grain" />
      {showHamilton && <div role="dialog" aria-modal="true" aria-labelledby="hamilton-title" onClick={() => setShowHamilton(false)} className="fixed inset-0 z-40 grid overflow-y-auto bg-ink/90 p-4 backdrop-blur-sm sm:p-8"><div onClick={(event) => event.stopPropagation()} className="relative m-auto w-full max-w-5xl border border-cream/25 bg-cream text-ink shadow-[14px_14px_0_#deff28] md:grid md:grid-cols-[.82fr_1.18fr]"><button onClick={() => setShowHamilton(false)} className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-ink/30 bg-cream text-lg transition hover:bg-acid" aria-label="Close Margaret Hamilton fun fact">×</button><figure className="relative min-h-[310px] overflow-hidden bg-[#bab4a6] md:min-h-full"><img src="/margaret-hamilton.jpg" alt="Margaret Hamilton standing beside a towering stack of Apollo software listings" className="absolute inset-0 h-full w-full object-cover grayscale contrast-125" /><figcaption className="absolute bottom-0 left-0 right-0 bg-ink/85 p-4 text-[9px] font-bold tracking-[.13em] text-cream/75">MARGARET HAMILTON WITH APOLLO CODE LISTINGS · MIT, 1969</figcaption></figure><div className="p-6 sm:p-9"><p className="text-[10px] font-bold tracking-[.2em] text-rust">FUN FACT / THE CODE STACK</p><h2 id="hamilton-title" className="mt-3 font-display text-5xl leading-[.84] tracking-[-.06em] sm:text-6xl">THAT&apos;S NOT<br /><i className="font-serif font-normal">a bookshelf.</i></h2><p className="mt-6 max-w-xl text-sm leading-6 text-ink/70">Margaret Hamilton led MIT&apos;s Software Engineering Division, whose team developed the Apollo guidance software. The stack beside her is a physical listing of the team&apos;s onboard flight software — a brilliant reminder that the Moon landing had a codebase.</p><p className="mt-3 text-xs leading-5 text-ink/55">NASA credits Hamilton with helping popularize the term “software engineering.” She led the work; the code was created by a large team.</p><div className="mt-7 border-t border-ink/20 pt-5"><div className="flex items-center justify-between gap-3"><p className="font-mono text-[10px] text-rust">AGC / LUMINARY 99 / P31</p><button onClick={() => setShowCode((current) => !current)} aria-expanded={showCode} className="rounded-full border border-ink/30 px-3 py-2 text-[9px] font-bold tracking-[.12em] transition hover:border-rust hover:text-rust">{showCode ? "HIDE CODE" : "VIEW CODE"}</button></div>{showCode && <><pre className="mt-4 overflow-x-auto border-l-2 border-rust bg-ink p-4 font-mono text-[10px] leading-5 text-cream sm:text-[11px]">{agcSnippet}</pre><p className="mt-4 border-l-2 border-acid pl-3 text-xs leading-5 text-ink/65"><strong className="font-bold text-ink">Plain English:</strong> this routine begins setting up a planned burn. It pulls in the ignition time (TIG), updates the lunar module&apos;s current state, and calculates where the craft should be when its engine fires — the math needed to aim a maneuver.</p></>}</div><div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-[10px] font-bold tracking-[.12em]"><a href="https://science.nasa.gov/people/margaret-hamilton/" target="_blank" rel="noreferrer" className="text-rust hover:underline">NASA PROFILE ↗</a><a href="https://www.ibiblio.org/apollo/listings/LUM99R2/LAMBERT_AIMPOINT_GUIDANCE.agc.html" target="_blank" rel="noreferrer" className="text-rust hover:underline">FULL CODE LISTING ↗</a></div></div></div></div>}
      <button onClick={toggleAudio} aria-pressed={isAudioPlaying} className={`fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-30 flex items-center gap-3 rounded-full border px-4 py-3 text-[9px] font-bold tracking-[.15em] shadow-2xl backdrop-blur transition md:bottom-7 md:right-7 ${isAudioPlaying ? "border-acid bg-acid text-ink" : "border-cream/30 bg-ink/90 text-cream hover:border-acid hover:text-acid"}`}>
        <span className="relative flex h-4 w-4 items-end justify-center gap-[2px]" aria-hidden="true"><i className={`w-[2px] bg-current ${isAudioPlaying ? "audio-bar-1" : "h-1"}`} /><i className={`w-[2px] bg-current ${isAudioPlaying ? "audio-bar-2" : "h-3"}`} /><i className={`w-[2px] bg-current ${isAudioPlaying ? "audio-bar-3" : "h-2"}`} /></span>
        <span className="sm:hidden">{isAudioPlaying ? "APOLLO / ON" : "ENABLE AUDIO"}</span><span className="hidden sm:inline">{isAudioPlaying ? "APOLLO 11 LOOP / ON" : "ENABLE MISSION CONTROL"}</span>
      </button>
      {/*<header className="relative z-10 flex items-center justify-between border-b border-cream/20 px-4 py-4 sm:px-5 md:px-9">
        <a className="group flex items-center gap-3" href="#top" aria-label="Signal Atlas home">
          <span className="relative grid h-9 w-9 place-items-center rounded-full border border-acid text-[10px] font-bold text-acid">
            SA<span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-acid" />
          </span>
          <span className="font-display text-base tracking-[0.05em] sm:text-lg">SIGNAL ATLAS</span>
        </a>
        <div className="hidden items-center gap-8 text-[10px] font-bold tracking-[0.18em] text-cream/65 md:flex">
          <a className="hover:text-acid" href="#site">SITE FILE</a>
          <a className="hover:text-acid" href="#missions">MISSIONS</a>
          <a className="hover:text-acid" href="#timeline">TIMELINE</a>
          <a className="hover:text-acid" href="#playground">PLAYGROUND</a>
          <a className="hover:text-acid" href="#field-notes">FIELD NOTES</a>
        </div>
        <div className="flex items-center gap-2"><details className="relative md:hidden"><summary className="grid h-8 w-8 cursor-pointer list-none place-items-center rounded-full border border-cream/30 text-cream transition hover:border-acid hover:text-acid [&::-webkit-details-marker]:hidden" aria-label="Open site navigation"><span className="text-base leading-none">+</span></summary><nav className="absolute right-0 top-11 w-48 border border-cream/25 bg-ink p-2 shadow-2xl"><p className="px-3 py-2 text-[8px] font-bold tracking-[.18em] text-acid">SITE NAVIGATION</p>{[["SITE FILE", "#site"], ["MISSIONS", "#missions"], ["TIMELINE", "#timeline"], ["PLAYGROUND", "#playground"], ["FIELD NOTES", "#field-notes"]].map(([label, href]) => <a key={href} href={href} className="block px-3 py-2 text-[10px] font-bold tracking-[.14em] text-cream/70 hover:bg-cream hover:text-ink">{label}</a>)}</nav></details><button onClick={() => setMode(mode === "today" ? "future" : "today")} className="rounded-full border border-cream/30 px-3 py-2 text-[8px] font-bold tracking-[0.12em] transition hover:border-acid hover:text-acid sm:text-[9px] sm:tracking-[0.14em]">
          {mode === "today" ? "2030 SCENARIO" : "PRESENT DAY"}
        </button></div>
      </header>

      <section id="top" className="relative mx-auto grid max-w-[1500px] px-5 pb-16 pt-10 md:grid-cols-[1fr_1.3fr] md:px-9 md:pt-16">
        <div className="relative z-[1] flex flex-col justify-between pb-10 md:pb-0">
          <div>
            <p className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[0.22em] text-acid"><span className="h-px w-8 bg-acid" />ARTEMIS / FIELD GUIDE 01</p>
            <h1 className="max-w-xl font-display text-[clamp(4.1rem,9vw,8.5rem)] leading-[.78] tracking-[-.065em] text-cream">
              MOON<br /><i className="font-serif font-normal tracking-[-.1em] text-dust">IS NOT</i><br />A PLACE.
            </h1>
          </div>
          <div><p className="mt-10 max-w-xs border-l border-acid pl-4 text-sm leading-6 text-cream/75">It&apos;s a systems problem, a permanent night, and the most interesting neighborhood we&apos;ve ever tried to inhabit.</p><button onClick={() => setShowHamilton(true)} className="mt-6 rounded-full border border-acid px-4 py-3 text-[10px] font-bold tracking-[.15em] text-acid transition hover:bg-acid hover:text-ink">CLICK HERE: FUN FACT +</button></div>
        </div>

        <div className="relative min-h-[400px] md:min-h-[570px]">
          <div className="moon-orbit absolute left-[8%] top-[5%] aspect-square w-[84%] rounded-full border border-dashed border-cream/25" />
          <div className="moon-shadow absolute left-[16%] top-[12%] aspect-square w-[68%] rounded-full bg-moon" />
          <div className="moon absolute left-[16%] top-[12%] aspect-square w-[68%] rounded-full" />
          <div className="absolute left-[5%] top-[10%] border border-acid bg-ink px-4 py-3 text-acid shadow-[5px_5px_0_#deff28]"><p className="text-[9px] font-bold tracking-[.2em] text-cream/60">LUNAR SURFACE SITE</p><p className="mt-1 font-display text-2xl leading-none tracking-[.04em]">01 — SOUTH POLE</p></div>
          <span className="absolute bottom-[14%] right-[1%] max-w-[145px] text-[10px] leading-4 tracking-[.1em] text-cream/70">THE FIRST HUMAN ZIP CODE OUTSIDE EARTH</span>
          <div className="absolute right-[13%] top-[7%] h-3 w-3 rounded-full bg-acid shadow-[0_0_20px_7px_rgba(222,255,40,.3)]" />
        </div>
      </section>*/}
      <AtlasHeader mode={mode} onToggleMode={() => setMode(mode === "today" ? "future" : "today")} />
      <MoonHero onOpenFunFact={() => setShowHamilton(true)} />

      <section id="missions" className="border-y border-cream/20 bg-[#1a1a17] px-5 py-16 md:px-9 md:py-24">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid gap-8 md:grid-cols-[.85fr_1.15fr] md:items-end">
            <div><p className="text-[10px] font-bold tracking-[.2em] text-acid">THE ACTUAL FLIGHT RECORD</p><h2 className="mt-3 font-display text-5xl leading-[.86] tracking-[-.06em] md:text-7xl">ARTEMIS IS<br />A <i className="font-serif font-normal">ladder,</i><br />NOT A LEAP.</h2></div>
            <p className="max-w-lg border-l border-cream/25 pl-5 text-sm leading-6 text-cream/70">Each mission attempts a different piece of the lunar operating system: test the spacecraft, prove crewed deep-space operations, validate the landing stack, then assemble an orbiting waypoint and return to the surface. Dates below reflect NASA’s public updates as of August 2026.</p>
          </div>
          <div className="mt-12 grid border-l border-t border-cream/20 sm:grid-cols-2 lg:grid-cols-4">{missions.map((mission) => <article key={mission.number} className="group min-h-[285px] border-b border-r border-cream/20 p-5 transition hover:bg-cream hover:text-ink md:p-6"><div className="flex items-start justify-between"><span className="font-display text-6xl leading-none tracking-[-.07em]">{mission.number}</span><span className={`rounded-full px-2 py-1 text-[8px] font-bold tracking-[.12em] ${mission.tone}`}>{mission.status}</span></div><h3 className="mt-14 font-display text-3xl tracking-[-.04em]">{mission.name}</h3><p className="mt-3 text-sm leading-5 opacity-65">{mission.detail}</p></article>)}</div>
        </div>
      </section>

      <section id="site" className="relative border-y border-cream/20 bg-cream text-ink">
        <div className="flex flex-col border-b border-ink/20 px-5 py-6 md:flex-row md:items-end md:justify-between md:px-9">
          <div><p className="text-[10px] font-bold tracking-[.2em] text-rust">SITE FILE / SHACKLETON RIDGE</p><h2 className="mt-2 font-display text-4xl tracking-[-.05em] md:text-6xl">A BASE THAT BREATHES.</h2></div>
          <p className="mt-4 max-w-sm text-sm leading-5 text-ink/65">Not a promised settlement: a readable map of the real building blocks NASA is developing for a sustained lunar presence.</p>
        </div>
        <div className="grid md:grid-cols-[.85fr_1.15fr]">
          <div className="relative min-h-[420px] overflow-hidden border-b border-ink/20 bg-rust p-6 text-cream md:border-b-0 md:border-r md:p-9">
            <div className="absolute -bottom-20 -left-16 h-80 w-80 rounded-full border-[45px] border-cream/15" />
            <div className="relative flex h-full flex-col justify-between">
              <span className="font-display text-[10rem] leading-none tracking-[-.11em]">{modules[activeModule].code}</span>
              <div><p className="text-[10px] font-bold tracking-[.2em] text-cream/60">ACTIVE SYSTEM</p><p className="mt-1 font-display text-5xl">{modules[activeModule].name}</p><p className="mt-2 text-sm text-cream/70">{modules[activeModule].detail}</p><p className="mt-5 max-w-sm border-t border-cream/25 pt-4 text-xs leading-5 text-cream/75">{modules[activeModule].note}</p></div>
            </div>
          </div>
          <div className="p-5 md:p-9">
            <p className="mb-5 text-[10px] font-bold tracking-[.18em] text-ink/50">SELECT A LIFE-SUPPORT LAYER</p>
            <div className="divide-y divide-ink/15">
              {modules.map((module, index) => <button key={module.code} aria-pressed={activeModule === index} onClick={() => setActiveModule(index)} className={`group flex w-full items-center justify-between py-5 text-left transition ${activeModule === index ? "text-rust" : "hover:pl-3"}`}>
                <span className="flex items-center gap-5"><span className="font-mono text-xs">{module.code}</span><span className="font-display text-3xl tracking-[-.04em]">{module.name}</span></span><span className={`h-3 w-3 rounded-full border border-current ${activeModule === index ? "bg-rust" : ""}`} />
              </button>)}
            </div>
            <div className="mt-9 flex items-center gap-4 border-t border-ink/20 pt-5 text-[11px] leading-4 text-ink/60"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-acid font-bold text-ink">!</span>Click a layer to read its field note. Every module has one job: make tomorrow less impossible.</div>
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 py-16 text-ink md:px-9 md:py-24">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-[10px] font-bold tracking-[.2em] text-rust">MOONBASE / WHAT THAT ACTUALLY MEANS</p><h2 className="mt-2 font-display text-5xl tracking-[-.06em] md:text-7xl">BUILD THE<br /><i className="font-serif font-normal">scaffolding</i> FIRST.</h2></div><p className="max-w-sm text-sm leading-5 text-ink/65">There is no operational Moonbase yet. The plausible version emerges as infrastructure accumulates: orbiting staging, cargo, habitation, mobility, power, and communications.</p></div>
          <div className="grid gap-x-10 border-t border-ink/20 md:grid-cols-2">{baseLayers.map(([code,title,kicker,copy]) => <article key={code} className="grid grid-cols-[50px_1fr] gap-4 border-b border-ink/20 py-7"><span className="font-mono text-xs text-rust">{code}</span><div><p className="text-[10px] font-bold tracking-[.15em] text-ink/45">{kicker}</p><h3 className="mt-1 font-display text-4xl tracking-[-.04em]">{title}</h3><p className="mt-3 max-w-md text-sm leading-5 text-ink/65">{copy}</p></div></article>)}</div>
        </div>
      </section>

      <section id="timeline" className="mx-auto max-w-[1500px] px-5 py-16 md:px-9 md:py-24">
        <div className="flex items-end justify-between"><div><p className="text-[10px] font-bold tracking-[.2em] text-acid">MISSION CLOCK</p><h2 className="mt-2 font-display text-5xl tracking-[-.06em] md:text-7xl">FROM FLAGS<br />TO FOOTPRINTS.</h2></div><span className="hidden font-mono text-xs text-cream/40 md:block">00° 00&apos; 00.0&quot; S</span></div>
        <div className="relative mt-12 grid gap-0 border-t border-cream/25 md:grid-cols-4">
          {[['2022','ARTEMIS I','Orion completes an uncrewed lunar-distance test and returns to Earth.'],['APR 2026','ARTEMIS II','A four-person crew completes the first crewed Orion flight around the Moon.'],['2027','ARTEMIS III','NASA currently plans an integrated test of commercial landers and new lunar systems.'],['2028','ARTEMIS IV','Gateway assembly begins with Lunar I-Hab; a second surface expedition is planned.']].map(([year,title,copy],i) => <article key={year} className="relative border-b border-cream/15 py-7 pr-6 md:border-b-0 md:border-r md:px-6 md:py-0 md:pt-7 last:border-0"><span className="absolute -top-1.5 left-0 h-3 w-3 rounded-full bg-acid md:left-6" /><p className="font-mono text-xs text-acid">{year}</p><h3 className="mt-8 font-display text-3xl tracking-[-.04em]">{title}</h3><p className="mt-4 max-w-[220px] text-sm leading-5 text-cream/60">{copy}</p><span className="mt-7 block text-[10px] font-bold tracking-[.18em] text-cream/35">0{i + 1} / 04</span></article>)}
        </div>
      </section>

      <section id="playground" className="border-t border-cream/20 bg-[#24251d] px-5 py-16 md:px-9 md:py-24">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col gap-5 border-b border-cream/20 pb-8 md:flex-row md:items-end md:justify-between"><div><p className="text-[10px] font-bold tracking-[.2em] text-acid">MISSION CONTROL / LOW-STAKES EDITION</p><h2 className="mt-2 font-display text-5xl tracking-[-.06em] md:text-7xl">PACK THE<br /><i className="font-serif font-normal">impossible.</i></h2></div><p className="max-w-sm text-sm leading-5 text-cream/65">You have a fictional 100 kg cargo slot. Choose wisely. Or choose the disco ball. This is a website, not a launch manifest.</p></div>
          <div className="grid md:grid-cols-[1.25fr_.75fr]">
            <div className="grid border-l border-t border-cream/20 sm:grid-cols-2 lg:grid-cols-3">{cargo.map((item, index) => { const loaded = manifest.includes(index); return <button key={item.name} onClick={() => toggleCargo(index)} className={`group min-h-[178px] border-b border-r border-cream/20 p-5 text-left transition ${loaded ? "bg-acid text-ink" : "hover:bg-cream hover:text-ink"}`}><div className="flex items-start justify-between"><span className="font-serif text-4xl">{item.icon}</span><span className="font-mono text-[10px]">{item.mass} KG</span></div><h3 className="mt-9 font-display text-3xl tracking-[-.04em]">{item.name}</h3><p className="mt-2 text-xs leading-4 opacity-65">{item.note}</p></button>})}</div>
            <aside className="border-b border-r border-cream/20 bg-ink p-6 md:p-8"><p className="text-[10px] font-bold tracking-[.18em] text-acid">YOUR LUNAR PALLET</p><p className="mt-8 font-display text-7xl tracking-[-.08em] text-cream">{manifestMass}<span className="ml-2 text-xl tracking-normal text-cream/45">/ 100 KG</span></p><div className="mt-3 h-2 overflow-hidden rounded-full bg-cream/15"><div className={`h-full transition-all duration-500 ${manifestMass > 100 ? "bg-rust" : "bg-acid"}`} style={{ width: `${Math.min(manifestMass, 100)}%` }} /></div><p className={`mt-4 text-sm leading-5 ${manifestMass > 100 ? "text-[#ff8d70]" : "text-cream/60"}`}>{manifestMass > 100 ? "Mass limit exceeded. The rocket politely declines." : `${100 - manifestMass} kg of room left for the weirdly important stuff.`}</p><div className="mt-8 border-t border-cream/15 pt-5 text-[10px] font-bold tracking-[.15em] text-cream/35">{manifest.length ? `LOADED: ${manifest.map((index) => cargo[index].name.toUpperCase()).join(" / ")}` : "PALLET EMPTY — BOLD CHOICE"}</div><button onClick={() => setManifest([])} className="mt-5 text-[10px] font-bold tracking-[.16em] text-acid hover:underline">CLEAR THE PALLET ↗</button></aside>
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 border border-cream/20 p-5 md:flex-row md:items-center md:p-7"><div><p className="text-[10px] font-bold tracking-[.18em] text-cream/40">INCOMING TRANSMISSION</p><p className="mt-2 max-w-xl font-serif text-2xl leading-7 text-cream md:text-3xl">“{transmissions[transmission]}”</p></div><button onClick={() => setTransmission((current) => (current + 1) % transmissions.length)} className="shrink-0 rounded-full border border-acid px-5 py-3 text-[10px] font-bold tracking-[.16em] text-acid transition hover:bg-acid hover:text-ink">TUNE SIGNAL ↻</button></div>
        </div>
      </section>

      <section id="field-notes" className="border-t border-cream/20 bg-dust px-5 py-14 text-ink md:px-9">
        <div className="mx-auto max-w-[1500px] grid gap-10 md:grid-cols-[.75fr_1.25fr]"><div><p className="text-[10px] font-bold tracking-[.2em] text-rust">MARGIN NOTES / 03</p><h2 className="mt-3 font-display text-5xl leading-[.86] tracking-[-.06em]">THE THINGS<br />WORTH<br /><i className="font-serif font-normal">noticing.</i></h2></div><div className="divide-y divide-ink/20 border-t border-ink/20">{notes.map(([letter,quote,source]) => <div key={letter} className="grid grid-cols-[40px_1fr_auto] gap-4 py-5"><span className="font-mono text-xs text-rust">{letter}</span><p className="max-w-md font-serif text-xl leading-6 md:text-2xl">“{quote}”</p><span className="hidden self-end text-[9px] font-bold tracking-[.12em] text-ink/45 md:block">{source}</span></div>)}</div></div>
      </section>
      <footer className="flex flex-col gap-5 px-5 py-7 text-[10px] font-bold tracking-[.16em] text-cream/45 md:flex-row md:items-center md:justify-between md:px-9"><span>THE SIGNAL ATLAS / A SPECULATIVE PUBLIC NOTEBOOK</span><span>TRANSMISSION 01 — {mode === "today" ? "LIVE" : "2030 SIMULATION"}</span><a className="text-acid hover:underline" href="#top">RETURN TO ORBIT ↑</a></footer>
      <section className="border-t border-cream/10 px-5 py-6 text-[11px] leading-5 text-cream/50 md:px-9"><p className="mx-auto max-w-[1500px]">Research notes: <a className="text-acid underline-offset-4 hover:underline" href="https://www.nasa.gov/missions/artemis/faq-nasas-artemis-campaign-and-recent-updates/" target="_blank" rel="noreferrer">NASA Artemis campaign FAQ</a> · <a className="text-acid underline-offset-4 hover:underline" href="https://www.nasa.gov/reference/gateway-about/" target="_blank" rel="noreferrer">NASA Gateway overview</a> · <a className="text-acid underline-offset-4 hover:underline" href="https://www.nasa.gov/news-release/nasa-adds-mission-to-artemis-lunar-program-updates-architecture/" target="_blank" rel="noreferrer">NASA’s February 2026 mission update</a> · <a className="text-acid underline-offset-4 hover:underline" href="https://www.nasa.gov/news-release/nasa-outlines-latest-moon-to-mars-plans-in-2024-architecture-update/" target="_blank" rel="noreferrer">Moon to Mars architecture update</a>.</p></section>
    </main>
  );
}
