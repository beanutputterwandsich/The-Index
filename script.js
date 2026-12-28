const subjects = [
  "a familiar place you pass each day",
  "an object you have not used recently",
  "a song you have not heard in some time",
  "a small task you have postponed",
  "a sentence you have been meaning to write",
  "something you usually overlook",
  "a book or story you remember",
  "a quiet moment during your day",
  "an ordinary object near you",
  "a detail in your surroundings",
  "a memory you would like to record",
  "a creative idea you have not explored"
];

const instructions = [
  "Write down three details about",
  "Spend five minutes observing",
  "Make a small sketch inspired by",
  "Write one sentence describing",
  "Find something interesting about",
  "Record three words associated with",
  "Think of a new way to describe",
  "Organize your thoughts about"
];

const endings = [
  "Keep the result for your own records.",
  "Do not explain your reasoning unless you wish to.",
  "Leave everything as you found it.",
  "Complete this before the day concludes.",
  "No further action is required."
];

function hash(text) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i++) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

const now = new Date();
const key = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, "0"),
  String(now.getDate()).padStart(2, "0")
].join("-");

const seed = hash("INDEX-" + key);

const prescript = `${instructions[seed % instructions.length]} ${subjects[Math.floor(seed / 13) % subjects.length]}. ${endings[Math.floor(seed / 97) % endings.length]}`;

document.getElementById("date").textContent = key;
document.getElementById("number").textContent = "NO. " + (seed % 9000 + 1000);
document.getElementById("prescript").textContent = prescript;

// Save the daily record in this browser.
let records = {};
try {
  records = JSON.parse(localStorage.getItem("indexArchive") || "{}");
} catch {
  records = {};
}

if (!records[key]) {
  records[key] = prescript;
  localStorage.setItem("indexArchive", JSON.stringify(records));
}

const archive = document.getElementById("archive");

document.getElementById("archiveButton").addEventListener("click", () => {
  archive.hidden = !archive.hidden;
  document.getElementById("archiveButton").textContent =
    archive.hidden ? "VIEW ARCHIVE ＋" : "HIDE ARCHIVE －";

  if (!archive.hidden) {
    const entries = document.getElementById("entries");
    entries.replaceChildren();

    Object.keys(records).sort().reverse().forEach(date => {
      const article = document.createElement("article");
      article.className = "entry";

      const time = document.createElement("time");
      time.textContent = date;

      const text = document.createElement("p");
      text.textContent = records[date];

      article.append(time, text);
      entries.append(article);
    });
  }
});

const dialog = document.getElementById("about");

document.getElementById("aboutButton").addEventListener("click", () => dialog.showModal());
document.getElementById("close").addEventListener("click", () => dialog.close());
