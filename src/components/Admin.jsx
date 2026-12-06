import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Phone,
  Users,
  CalendarHeart,
  Music,
  PenLine,
  Save,
  ImagePlus,
  Move,
  ArrowLeft,
} from "lucide-react";
import {
  EDITABLE_FIELDS,
  MOVABLE_ELEMENTS,
} from "@/constants/content";
import {
  assetUrl,
  fetchAllBlessings,
  fileToDataUrl,
  getContent,
  getCouplePhoto,
  getSongInfo,
  removeCouplePhoto,
  saveContentLocal,
  saveCouplePhoto,
  saveCustomSong,
} from "@/utils/storage";
import { BLESSINGS_WEBHOOK_URL } from "@/constants/endpoints";

export default function Admin() {
  const [rsvps, setRsvps] = useState([]);
  const [songFile, setSongFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [songStatus, setSongStatus] = useState("Loading...");
  const [photoFile, setPhotoFile] = useState(null);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoSrc, setPhotoSrc] = useState("");
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  const loadSong = () => {
    const s = getSongInfo();
    setSongStatus(
      s.custom
        ? `Custom song playing: ${s.filename}`
        : `Playing extracted song: ${s.filename}`
    );
  };

  const loadPhoto = () => setPhotoSrc(getCouplePhoto());

  useEffect(() => {
    fetchAllBlessings().then(setRsvps);
    loadSong();
    loadPhoto();
    setDraft(getContent());
  }, []);

  const uploadSong = async () => {
    if (!songFile) return;
    setUploading(true);
    try {
      const dataUrl = await fileToDataUrl(songFile);
      saveCustomSong(songFile.name, dataUrl);
      setSongFile(null);
      loadSong();
      alert("Your song is saved. Refresh the card to hear it.");
    } catch {
      alert("Upload failed. Please try a smaller audio file (mp3 recommended).");
    } finally {
      setUploading(false);
    }
  };

  const uploadPhoto = async () => {
    if (!photoFile) return;
    setPhotoBusy(true);
    try {
      const dataUrl = await fileToDataUrl(photoFile);
      saveCouplePhoto(dataUrl);
      setPhotoFile(null);
      setPhotoSrc(dataUrl);
      alert("Photo added inside the arch. Open the card to see it.");
    } catch {
      alert("Upload failed. Please try a smaller jpg/png image.");
    } finally {
      setPhotoBusy(false);
    }
  };

  const handleRemovePhoto = () => {
    removeCouplePhoto();
    setPhotoSrc("");
  };

  const saveContent = () => {
    setSaving(true);
    try {
      saveContentLocal(draft);
      setSavedMsg("Saved! Open the card to see your changes.");
    } catch {
      setSavedMsg("");
      alert("Saving failed.");
    } finally {
      setSaving(false);
    }
  };

  const field = (f) => (
    <div key={f.key}>
      <label className="text-xs uppercase tracking-[0.2em] text-cream/60 font-semibold">
        {f.label}
      </label>
      {f.multiline ? (
        <textarea
          data-testid={`content-input-${f.key}`}
          className="mt-1 w-full rounded-xl border border-gold/40 bg-blush/10 px-3 py-2 text-cream/90 text-sm resize-none min-h-[64px]"
          value={draft[f.key] || ""}
          onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })}
        />
      ) : (
        <input
          data-testid={`content-input-${f.key}`}
          className="mt-1 w-full rounded-xl border border-gold/40 bg-blush/10 px-3 py-2 text-cream/90 text-sm"
          value={draft[f.key] || ""}
          onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })}
        />
      )}
    </div>
  );

  const mover = (m) => (
    <div key={m.key} className="rounded-xl border border-gold/25 bg-blush/5 p-3">
      <p className="text-xs uppercase tracking-[0.2em] text-cream/70 font-semibold">
        {m.label}
      </p>
      <div className="mt-2 grid gap-2">
        <label className="text-cream/50 text-xs flex items-center gap-2">
          ↔ Left / Right
          <input
            type="range"
            min="-100"
            max="100"
            data-testid={`position-x-${m.key}`}
            value={draft[`pos_${m.key}_x`] || 0}
            onChange={(e) =>
              setDraft({ ...draft, [`pos_${m.key}_x`]: Number(e.target.value) })
            }
            className="flex-1 accent-yellow-500"
          />
          <span className="w-10 text-right tabular-nums">
            {draft[`pos_${m.key}_x`] || 0}px
          </span>
        </label>
        <label className="text-cream/50 text-xs flex items-center gap-2">
          ↕ Up / Down
          <input
            type="range"
            min="-100"
            max="100"
            data-testid={`position-y-${m.key}`}
            value={draft[`pos_${m.key}_y`] || 0}
            onChange={(e) =>
              setDraft({ ...draft, [`pos_${m.key}_y`]: Number(e.target.value) })
            }
            className="flex-1 accent-yellow-500"
          />
          <span className="w-10 text-right tabular-nums">
            {draft[`pos_${m.key}_y`] || 0}px
          </span>
        </label>
      </div>
    </div>
  );

  return (
    <main
      className="min-h-screen bg-maroon-deep px-5 py-14"
      data-testid="admin-rsvp-page"
    >
      <div className="mx-auto max-w-lg">
        <div className="mb-6 flex justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-gold-soft hover:bg-gold/10 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Invitation
          </Link>
        </div>

        <p className="text-xs uppercase tracking-[0.35em] text-gold-soft font-semibold text-center">
          Kanishka &amp; Ketul
        </p>
        <h1 className="font-display text-3xl text-cream text-center mt-2">
          Guest RSVPs &amp; Card Editor
        </h1>
        <p
          data-testid="admin-rsvp-count"
          className="text-center text-gold-soft/80 font-display italic mt-2"
        >
          {`${rsvps.length} wish${rsvps.length === 1 ? "" : "es"} received`}
        </p>
        <div className="mt-3 text-center">
          <a
            href="https://github.com/wedding-invitation-card/kanishka-weds-ketul/blob/main/BLESSINGS.md"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-1.5 text-xs text-cream/80 hover:bg-gold/10 transition-colors"
          >
            {BLESSINGS_WEBHOOK_URL
              ? "GitHub Database Connected — View BLESSINGS.md"
              : "View BLESSINGS.md on GitHub (set relay URL in endpoints.js to sync)"}
          </a>
        </div>

        <div
          className="mt-8 rounded-2xl border border-gold/30 bg-maroon/60 backdrop-blur p-5"
          data-testid="photo-upload-card"
        >
          <p className="font-display text-xl text-cream flex items-center gap-2">
            <ImagePlus size={18} className="text-gold-soft" /> Couple Photo
          </p>
          <p className="text-cream/50 text-sm mt-1" data-testid="photo-status">
            {photoSrc
              ? "Custom couple photo is showing inside the arch."
              : "Default couple photo is showing inside the arch — upload another below to replace it."}
          </p>
          <img
            src={photoSrc || assetUrl("assets/images/couple_photo.jpg")}
            alt="Current couple photo"
            data-testid="photo-preview"
            className="mt-3 h-36 w-auto rounded-xl object-cover ring-2 ring-gold/60"
          />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label className="cursor-pointer rounded-full border border-gold/50 px-4 py-2 text-gold-soft text-sm hover:bg-gold/10 transition-colors">
              {photoFile ? photoFile.name : "Choose image"}
              <input
                type="file"
                accept="image/*"
                data-testid="photo-upload-input"
                className="hidden"
                onChange={(e) => setPhotoFile(e.target.files[0] || null)}
              />
            </label>
            <button
              type="button"
              onClick={uploadPhoto}
              disabled={!photoFile || photoBusy}
              data-testid="photo-upload-button"
              className="rounded-full bg-gold px-4 py-2 text-maroon-deep text-sm font-semibold disabled:opacity-50"
            >
              {photoBusy ? "Working..." : "Add Photo"}
            </button>
            {photoSrc && (
              <button
                type="button"
                onClick={handleRemovePhoto}
                data-testid="photo-remove-button"
                className="rounded-full border border-red-400/60 px-4 py-2 text-red-300 text-sm font-semibold hover:bg-red-400/10"
              >
                Remove Photo
              </button>
            )}
          </div>
        </div>

        <div
          className="mt-6 rounded-2xl border border-gold/30 bg-maroon/60 backdrop-blur p-5"
          data-testid="song-upload-card"
        >
          <p className="font-display text-xl text-cream flex items-center gap-2">
            <Music size={18} className="text-gold-soft" /> Wedding Song
          </p>
          <p className="text-cream/50 text-sm mt-1" data-testid="song-status">
            {songStatus}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label className="cursor-pointer rounded-full border border-gold/50 px-4 py-2 text-gold-soft text-sm hover:bg-gold/10 transition-colors">
              {songFile ? songFile.name : "Choose audio file"}
              <input
                type="file"
                accept="audio/*"
                data-testid="song-upload-input"
                className="hidden"
                onChange={(e) => setSongFile(e.target.files[0] || null)}
              />
            </label>
            <button
              type="button"
              onClick={uploadSong}
              disabled={!songFile || uploading}
              data-testid="song-upload-button"
              className="rounded-full bg-gold px-4 py-2 text-maroon-deep text-sm font-semibold disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Use this song"}
            </button>
          </div>
        </div>

        <div
          className="mt-6 rounded-2xl border border-gold/30 bg-maroon/60 backdrop-blur p-5"
          data-testid="position-editor-card"
        >
          <p className="font-display text-xl text-cream flex items-center gap-2">
            <Move size={18} className="text-gold-soft" /> Move Sections
          </p>
          <p className="text-cream/50 text-sm mt-1">
            Slide a block left, right, up or down, then press Save Changes.
          </p>
          {draft && (
            <div className="mt-4 space-y-3">{MOVABLE_ELEMENTS.map(mover)}</div>
          )}
        </div>

        <div
          className="mt-6 rounded-2xl border border-gold/30 bg-maroon/60 backdrop-blur p-5"
          data-testid="content-editor-card"
        >
          <p className="font-display text-xl text-cream flex items-center gap-2">
            <PenLine size={18} className="text-gold-soft" /> Edit Card Content
          </p>
          <p className="text-cream/50 text-sm mt-1">
            Fix any name or sentence here — changes save to your browser.
          </p>
          {draft && (
            <div className="mt-4 space-y-4">
              {EDITABLE_FIELDS.map(field)}
              <button
                type="button"
                onClick={saveContent}
                disabled={saving}
                data-testid="content-save-button"
                className="w-full rounded-full bg-gold py-3 text-maroon-deep font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Save size={15} />
                {saving ? "Saving..." : "Save Changes"}
              </button>
              {savedMsg && (
                <p
                  className="text-gold-soft text-sm text-center"
                  data-testid="content-saved-msg"
                >
                  {savedMsg}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="mt-10 space-y-4" data-testid="admin-rsvp-list">
          {rsvps.length === 0 && (
            <p className="text-center text-cream/50 font-display italic text-lg">
              No RSVPs yet — submit a wish on the card to test.
            </p>
          )}
          {rsvps.map((r) => (
            <div
              key={r.id}
              data-testid="admin-rsvp-card"
              className="rounded-2xl border border-gold/30 bg-maroon/60 backdrop-blur p-5 text-left"
            >
              <div className="flex items-center justify-between">
                <p className="font-script text-3xl text-gold-soft">{r.name}</p>
                {r.team && (
                  <span className="rounded-full bg-gold/20 border border-gold/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-soft flex items-center gap-1">
                    <Users size={10} /> {r.team}
                  </span>
                )}
              </div>
              <p className="flex items-center gap-2 text-cream/60 text-sm mt-2">
                <Phone size={12} /> {r.phone}
              </p>
              {r.events?.length > 0 && (
                <p className="flex items-center gap-2 text-cream/60 text-sm mt-1">
                  <CalendarHeart size={12} /> {r.events.join(" · ")}
                </p>
              )}
              {r.note && (
                <p className="mt-3 rounded-xl bg-blush/10 px-4 py-3 font-display italic text-cream/80 text-sm flex gap-2">
                  <Heart
                    size={12}
                    className="fill-marigold text-marigold shrink-0 mt-1"
                  />
                  {r.note}
                </p>
              )}
              <p className="text-cream/30 text-xs mt-3">
                {new Date(r.created_at).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
