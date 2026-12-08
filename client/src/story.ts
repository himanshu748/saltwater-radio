/**
 * SALTWATER RADIO — story data
 * A single night at KVCC 88.1, Cradle Cove.
 *
 * The whole narrative is data-driven: scenes contain lines, lines can carry a
 * generated voice clip and an SFX cue, and scenes end either in a choice set or
 * a hard `next` pointer. Choices move a hidden `signal` value and set flags.
 * The three endings resolve from those two things.
 */

export type Speaker =
  | "narrator"
  | "wren"
  | "delia"
  | "eastham"
  | "coastguard"
  | "logbook";

export type Sfx = "static" | "foghorn" | "rain" | "phone" | "hum" | "sea";

export interface Line {
  who: Speaker;
  text: string;
  /** Path under /audio/voices, generated narration */
  audio?: string;
  sfx?: Sfx;
  /** ms to hold after the line is revealed */
  pause?: number;
}

export interface Choice {
  label: string;
  detail?: string;
  signal: number;
  flags?: string[];
  /** Short consequence note shown after the choice */
  note?: string;
  goto: string;
}

export interface Scene {
  id: string;
  chapter: number;
  chapterTitle: string;
  time: string;
  bg: string;
  lines: Line[];
  choices?: Choice[];
  next?: string;
  ending?: "relay" | "static" | "longwave";
}

export const START_SIGNAL = 30;

export const chapterNames: Record<number, string> = {
  1: "Sign-On",
  2: "The Weather",
  3: "The Request",
  4: "The Distress",
  5: "Sign-Off",
};

/* ------------------------------------------------------------------ */
/*  ACT ONE — 2:00 AM                                                  */
/* ------------------------------------------------------------------ */

const s1: Scene = {
  id: "s1",
  chapter: 1,
  chapterTitle: chapterNames[1],
  time: "2:00 AM",
  bg: "/art/booth-night.webp",
  lines: [
    {
      who: "narrator",
      text: "The booth smells of pipe tobacco and cold coffee. Someone left a cardigan over the back of the chair in September, and nobody has had the heart to move it.",
      sfx: "hum",
      audio: "n1.mp3",
    },
    {
      who: "narrator",
      text: "Outside the window the harbour is a black sheet with a few lights stitched into it. The fog comes in slow, like it is being paid by the hour.",
      sfx: "sea",
    },
    {
      who: "narrator",
      text: "You have practised this part in the car. You have practised it in the shower, and once, badly, to the cat.",
    },
    {
      who: "wren",
      text: "Good evening, Cradle Cove. This is KVCC, eighty-eight point one. It's two o'clock, and I'm —",
    },
    {
      who: "narrator",
      text: "You stop. Your name does not fit in the space where his name used to be.",
    },
  ],
  choices: [
    {
      label: "\u201c— I'm Wren. I'm the new overnight.\u201d",
      detail: "Say it plainly. The town will learn your name whether you offer it or not.",
      signal: 0,
      flags: ["named"],
      note: "You hear your own voice arrive in the room, small and certain.",
      goto: "s1b",
    },
    {
      label: "\u201c— and I'm keeping the seat warm for Ivo.\u201d",
      detail: "Give the night back to the man who used to hold it.",
      signal: 5,
      flags: ["kept_warm"],
      note: "The needle on the level meter drifts, as if something leaned in to listen.",
      goto: "s1b",
    },
    {
      label: "Say nothing. Roll the sign-on theme.",
      detail: "The music has opened the show every night since 1974. It can do the talking.",
      signal: -5,
      flags: ["silent_open"],
      note: "The theme plays to an empty room. You feel the silence on the other side of it.",
      goto: "s1b",
    },
  ],
};

const s1b: Scene = {
  id: "s1b",
  chapter: 1,
  chapterTitle: chapterNames[1],
  time: "2:11 AM",
  bg: "/art/logbook.webp",
  lines: [
    {
      who: "narrator",
      text: "On the desk, Ivo's logbook lies open at his last entry. The handwriting gets smaller toward the bottom of the page, as if he were running out of room, or time.",
      sfx: "hum",
    },
    {
      who: "logbook",
      text: "Tide 3:12. Wind SW 15. Nothing on the water that shouldn't be.  \u2014 I.M.",
      audio: "n2.mp3",
    },
    {
      who: "narrator",
      text: "You turn the page. It is blank. Twenty years of nights, and then paper.",
    },
    {
      who: "narrator",
      text: "At 2:14 the request line lights up. It is the only light in the room that looks warm.",
      sfx: "phone",
    },
    {
      who: "delia",
      text: "Is that you? \u2026 No. You're not Ivo.",
      audio: "d1.mp3",
    },
    {
      who: "wren",
      text: "No, ma'am. He passed in September.",
    },
    {
      who: "delia",
      text: "I know. I was at the service. I brought the sandwiches.",
    },
    {
      who: "delia",
      text: "Delia Fenn. My husband's out on the Perigee, third night running. He listens at a quarter past two, every trip, wherever he is. So.",
    },
    {
      who: "delia",
      text: "Are you going to read the names, or aren't you?",
    },
    {
      who: "narrator",
      text: "Every night at 2:15, Ivo read the names of everyone the water had taken from Cradle Cove that year. Then he played something slow, and the whole town listened to it in the dark, and the cannery set its alarms by it.",
    },
    {
      who: "narrator",
      text: "You have the list. It is four names long. One of them is his.",
    },
  ],
  choices: [
    {
      label: "Read all four names, slowly, the way he did.",
      detail: "Including the last one, even though it is the hardest to say.",
      signal: 15,
      flags: ["names_all"],
      note: "You say the last name carefully, and the room does not fall apart.",
      goto: "s2",
    },
    {
      label: "Read three names. Leave his out.",
      detail: "The town is grieving enough. You don't need to hand them his name at two in the morning.",
      signal: 5,
      flags: ["names_skip_ivo"],
      note: "You skip the fourth line and hope nobody at the cannery is counting.",
      goto: "s2",
    },
    {
      label: "Tell her the segment is cancelled tonight.",
      detail: "You are not him. You will not pretend to be.",
      signal: -15,
      flags: ["names_refused"],
      note: "Delia says \u201cRight,\u201d in a voice that closes like a door, and hangs up.",
      goto: "s2",
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  ACT TWO — 2:40 AM                                                  */
/* ------------------------------------------------------------------ */

const s2: Scene = {
  id: "s2",
  chapter: 2,
  chapterTitle: chapterNames[2],
  time: "2:40 AM",
  bg: "/art/harbour-rain.webp",
  lines: [
    {
      who: "narrator",
      text: "You play something slow, as instructed by twenty years of habit. Rain begins on the window, fine and persistent, the kind that gets into everything.",
      sfx: "rain",
    },
    {
      who: "narrator",
      text: "Then line two rings.",
    },
    {
      who: "narrator",
      text: "Line two has not rung since 1991. The engineer disconnected it. There is a label on the handset in biro: DO NOT USE.",
    },
    {
      who: "narrator",
      text: "It rings again. Nine times, which is not a number you decided to count.",
      sfx: "phone",
    },
    {
      who: "narrator",
      text: "You reach for it before you have decided to. Somebody wants the station. The station is you, tonight.",
      sfx: "phone",
    },
  ],
  next: "s2b",
};

const s2b: Scene = {
  id: "s2b",
  chapter: 2,
  chapterTitle: chapterNames[2],
  time: "2:41 AM",
  bg: "/art/harbour-rain.webp",
  lines: [
    { who: "narrator", text: "There is a sound on the other end that is not a voice: water against a hull, slow and heavy.", sfx: "static" },
    {
      who: "eastham",
      text: "KVCC, KVCC. This is the Mary Eastham, out of Cradle Cove, requesting the weather.",
      audio: "e1.mp3",
    },
    {
      who: "narrator",
      text: "The Mary Eastham went down off Halibut Point in March 1986 with five hands aboard. Her name is on the memorial by the church. The wreck is a dive site now. There are photographs of it on the wall of the pub, and people's grandfathers in them.",
    },
    {
      who: "eastham",
      text: "Wind's getting up out here. We'd like to know what's coming.",
      audio: "e2.mp3",
    },
    { who: "narrator", text: "Your hand is very steady, and you notice that, and find it strange." },
  ],
  choices: [
    {
      label: "Give them the forecast. A normal call, a normal night.",
      detail: "South-west fifteen, gusting twenty-two. Fog lifting by four. The words are on the pad in front of you.",
      signal: 20,
      flags: ["played_along"],
      note: "You read the forecast like a man passing a cup of tea across a fence.",
      goto: "s2c",
    },
    {
      label: "Ask who you're speaking to.",
      detail: "Not a challenge. A question. There is a difference, and it matters tonight.",
      signal: 10,
      flags: ["asked_who"],
      note: "The line goes quiet long enough that you can hear your own breathing.",
      goto: "s2c",
    },
    {
      label: "Tell them the Mary Eastham sank forty years ago.",
      detail: "Because she did. Because someone has to say it.",
      signal: -20,
      flags: ["challenged"],
      note: "You say it out loud and the words sound like a door closing in a big house.",
      goto: "s2c",
    },
  ],
};

const s2c: Scene = {
  id: "s2c",
  chapter: 2,
  chapterTitle: chapterNames[2],
  time: "2:52 AM",
  bg: "/art/foghorn.webp",
  lines: [
    {
      who: "eastham",
      text: "Thank you, KVCC. We'll be listening.",
      audio: "e3.mp3",
    },
    {
      who: "eastham",
      text: "One thing before we go. Tell Ivo the lamp on the point is out again.",
    },
    { who: "narrator", text: "The line clicks. The hiss stays a moment longer than it should.", sfx: "static" },
    { who: "narrator", text: "The lamp on Halibut Point is automated now. It has not been out since 2011." },
    { who: "narrator", text: "And whoever was on that line does not know that Ivo is dead." },
  ],
  next: "s3",
};

/* ------------------------------------------------------------------ */
/*  ACT THREE — 3:20 AM                                                */
/* ------------------------------------------------------------------ */

const s3: Scene = {
  id: "s3",
  chapter: 3,
  chapterTitle: chapterNames[3],
  time: "3:20 AM",
  bg: "/art/eastham.webp",
  lines: [
    { who: "narrator", text: "You take the long way to the toilet so you can look at the harbour. The fog has swallowed the breakwater. A buoy is ringing somewhere out in it, patient as a clock.", sfx: "foghorn" },
    { who: "narrator", text: "When you come back, the phone is already ringing. You did not hear it start." },
    { who: "narrator", text: "The caller display reads: 1986." },
    {
      who: "eastham",
      text: "KVCC. We'd like a song, if you've got one. Something for the ones still out.",
      audio: "e4.mp3",
    },
    { who: "narrator", text: "Behind them, faintly, you can hear the rest of the crew. A man laughing. Someone counting. The sound of a kettle." },
    {
      who: "eastham",
      text: "And read a name for us. Just one, tonight. Ivo Marsh.",
    },
    { who: "narrator", text: "The name is on your tongue and it will not come off." },
  ],
  choices: [
    {
      label: "Read his name. All of it, the way you read the others.",
      detail: "He read four names every night for nineteen years. You can manage one.",
      signal: 15,
      flags: ["ivo_read"],
      note: "You say it and the studio light seems to lean in.",
      goto: "s3b",
    },
    {
      label: "Ask how they know him.",
      detail: "The question has been sitting in your chest since line two first rang.",
      signal: 10,
      flags: ["asked_about_ivo"],
      note: "The kettle sound stops, as though someone put a hand over it.",
      goto: "s3b",
    },
    {
      label: "Refuse. Play the song and say nothing.",
      detail: "You will not read a man's name into a dead telephone line.",
      signal: -10,
      flags: ["refused_name"],
      note: "You cue the record with more force than the equipment deserves.",
      goto: "s3b",
    },
  ],
};

const s3b: Scene = {
  id: "s3b",
  chapter: 3,
  chapterTitle: chapterNames[3],
  time: "3:38 AM",
  bg: "/art/eastham.webp",
  lines: [
    {
      who: "eastham",
      text: "He was the one who answered. Every night, for nineteen years, whatever the weather. He never once told us we were dead.",
      audio: "e5.mp3",
    },
    { who: "narrator", text: "You look at the chair with the cardigan on it. You have not sat in that chair all night. You have been standing, like a guest." },
    { who: "narrator", text: "You sit down in it. It is warm." },
    {
      who: "eastham",
      text: "He kept the lamp lit for us. Somebody should keep it for him.",
    },
    { who: "narrator", text: "The line goes quiet. You play the song. It is four minutes long and you do not breathe properly once during it.", sfx: "sea" },
  ],
  next: "s4",
};

/* ------------------------------------------------------------------ */
/*  ACT FOUR — 4:05 AM                                                 */
/* ------------------------------------------------------------------ */

const s4: Scene = {
  id: "s4",
  chapter: 4,
  chapterTitle: chapterNames[4],
  time: "4:05 AM",
  bg: "/art/radar.webp",
  lines: [
    { who: "narrator", text: "The marine band radio in the corner has been muttering to itself all night. At four minutes past four it stops muttering and starts shouting.", sfx: "static" },
    {
      who: "coastguard",
      text: "KVCC, KVCC, this is Coast Guard Station Otter Point. Mayday relay. Vessel Perigee, four souls aboard, engine fire, taking water. Their GPS is out. We have no fix.",
      audio: "c1.mp3",
    },
    { who: "narrator", text: "Perigee. Delia's husband. Third night out." },
    {
      who: "coastguard",
      text: "Can you raise anyone on the water? Anyone at all?",
    },
    { who: "narrator", text: "Line two is ringing again." },
  ],
  choices: [
    {
      label: "Put out a general call on the marine band.",
      detail: "Every boat in range, every ear on the water. The ordinary, correct, by-the-book thing.",
      signal: 0,
      flags: ["general_call"],
      note: "You key the mic and your voice goes out flat and clear across the harbour.",
      goto: "s4b",
    },
    {
      label: "Patch the Coast Guard through to line two.",
      detail: "You do not know what is on that line. You know it has been right about the weather all night.",
      signal: 15,
      flags: ["patched"],
      note: "You slide the cable across and the radio room fills with the sound of a hull in water.",
      goto: "s4b",
    },
    {
      label: "Give them the last position in the logbook.",
      detail: "It is written down. It is something. It is three hours old.",
      signal: -10,
      flags: ["old_position"],
      note: "You read out a set of numbers that were true at midnight.",
      goto: "s4b",
    },
  ],
};

const s4b: Scene = {
  id: "s4b",
  chapter: 4,
  chapterTitle: chapterNames[4],
  time: "4:41 AM",
  bg: "/art/radar.webp",
  lines: [
    {
      who: "coastguard",
      text: "KVCC, Otter Point. We have them. Repeat, we have visual on the Perigee. Four souls. All four.",
      audio: "c2.mp3",
    },
    { who: "narrator", text: "The voice on the radio is tired and flat and it is the best thing you have ever heard." },
    {
      who: "coastguard",
      text: "Where did you get that position? It's not on any chart we carry. It's not on any chart.",
    },
    { who: "narrator", text: "You look at line two. The handset is warm and there is salt on the cable." },
    { who: "narrator", text: "The fog outside has begun to thin. The harbour lights come back one at a time, like people returning to their seats." },
  ],
  next: "s5",
};

/* ------------------------------------------------------------------ */
/*  ACT FIVE — 5:50 AM, resolved                                       */
/* ------------------------------------------------------------------ */

const s5Relay: Scene = {
  id: "s5relay",
  chapter: 5,
  chapterTitle: chapterNames[5],
  time: "5:50 AM",
  bg: "/art/dawn.webp",
  ending: "relay",
  lines: [
    { who: "narrator", text: "At ten to six, the phone rings one last time. This time it is Delia, and she does not say thank you, which is how you know she means it.", sfx: "phone" },
    {
      who: "delia",
      text: "They're bringing him in at the slipway. He's wet and he's furious and he's fine.",
      audio: "d2.mp3",
    },
    {
      who: "delia",
      text: "He said he heard you. He said he heard the weather report and he knew which way to point the boat.",
    },
    { who: "narrator", text: "You do not tell her about line two. You are not sure yet whether you believe it, and some things are better carried quietly, like a lamp." },
    { who: "narrator", text: "You turn to the last page of the logbook to write your first entry. There is already something on it. Small, careful handwriting, pressed hard into the paper:" },
    { who: "logbook", text: "If she calls, answer.  \u2014 I.M.", audio: "n3.mp3" },
    { who: "narrator", text: "You sign off at six. The sun comes up over the water like it has been waiting for permission.", sfx: "sea" },
  ],
};

const s5Longwave: Scene = {
  id: "s5longwave",
  chapter: 5,
  chapterTitle: chapterNames[5],
  time: "5:50 AM",
  bg: "/art/dawn.webp",
  ending: "longwave",
  lines: [
    { who: "narrator", text: "They bring the Perigee in at seven. Everyone is alive. Everyone is very cold. The coast guard will not say how they found them, and the charts in the incident report have a position on them that nobody can explain.", sfx: "sea" },
    { who: "narrator", text: "You spent the rescue with your hand on the cable to line two, and you did not slide it across. You have been telling yourself all night that this was the sensible thing." },
    { who: "narrator", text: "At ten to six, line two rings once more. You pick it up." },
    {
      who: "eastham",
      text: "KVCC. We're coming in now. Keep the lamp lit.",
      audio: "e6.mp3",
    },
    { who: "narrator", text: "Through the window, out past the breakwater where there is nothing but fog and open water, there are running lights. Red and green, low and steady, moving toward the harbour mouth at the speed of a tired boat coming home." },
    { who: "narrator", text: "There is no boat on the water. There has not been a boat there since 1986." },
    { who: "narrator", text: "You sign off at six, and you leave the studio light on, because somebody has to keep it lit." },
  ],
};

const s5Static: Scene = {
  id: "s5static",
  chapter: 5,
  chapterTitle: chapterNames[5],
  time: "5:50 AM",
  bg: "/art/dawn.webp",
  ending: "static",
  lines: [
    { who: "narrator", text: "You spent the small hours with the phone off the hook, reading the forecast into the dark and hoping it was enough.", sfx: "static" },
    { who: "narrator", text: "They find the Perigee at ten past seven, by helicopter, four miles further out than anyone expected. Four souls. All four. The news comes in over the marine band while you are packing up, and you sit down on the floor of the booth for a minute." },
    { who: "narrator", text: "You do not know whether you helped. You do not know who was on line two. You will wonder about it for years, the way people in this town wonder about the water." },
    { who: "narrator", text: "You sign off at six. The fog lifts, the harbour comes back, and the cardigan is still on the chair." },
    { who: "narrator", text: "Next Tuesday you will sit in it." },
  ],
};

export const scenes: Record<string, Scene> = {
  s1,
  s1b,
  s2,
  s2b,
  s2c,
  s3,
  s3b,
  s4,
  s4b,
  s5relay: s5Relay,
  s5longwave: s5Longwave,
  s5static: s5Static,
};

export interface StoryState {
  signal: number;
  flags: string[];
  sceneId: string;
  visitedChapters: number[];
  finished: boolean;
}

export function resolveEnding(state: StoryState): string {
  const open = state.signal >= 55;
  const trusted = state.flags.includes("patched");
  if (open && trusted) return "s5relay";
  if (open) return "s5longwave";
  return "s5static";
}

/** After s4b, route into the ending that the night has earned. */
export function nextSceneAfterDistress(state: StoryState): string {
  return resolveEnding(state);
}

export function endingMeta(ending: Scene["ending"]) {
  switch (ending) {
    case "relay":
      return {
        title: "The Relay",
        kicker: "Ending one of three",
        blurb:
          "You answered the call, and the call answered for you. Somewhere between the forecast and the fog, the station became a lighthouse again.",
      };
    case "longwave":
      return {
        title: "The Long Wave",
        kicker: "Ending two of three",
        blurb:
          "You kept the ritual and kept your distance. The sea does not punish that. It simply comes in anyway, running lights and all.",
      };
    default:
      return {
        title: "Static",
        kicker: "Ending three of three",
        blurb:
          "You kept the night sensible, and the night kept its secrets. Four people came home. You never learned who was on line two.",
      };
  }
}
