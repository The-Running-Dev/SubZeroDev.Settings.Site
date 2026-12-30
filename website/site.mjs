// One entry per site. Every statement comes from the named repository's source on 2026-12-30.
const gh = (r) => `https://github.com/The-Running-Dev/SubZeroDev.${r}`;

export const site = { name: "settings", title: "Settings", projects: "Settings", group: "Developer Tools",
  card: "Claude Code and Codex settings, the same on every machine.",
  headline: "The Same Agent Settings on Every Machine",
  intro: "A personal setup that shares Claude Code and Codex settings between machines through Dropbox, with git as the change history.",
  picture: (h) => h.flow(["Machine A", "Shared folder and git history", "Machine B"], "Changes go both ways"),
  overview: (h) => h.part("What the Source Shows", ["Folders are linked into the shared repository.", "Files are copied in whichever direction changed since the last sync.", "Anything overwritten is backed up.", "Credentials, sessions, history and caches are not synced."]),
  docs: (h) => h.head("A Sync") + h.p("It runs at logon and every 5 minutes, or by hand. It first merges what the other machine pushed, then commits and pushes its own changes. If both sides changed a file, the newer one wins and the other is backed up.") + h.p("The settings themselves are private.") };
