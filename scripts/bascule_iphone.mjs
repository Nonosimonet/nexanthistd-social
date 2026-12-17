// Le jour ou Carat sort sur iPhone : node scripts/bascule_iphone.mjs
// Tous les reels encore dans posts/queue passent a leur version « out now on iPhone »
// (video et legende en _iphone). Avec --retour, on revient a « coming soon ».
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
const retour = process.argv.includes("--retour");
const change = (p) => {
  const base = p.replace(/_iphone(?=\.\w+$)/, "");
  return retour ? base : base.replace(/(\.\w+)$/, "_iphone$1");
};
for (const f of readdirSync("posts/queue").filter((f) => f.endsWith(".json"))) {
  const chemin = `posts/queue/${f}`;
  const post = JSON.parse(readFileSync(chemin, "utf8"));
  const media = change(post.media), caption = change(post.caption_file);
  if (!existsSync(media) || !existsSync(caption)) { console.log("pas d'autre version :", f); continue; }
  writeFileSync(chemin, JSON.stringify({ ...post, media, caption_file: caption }, null, 2) + "\n");
  console.log("OK", f, "->", media);
}
