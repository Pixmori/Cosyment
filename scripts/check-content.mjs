import { readdirSync, readFileSync } from "node:fs";
const topics = ["ai","technology","internet","reviews","future","developer"];
let count=0;
for (const locale of ["en","zh"]) for (const name of readdirSync(`content/blog/${locale}`).filter(n=>n.endsWith(".md"))) {
  const file=`content/blog/${locale}/${name}`;
  const raw=readFileSync(file,"utf8").replace(/^\uFEFF/,"");
  const match=raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match || !match[2].trim()) throw new Error(`Missing content: ${file}`);
  const fields=Object.fromEntries(match[1].split(/\r?\n/).filter(l=>l.includes(":")).map(l=>[l.slice(0,l.indexOf(":")).trim(),l.slice(l.indexOf(":")+1).trim().replace(/^["']|["']$/g,"")]));
  for (const key of ["title","description","date","category","readingTime"]) if (!fields[key]) throw new Error(`Missing ${key}: ${file}`);
  for (const key of ["date","updated"]) if (fields[key] && (!/^\d{4}-\d{2}-\d{2}$/.test(fields[key]) || Number.isNaN(Date.parse(fields[key])) || new Date(fields[key]).toISOString().slice(0,10)!==fields[key])) throw new Error(`Invalid ${key}: ${file}`);
  if (fields.topic && !topics.includes(fields.topic)) throw new Error(`Invalid topic: ${file}`);
  if (fields.cover && (!/^(https:\/\/|\/(?!\/))/.test(fields.cover) || !fields.coverAlt)) throw new Error(`Invalid cover or missing alt: ${file}`);
  if(fields.sources && (!Array.isArray(JSON.parse(fields.sources)) || JSON.parse(fields.sources).some(x=>typeof x!=="string" || !x.startsWith("https://")))) throw new Error(`Invalid sources: ${file}`);
  count++;
}
console.log(`Validated ${count} articles`);
