import { DEFAULT_CONTENT } from "@/constants/content";

const KEYS = {
  content: "kk_wedding_content",
  rsvps: "kk_wedding_rsvps",
  photo: "kk_wedding_photo",
  song: "kk_wedding_song",
};

export const assetUrl = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const DEFAULT_SONG_PATH = assetUrl(
  "assets/music/Mangal_Rang_Ramayana.mp3"
);
export const DEFAULT_SONG_NAME = "Mangal Rang (From _Ramayana_).mp3";

const readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const getContent = () => ({
  ...DEFAULT_CONTENT,
  ...readJson(KEYS.content, {}),
});

export const saveContentLocal = (draft) => {
  localStorage.setItem(KEYS.content, JSON.stringify(draft));
};

export const getRsvps = () => readJson(KEYS.rsvps, []);

export const addRsvpLocal = (entry) => {
  const list = getRsvps();
  const next = [
    {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      created_at: new Date().toISOString(),
    },
    ...list,
  ];
  localStorage.setItem(KEYS.rsvps, JSON.stringify(next));
  return next;
};

export const getCouplePhoto = () => {
  try {
    return localStorage.getItem(KEYS.photo) || "";
  } catch {
    return "";
  }
};

export const saveCouplePhoto = (dataUrl) => {
  localStorage.setItem(KEYS.photo, dataUrl);
};

export const removeCouplePhoto = () => {
  localStorage.removeItem(KEYS.photo);
};

export const getSongInfo = () => {
  const custom = readJson(KEYS.song, null);
  if (custom?.dataUrl) {
    return { custom: true, filename: custom.filename, src: custom.dataUrl };
  }
  return { custom: false, filename: DEFAULT_SONG_NAME, src: DEFAULT_SONG_PATH };
};

export const saveCustomSong = (filename, dataUrl) => {
  localStorage.setItem(KEYS.song, JSON.stringify({ filename, dataUrl }));
};

export const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
