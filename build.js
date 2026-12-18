const fs = require('node:fs');
const {episodes} = require('./series.json');
const repo = 'https://github.com/RyanBowie/odin-and-solaire';
const url = 'https://ryanbow230.com/odin-and-solaire/';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const time = s => Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const write = (path, text) => fs.writeFileSync(path,text.trim()+'\n');
const cast = [
  ['Odin','Tuxedo coat, black nose, white paws. Compare the wink with the leap out of his pod.'],
  ['Solaire','Black coat and round golden eyes. The lower door panel gives a reference for his size.'],
  ['Pigeon','Slate wings, iridescent neck and an orange eye. Keep the stare deadpan.'],
  ['Ryan','Long chestnut hair, full beard and a black hoodie. Keep the face free of glasses.']
];
const sheet = name => 'characters/'+name.toLowerCase()+'.jpg';
for (const [name] of cast) if(!fs.statSync(sheet(name)).size) throw Error(name);
const newest = episodes[0];
if(!newest || new Set(episodes.map(e=>e.id)).size !== episodes.length) throw Error('Check episode IDs');
const links = episodes.map(e=>`<a href="#episode-${e.id}">Episode ${e.id}</a>`).join(' ');
function article(e){
  const d='episodes/'+e.id+'/';
  if(!/^\d{2,}$/.test(e.id)||e.history.length!==e.cut||e.chapters.some(([s],i)=>s<0||s>=e.duration||(i&&s<=e.chapters[i-1][0]))) throw Error(e.id);
  for(const f of ['poster.jpg','episode.mp4','en.vtt','timeline.tsv','snow-prompt.txt',...e.history.map((_,i)=>'cut-'+(i+1)+'.jpg')]){
    if(!fs.statSync(d+f).size) throw Error(f);
  }
  return `<article id="episode-${e.id}">
  <section class="watch">
   <div class="intro"><p class="meta">Episode ${e.id} &nbsp; / &nbsp; ${time(e.duration)} &nbsp; / &nbsp; Cut ${e.cut}</p>
    <h2>${esc(e.title)}</h2><p>${esc(e.synopsis)}</p>
    <a class="action" href="#cuts-${e.id}">How the episode changed ↓</a>
   </div>
   <video controls playsinline preload="none" poster="${d}poster.jpg" aria-label="Episode ${e.id}" src="${d}episode.mp4"><track kind="captions" src="${d}en.vtt" srclang="en" label="English"><a href="${d}episode.mp4">Open video</a></video>
  </section>
  <nav class="chapters" aria-label="Scenes in episode ${e.id}">${e.chapters.map(([s,label])=>`<a href="${d}episode.mp4#t=${s}" data-seconds="${s}"><b>${time(s)}</b>${esc(label)}</a>`).join('')}</nav>
  <section class="history" id="cuts-${e.id}"><p class="meta">Production diary &nbsp; / &nbsp; ${e.date}</p>
  <h2>From the first cut to the final frame</h2>
  <div class="picker" aria-label="Select a cut" role="group">${e.history.map((_,i)=>`<button aria-pressed="${!i}" type="button">v${i+1}</button>`).join('')}</div>
  <div aria-live="polite">${e.history.map(([title,note],i)=>`<section class="cut"><img src="${d}cut-${i+1}.jpg" alt="Episode ${e.id}, version ${i+1}. ${esc(title)}" width="1280" height="720" loading="lazy"><div><p class="meta">Cut ${String(i+1).padStart(2,'0')} / ${String(e.cut).padStart(2,'0')}</p><h3>${esc(title)}</h3><p>${esc(note)}</p></div></section>`).join('')}</div>
  </section>
  <section class="models"><h2>How I made it</h2><div class="tools">${e.models.map(([name,id,body])=>`<div><h3>${esc(name)}</h3><code>${esc(id)}</code><p>${esc(body)}</p></div>`).join('')}
  <div><h3>Editing &amp; sound</h3><code>Codex · Python · FFmpeg</code><p>${esc(e.edit)}</p></div></div>
  <div class="sources"><a href="${d}snow-prompt.txt">Read the snow prompt ↗</a><a href="${d}timeline.tsv" download>Download edit timeline ↓</a><a href="${repo}/tree/main/${d}">Episode files ↗</a></div></section></article>`;
}
write('index.html',`<!doctype html>
<html lang="en-GB"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Odin &amp; Solaire · An anime series by Ryan Bowen</title>
<meta name="description" content="Watch Odin and Solaire after dark. Explore the models, prompts and edits behind Ryan Bowen’s animated cat series.">
<link rel="canonical" href="${url}"><meta property="og:title" content="Odin &amp; Solaire"><meta property="og:image" content="${url}episodes/${newest.id}/poster.jpg">
<link rel="stylesheet" href="/rb/theme.css"><link rel="stylesheet" href="series.css">
<script src="series.js" defer></script><script src="/rb/chrome.js"></script></head>
<body><main>
<header><div><p class="meta">An anime series by Ryan Bowen</p><h1>Odin <span>&amp;</span> Solaire</h1></div>
<nav>${links}<a href="#cast">Character sheets</a><a href="${repo}">GitHub ↗</a></nav></header>
${episodes.map(article).join('')}
<section class="cast" id="cast"><p class="meta">Visual references / Episode 01</p><h2>Character sheets</h2>
<div class="portraits">${cast.map(([name,notes])=>`<a href="${sheet(name)}"><img src="${sheet(name)}" loading="lazy" width="1536" height="1140" alt="${name}. ${esc(notes)}"></a>`).join('')}</div></section>
<aside>More cats from Ryan Bowen &nbsp; <a href="/cat-benchmarks/">Cat Benchmarks ↗</a> &nbsp; <a href="/bellweather/">Bellweather ↗</a></aside>
</main></body></html>`);
write('README.md',`# Odin & Solaire

[Watch the series](${url}) · [Episode data](series.json) · [Cat Benchmarks](https://ryanbow230.com/cat-benchmarks/)

Two real cats, one sleeping human and an increasingly unreliable sense of scale. This is Ryan Bowen’s production diary for an AI-assisted anime series. Each episode records the tools, decisions and retakes behind the finished film.

[![Odin and Solaire](episodes/${newest.id}/poster.jpg)](${url})

| Episode | Date | Length | Models | Final cut |
| --- | --- | --- | --- | --- |
${episodes.map(e=>`| [${e.id} · ${e.title}](episodes/${e.id}/) | ${e.date} | ${time(e.duration)} | ${e.models.map(m=>m[0]).join(' · ')} | v${e.cut} |`).join('\n')}

## Character sheets

Each sheet combines a portrait, two action or scale references and continuity notes from the approved film.

${cast.map(([name,notes])=>`- [${name}](${sheet(name)}) — ${notes}`).join('\n')}

## Keeping the record

The version numbers describe edits made during production. The archive keeps one frame and one note per cut, plus the final film. The model names document what was used. The edits are not independent model tests.

To add an episode, create a numbered folder under episodes, prepend an entry to series.json and run \`node build.js\`. The build checks the chapter times and episode assets and regenerates the site and readmes. Commit the outputs with the new episode. GitHub Pages serves the root of main, with shared styles from ryanbow230.com.

Only the finished animation, selected animated frames, captions, production notes, timeline and selected prompt are published. Original photos, reference videos and service logs stay private.
`);
for(const e of episodes) write('episodes/'+e.id+'/README.md',`# Episode ${e.id} · ${e.title}

[Watch episode ${e.id}](${url}#episode-${e.id}) · [MP4](episode.mp4) · [Captions](en.vtt) · [Timeline](timeline.tsv) · [Snow prompt](snow-prompt.txt)

${e.synopsis}

## Models and edit

${e.models.map(([name,id,body])=>`- **${name}** (\`${id}\`) — ${body}`).join('\n')}

${e.edit}

## The cuts

${e.history.map(([t,n],i)=>`### [v${i+1} · ${t}](cut-${i+1}.jpg)\n\n${n}`).join('\n\n')}
`);
