/**
 * Google Apps Script relay: receives blessings from the GitHub Pages site
 * and commits them into `blessings.json` and `BLESSINGS.md` in KHUISH15/kanishka-weds-ketul.
 *
 * Setup:
 * 1. Go to https://script.google.com -> New project -> paste this file.
 * 2. Project Settings -> Script Properties -> Add property:
 *      GITHUB_TOKEN = <your fine-grained GitHub PAT with Contents: Read and write on kanishka-weds-ketul>
 * 3. Deploy -> New deployment -> Type: Web app
 *      Execute as: Me
 *      Who has access: Anyone
 * 4. Copy the Web App URL (https://script.google.com/macros/s/.../exec) into src/constants/endpoints.js.
 */

const GITHUB_OWNER = "wedding-invitation-card";
const GITHUB_REPO = "kanishka-weds-ketul";
const GITHUB_BRANCH = "main";

function doGet() {
  return jsonOut({ ok: true, service: "kanishka-ketul-blessings-relay" });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const raw = (e && e.postData && e.postData.contents) || "{}";
    const body = JSON.parse(raw);

    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const team = String(body.team || "").trim();
    const note = String(body.note || "").trim();

    if (!name || !phone) {
      return jsonOut({ ok: false, error: "Name and phone are required" });
    }

    const token = PropertiesService.getScriptProperties().getProperty("GITHUB_TOKEN");
    if (!token) {
      return jsonOut({ ok: false, error: "Missing GITHUB_TOKEN Script Property" });
    }

    const entry = {
      id: Date.now() + "-" + Math.random().toString(36).slice(2, 7),
      name: name,
      phone: phone,
      team: team,
      note: note,
      created_at: new Date().toISOString(),
    };

    // 1. Read & update blessings.json
    const jsonFile = ghGetFile("blessings.json", token);
    let list = [];
    try {
      list = JSON.parse(jsonFile.text || "[]");
      if (!Array.isArray(list)) list = [];
    } catch (_) {
      list = [];
    }
    list.unshift(entry);

    ghPutFile(
      "blessings.json",
      JSON.stringify(list, null, 2) + "\n",
      jsonFile.sha,
      "Add blessing from " + name,
      token
    );

    // 2. Rebuild & update BLESSINGS.md table
    const mdFile = ghGetFile("BLESSINGS.md", token);
    const md = buildMarkdownTable(list);
    ghPutFile(
      "BLESSINGS.md",
      md,
      mdFile.sha,
      "Update BLESSINGS.md for " + name,
      token
    );

    return jsonOut({ ok: true, entry: entry });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function buildMarkdownTable(list) {
  const header = [
    "# Wedding Blessings & Wishes — Kanishka & Ketul",
    "",
    "Guest wishes submitted from the wedding invitation website appear below automatically.",
    "",
    "| Date | Guest Name | Phone | Team | Blessings & Wishes |",
    "| --- | --- | --- | --- | --- |",
  ];

  if (!list.length) {
    header.push("| — | *No blessings yet* | — | — | *Waiting for the first wish* |");
    return header.join("\n") + "\n";
  }

  const esc = (v) =>
    String(v || "")
      .replace(/\|/g, "\\|")
      .replace(/\r?\n/g, " ")
      .trim();

  const rows = list.map((r) => {
    const date = (r.created_at || "").slice(0, 10);
    const teamLabel =
      r.team === "bride" ? "Team Bride" : r.team === "groom" ? "Team Groom" : "—";
    return (
      "| " +
      [esc(date), esc(r.name), esc(r.phone), esc(teamLabel), esc(r.note || "—")].join(" | ") +
      " |"
    );
  });

  return header.concat(rows).join("\n") + "\n";
}

function ghGetFile(path, token) {
  const url =
    "https://api.github.com/repos/" +
    GITHUB_OWNER +
    "/" +
    GITHUB_REPO +
    "/contents/" +
    path +
    "?ref=" +
    GITHUB_BRANCH;
  const res = UrlFetchApp.fetch(url, {
    method: "get",
    muteHttpExceptions: true,
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/vnd.github+json",
    },
  });
  if (res.getResponseCode() === 404) {
    return { sha: null, text: "" };
  }
  const data = JSON.parse(res.getContentText());
  const bytes = Utilities.base64Decode((data.content || "").replace(/\s/g, ""));
  const text = Utilities.newBlob(bytes).getDataAsString("UTF-8");
  return { sha: data.sha, text: text };
}

function ghPutFile(path, content, sha, message, token) {
  const url =
    "https://api.github.com/repos/" +
    GITHUB_OWNER +
    "/" +
    GITHUB_REPO +
    "/contents/" +
    path;
  const payload = {
    message: message,
    content: Utilities.base64Encode(Utilities.newBlob(content, "text/plain", path).getBytes()),
    branch: GITHUB_BRANCH,
  };
  if (sha) payload.sha = sha;

  const res = UrlFetchApp.fetch(url, {
    method: "put",
    contentType: "application/json",
    muteHttpExceptions: true,
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/vnd.github+json",
    },
    payload: JSON.stringify(payload),
  });
  if (res.getResponseCode() >= 300) {
    throw new Error("GitHub API error " + res.getResponseCode() + ": " + res.getContentText());
  }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
