// Usage: npm run new-tarot [-- YYYY-MM-DD]
// Creates a new tarot post for today (or the given date), reusing the most recent
// post's front-matter with the title and date updated and an empty body.
import fs from "node:fs";
import path from "node:path";

const dir = "content/posts/tarot";

const pad = (n) => String(n).padStart(2, "0");
const now = new Date();
const date =
  process.argv[2] || `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  console.error(`Invalid date "${date}" (expected YYYY-MM-DD)`);
  process.exit(1);
}

const target = path.join(dir, `${date}.md`);
if (fs.existsSync(target)) {
  console.error(`${target} already exists`);
  process.exit(1);
}

const latest = fs
  .readdirSync(dir)
  .filter((f) => /^\d{4}-\d{2}-\d{2}\.md$/.test(f))
  .sort()
  .pop();

const [y, m, d] = date.split("-").map(Number);
const title = new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

// Keep the front-matter only; the body starts empty with a card placeholder.
const frontMatter = fs
  .readFileSync(path.join(dir, latest), "utf8")
  .match(/^---\n[\s\S]*?\n---\n/)[0]
  .replace(/^title:.*$/m, `title: ${title}`)
  .replace(/^date:.*$/m, `date: ${date}`);

const content = `${frontMatter}\n\n<tarot-card name=""></tarot-card>\n`;

fs.writeFileSync(target, content);
console.log(`Created ${target} (from ${latest})`);
