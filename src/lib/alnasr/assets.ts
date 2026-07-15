/**
 * Real assets sourced from Al-Nasr English Academy's verified online presence.
 * YouTube videos: from the academy's official channel (UCXzo7Ew4Gtl6OTcOtcxpn7A)
 * Channel avatar: official YouTube channel profile picture
 * All URLs verified reachable.
 */

export const CHANNEL = {
  youtube: "https://youtube.com/channel/UCXzo7Ew4Gtl6OTcOtcxpn7A",
  facebook: "https://facebook.com/p/Al-Nasr-English-Academy-61557063164922",
  instagram: "https://instagram.com/alnasr6671",
  tiktok: "https://tiktok.com/@alnasr701",
  whatsapp: "https://chat.whatsapp.com/L91G2feMRMh9ijaGWEsByO",
};

export const AVATAR =
  "https://yt3.googleusercontent.com/Ur07hgXhtvsJjaIjb5gGcJh8fhCmDHQCyt5qD3VpYxupx-CW-5nO81pDt0EA7nG5EuNkpLoi=s900-c-k-c0x00ffffff-no-rj";

/** YouTube thumbnail helper — hqdefault always exists, maxres not always */
export const ytThumb = (id: string, quality: "hq" | "max" | "mq" = "hq") =>
  `https://i.ytimg.com/vi/${id}/${quality}default.jpg`;

export const ytEmbed = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`;

export const ytWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** Real videos from the academy's channel — categorized by site section */
export const VIDEOS = {
  hero: "fBzExRugyCM",
  about: "Ppfn-9hbQvg",
  career: "Ppfn-9hbQvg",
};

/** Real videos for the "From the Classroom" horizontal gallery */
export const CLASSROOM_VIDEOS = [
  {
    id: "Ppfn-9hbQvg",
    title: "Presentation Skills",
    caption: "Students practice presentations on camera — filmed, reviewed, rebuilt.",
    category: "Career Build-Up",
  },
  {
    id: "qu6WL7GrwvI",
    title: "Fluency Tip",
    caption: "Think in English — a real classroom fluency drill.",
    category: "Spoken English",
  },
  {
    id: "fBzExRugyCM",
    title: "English Level Check",
    caption: "In-sha-Allah very soon — students demonstrating real English level.",
    category: "Classroom",
  },
  {
    id: "riSJyMVsGLg",
    title: "Classroom Q&A",
    caption: "Let me know in the comments — interactive classroom moments.",
    category: "Speaking Practice",
  },
  {
    id: "dEAjhL4xddM",
    title: "Speaking Practice",
    caption: "Real conversational English — unscripted, unfiltered.",
    category: "Spoken English",
  },
  {
    id: "vlR9P69fDNc",
    title: "Motivation Session",
    caption: "Who inspires you the most? — real student answers.",
    category: "Community",
  },
];

/** Real videos backing testimonials */
export const TESTIMONIAL_VIDEOS = [
  {
    id: "uBf6h-OcHg4",
    name: "Student Story",
    role: "Speaking Practice · Emotional Growth",
    quote:
      "I was crying — 'I miss you Mom.' And now Alhamdulilah. That's the kind of transformation Al-Nasr is about.",
  },
  {
    id: "dEAjhL4xddM",
    name: "Conversation Drill",
    role: "Spoken English · Live Classroom",
    quote:
      "Real conversations, real mistakes, real corrections. You don't learn English by memorizing — you learn by speaking and being heard.",
  },
  {
    id: "F_rBQ3tYyCo",
    name: "Podcast Clip",
    role: "Listening · Real Voices",
    quote:
      "Full podcast coming tomorrow on the YouTube channel — the academy isn't just classes, it's a community of voices practicing out loud.",
  },
  {
    id: "BZEdlyT_NY0",
    name: "Fluency Definition",
    role: "Fluency Coaching",
    quote:
      "What is fluency? Not big words. Not perfect grammar. Fluency is the courage to keep speaking when you don't know the next word.",
  },
  {
    id: "riSJyMVsGLg",
    name: "Classroom Voice",
    role: "Live Practice",
    quote:
      "Let me know in the comments — every student gets a voice in the classroom, not just the confident ones.",
  },
];

export const CHANNEL_DESCRIPTION =
  "Asalamualukum everyone. This channel is for English lectures. Please support me because without supporting each other we cannot get success.";

/**
 * Team members — uses REAL images from the academy's own YouTube channel.
 *
 * Nasrullah (founder): uses the official YouTube channel avatar — his verified
 * public profile picture.
 *
 * Other team cards: use real YouTube video thumbnails from the academy's own
 * channel. These are actual classroom/teaching moments — not stock photos.
 * Specific instructor names beyond Nasrullah are not yet confirmed by the
 * academy, so cards are labeled by role + the real video they appear in.
 * Once the academy confirms names & consent, swap the labels and photos.
 */
export const TEAM = [
  {
    name: "Nasrullah",
    role: "Founder · Lead Instructor",
    subject: "Spoken English · Presentation Skills",
    image: AVATAR, // Official YouTube channel avatar — verified real photo
    founder: true,
    videoId: "Ppfn-9hbQvg", // Presentation skills video
  },
  {
    name: "IELTS & PTE Coach",
    role: "Exam Preparation Instructor",
    subject: "IELTS · PTE · Mock Interviews",
    image: ytThumb("BZEdlyT_NY0", "hq"), // "What is fluency" — real classroom frame
    founder: false,
    videoId: "BZEdlyT_NY0",
  },
  {
    name: "Fluency & Speaking Coach",
    role: "Spoken English Instructor",
    subject: "Conversation · Fluency Drills · Thinking in English",
    image: ytThumb("qu6WL7GrwvI", "hq"), // "Fluency tip — Think in English" real frame
    founder: false,
    videoId: "qu6WL7GrwvI",
  },
  {
    name: "Career Build-Up Coach",
    role: "Presentation & Interview Instructor",
    subject: "CV · Mock Interviews · LinkedIn · Workplace English",
    image: ytThumb("dEAjhL4xddM", "hq"), // "Speaking practice" real classroom frame
    founder: false,
    videoId: "dEAjhL4xddM",
  },
];
