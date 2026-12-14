// Run from the repository root after installing Playwright, Edge, FFmpeg
// and building the .NET examples in Release mode.
const { chromium } = require("playwright");
const { execFileSync, spawn } = require("node:child_process");
const { once } = require("node:events");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");

const styles = `
  body { padding: 64px 74px; background: radial-gradient(ellipse at 15% 40%, color-mix(in srgb, var(--tone) 13%, transparent), transparent 65%), #100e18; height:720px; }
  header,footer { display:flex; align-items:center; justify-content:space-between; font: 22px Consolas, monospace; color:var(--tone); }
  header { padding-bottom:28px;border-bottom:1px solid #ffffff26; }
  header strong { font: 600 32px 'Space Grotesk'; letter-spacing:-1.2px; color:white; }
  main { height:452px; display:grid;grid-template-columns:470px 1fr;align-items:center;gap:60px; }
  .event { height:78px;display:flex;align-items:center;gap:18px;position:relative;padding:0 20px;font:24px Consolas, monospace;color:#bcb5cf;border-radius:12px; }
  .event b { border-radius:50%;border:1px solid #746989;width:42px;height:42px;display:grid;place-items:center;font-size:18px; }
  .event:not(:last-child)::after { content:""; position:absolute; left:40px;top:60px;height:36px;border-left:2px solid #66577d; }
  .event.done::after { border-color:var(--tone); }
  .event.active { background:color-mix(in srgb,var(--tone) 14%,transparent);color:var(--tone); }
  .active b,.done b { background:var(--tone); color:#181322; }
  .event span { margin-left:auto;font-size:20px; }
  article h2 { font-size:49px;line-height:1.1;letter-spacing:-2px;margin-bottom:22px; }
  article p { color:#d7d0e1;font-size:28px;line-height:1.43; }
  aside { font:22px Consolas,monospace;color:var(--tone);margin-bottom:24px; }
  footer { border-top:1px solid #ffffff26; padding-top:24px; color:#c5bcd1; }
  pre { margin:68px 0 34px; font:26px/1.95 Consolas,monospace; padding:32px; border:1px solid #484253;border-radius:14px;background:#100f15; }
  pre span {color:var(--tone)}
`;

async function render(page) {
  await page.goto(pathToFileURL(resolve("index.html")).href);
  await page.evaluate(() => document.fonts.ready);
  const data = [];
  for (const lang of ["en", "pt"]) {
    await page.locator('[data-language="' + (lang === "pt" ? "pt-BR" : "en") + '"]').click();
    const cases = await page.locator(".case").evaluateAll(nodes => nodes.map(node => ({
      id: node.id,
      project: node.querySelector(".project-type").textContent,
      tone: node.style.getPropertyValue("--ink"),
      caption: node.querySelector(".sequence figcaption b").textContent,
      steps: Array.from(node.querySelectorAll("li"), row => ({
        name: row.querySelector("button span:nth-child(2)").textContent,
        value: row.querySelector("code").textContent,
        title: row.querySelector("strong").textContent,
        text: row.querySelector("p").textContent
      }))
    })));
    for (const study of cases) data.push({ ...study, lang });
  }
  await page.addStyleTag({content: styles});
  const output = execFileSync("dotnet", ["samples/bin/Release/net10.0/Portfolio.dll"], {encoding:"utf8"});
  const lines = output.split(/\r?\n/).filter(line => line.startsWith("PASS  IncidentOps"));
  if (lines.length !== 5) throw new Error("Missing example checks");
  await page.evaluate(lines => {
    document.body.style.setProperty("--tone", "#76e2cc");
    document.body.innerHTML = '<header><strong>IncidentOps</strong> C# / Independent example</header><pre><span>$</span> dotnet run --project samples\n\n</pre><footer>Bruno Rocha <span>Program.cs</span></footer>';
    const pre = document.querySelector("pre");
    for (const line of lines) {
      const pass = document.createElement("span");
      pass.textContent = line.slice(0,4);
      pre.append(pass, line.slice(4) + "\n");
    }
  },lines);
  await page.screenshot({path:"assets/images/incident-checks.png"});

  for (const study of data) {
    const slug = study.id + "-" + study.lang;
    const encoder = spawn("ffmpeg", ["-v","error","-y","-f","image2pipe","-framerate","20","-vcodec","mjpeg","-i","-",
      "-vf","drawbox=x=0:y=712:w=1280:h=8:c=0x40384c:t=fill,format=yuv420p",
      "-an","-c:v","libx264","-threads","3","-crf","18","-movflags","+faststart","assets/video/"+slug+".mp4"],
      {windowsHide:true,stdio:["pipe","ignore","inherit"]});
    const finished = once(encoder,"close");
    for (let index=0; index<study.steps.length; index++) {
      await page.evaluate(({study,index}) => {
        const step = study.steps[index];
        document.body.style.setProperty("--tone", study.tone);
        const list = study.steps.map(({name,value},i) =>
          '<div class="event '+(i===index?'active':i<index?'done':'')+'"><b>0'+(i+1)+'</b>'+name+'<span>'+value+'</span></div>').join("");
        document.body.innerHTML = '<header><strong>'+study.project+'</strong>'+study.caption+'</header><main><section>'+list+
          '</section><article><aside>0'+(index+1)+' / 04</aside><h2>'+step.title+'</h2><p>'+step.text+
          '</p></article></main><footer>Bruno Rocha <span>brunorocha-swe.github.io</span></footer>';
        if (document.querySelector("article").offsetHeight > 445) throw Error("Caption overflow");
      },{study,index});
      let frame;
      for (let tick=0; tick<110; tick++) {
        if (tick<=12) {
          await page.evaluate(t => {
            const progress = 1-Math.pow(1-t/12,3);
            const text = document.querySelector("article");
            text.style.transform = "translateY("+ (1-progress)*26 +"px)";
            text.style.opacity = 0.15 + progress*0.85;
            document.querySelector(".active").style.transform = "translateX("+progress*12+"px)";
          },tick);
          frame = await page.screenshot({type:"jpeg",quality:95});
          if (index===0 && tick===12)
            await page.screenshot({path:"assets/images/"+slug+".jpg",quality:88});
        }
        if (!encoder.stdin.write(frame)) await once(encoder.stdin,"drain");
      }
    }
    encoder.stdin.end();
    if ((await finished)[0] !== 0) throw Error("FFmpeg failed");
    console.log(slug);
  }
}

(async () => {
  const browser = await chromium.launch({channel:"msedge"});
  try {
    await render(await browser.newPage({viewport:{width:1280,height:720}, reducedMotion:"reduce"}));
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
