// Build self-contained SVGs from the live portfolio sources. No network access required.
// Usage: node tools/profile-charts.mjs /path/to/site/portfolio
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const src = process.argv[2];
assert(src, 'Provide the path to the portfolio directory on the website source branch.');
const html = readFileSync(join(src, 'index.html'), 'utf8');
const asset = name => readFileSync(join(src, 'assets/terrain', name));
const series = id => JSON.parse(html.split(`id="${id}" type="application/json">`)[1].split('</script>')[0]);
const [purple, teal, rust] = ['#6142b3', '#08726b', '#ad4222'];
const ink = '#1a1823', muted = '#514e60', grid = '#d8d2df';
const palette = [purple, teal, rust];
const pos = n => +n.toFixed(3);
const text = (x, y, value, size=19, color=ink, weight=400, anchor='start') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}">${value}</text>`;
const path = (d, stroke, width, attrs='') =>
  `<path fill="none" stroke="${stroke}" stroke-width="${width}" d="${d}" ${attrs}/>`;
const dot = (x,y,c,r=6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
// GitHub strips custom README background styles. Keep the heading and graph
// on the same Paper surface, with live Markdown links outside the image.
const paper = readFileSync(join(src, 'css/paper.css'), 'utf8').match(/--site-bg:\s*(#[a-f\d]{6})/i)[1];
const projects = {
  reliability: {
    label: 'INFER OR RECALL?  /  POST-TRAINING',
    heading: 'Choosing an LLM post-training strategy',
    summary: [
      'Can a model apply a rule to a new case, or must it recall a fact? I compared LoRA',
      'and full fine-tuning across 421 original runs and 8 follow-up runs.'
    ]
  },
  sao: {
    label: 'SAO  /  ASYNCHRONOUS RL',
    heading: 'Can one rollout per prompt sustain learning?',
    summary: [
      'I reproduced SAO on MATH. Over the last 50 steps, online accuracy averaged',
      '49.3% for SAO, 43.5% for single-rollout DIS and 10.5% for the running mean.'
    ]
  },
  'policy-lag': {
    label: 'KIMI3-ALIGN  /  ASYNCHRONOUS RL',
    heading: 'How does policy lag affect RL training?',
    summary: [
      'Four steps of policy lag raised throughput by 32%. On 256 held-out MATH',
      'problems, accuracy fell from 78.1% to 75.0%.'
    ]
  },
  decision: {
    label: 'JEV-ANY-LLM  /  INFERENCE',
    heading: 'LLM decisions in 12 ms',
    summary: [
      'On AG News, a trained layer-8 classifier made decisions 42.5× faster than',
      'free-text generation. Accuracy rose from 87.05% to 91.73%.'
    ]
  }
};

function card(file, h, title, description, body, animation, w=900) {
  const {label, heading, summary} = projects[file];
  const inset = 28, top = 171, scale = (900 - 2*inset)/w;
  const height = Math.ceil(top + scale*h + inset);
  const result = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="900" height="${height}" viewBox="0 0 900 ${height}" role="img" aria-labelledby="title desc">
<title id="title">${heading}</title><desc id="desc">${summary.join(" ")} ${title}. ${description}</desc>
<style>
text{font-family:"Segoe UI",Arial,sans-serif;font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:no-preference){
${animation}
}
</style>
<rect width="900" height="${height}" fill="${paper}" rx="14"/>
<text x="31" y="38" font-size="15" font-weight="700" fill="${purple}" letter-spacing="1.3">${label}</text>
<text x="29" y="82" font-size="37" letter-spacing="-.8" style="font-family:Georgia,'Times New Roman',serif" fill="${ink}">${heading}</text>
${summary.map((line, i) => text(31, 118 + i*29, line, 21)).join('\n')}
<g transform="translate(${inset} ${top}) scale(${scale})">
<rect width="${w}" height="${h}" fill="#fff" stroke="${grid}" stroke-width="${1/scale}" rx="${10/scale}"/>
${body.join('\n')}
</g>
</svg>\n`;
  writeFileSync(new URL('../profile/'+file+'.svg',import.meta.url),result);
}

// The moving target pauses at 99%. Every change in the count happens at an observed score.
function recall() {
  const runs = series('recall-points').dev_selected_test_pct;
  const names = ['LoRA · 8e−4','LoRA · 2e−4','Full-FT'];
  const count = (i,v) => runs[i].filter(n=>n>=v).length;
  assert.deepEqual(runs.map((_, i)=>count(i,99)), [3,6,8]);
  assert.deepEqual(runs.map((_, i)=>count(i,100)), [1,1,8]);
  const x = v => pos(69+(v-95)*108);
  const y = n => 276-23*n;
  const body=[text(31,40,'How many runs meet the accuracy target?',27,ink,650),
    text(31,68,'1,024 facts  ·  Four training forms  ·  Eight paired runs',18,muted),
    '<rect x="648" y="19" width="231" height="319" rx="12" fill="#f3f0f8"/>',
    text(671,53,'ACCURACY TARGET',16,muted,650)];
  for(let n=0;n<=8;n+=2){
    body.push(path('M69 '+y(n)+'H609',grid,1.6,'stroke-dasharray="4 5"'),text(50,y(n)+6,n+'/8',17,muted,400,'end'));
  }
  for(let n=95;n<=100;n++)body.push(text(x(n),306,n+'%',17,muted,400,'middle'));
  body.push(text(339,337,'Target accuracy',17,muted,500,'middle'));
  const css=[], duration='10s';
  // Interpolate in accuracy space, with an extended stop to read the reference result.
  const scale = Array.from({length:51},(_,i)=>(950+i)/10);
  const timeOf = v => v<=99 ? (v-95)*46/4 : 67+(v-99)*21;
  const animate = (cls, frames, timing='linear') => {
    css.push(`.${cls}{animation:${cls} ${duration} ${timing} infinite}@keyframes ${cls}{${frames}}`);
  };
  const cursor = scale.map(v=>pos(timeOf(v))+'%{transform:translateX('+pos(x(v)-x(99))+'px)}').join('');
  animate('cursor',cursor,'step-end');
  const targetFrames = [];
  for(let n=950;n<=1000;n++){
    const v=n/10,cls='t'+n;
    const a=timeOf(v);
    const b=n===1000?100:timeOf((n+1)/10);
    targetFrames.push(`<g class="${cls}" opacity="${n===990?1:0}">${text(671,101,v.toFixed(1)+'%',42,purple,650)}</g>`);
    animate(cls,(a?'0%{opacity:0}':'')+pos(a)+'%{opacity:1}'+pos(b)+'%{opacity:0}','step-end');
  }
  body.push(...targetFrames,path('M671 119H856','#dcd6e8',1.5));
  body.push('<g class="cursor">'+path('M501 85V277','#847a9d',2,'stroke-dasharray="5 5"')+'</g>');
  runs.forEach((values,i)=>{
    const c=palette[i], start=count(i,95), thresholds=[...new Set(values.filter(v=>v>=95&&v<100))].sort((a,b)=>a-b);
    const stops=[[0,start]];
    let d='M69 '+y(start);
    for(const v of thresholds) {
      const n=values.filter(k=>k>v).length;
      d+='H'+x(v)+'V'+y(n);
    }
    // Compute the readout from the exact displayed target, including 100.0%.
    for(const v of scale) {
      const n=count(i,v);
      if (n!==stops.at(-1)[1]) stops.push([timeOf(v),n]);
    }
    d+='H609';
    body.push(path(d,c,4,'stroke-linejoin="round"'));
    const yy=161+i*68;
    body.push(dot(678,yy-6,c),text(696,yy,names[i],19,ink,600));
    let yframes='';
    stops.forEach(([t,n],j)=>{
      const end=stops[j+1]?.[0]??100,cls='counter'+i+'x'+n;
      yframes+=pos(t)+'%{transform:translateY('+(y(n)-y(count(i,99)))+'px)}';
      const bars=Array.from({length:8},(_,k)=>`<rect x="${673+k*18}" y="${yy+12}" width="14" height="11" rx="2" fill="${k<n?c:'#dfdbe8'}"/>`).join('');
      body.push(`<g class="${cls}" opacity="${n===count(i,99)?1:0}">${text(853,yy,n+'/8',21,c,700,'end')}${bars}</g>`);
      animate(cls,(t?'0%{opacity:0}':'')+pos(t)+'%{opacity:1}'+pos(end)+'%{opacity:0}','step-end');
    });
    animate('y'+i,yframes,'step-end');
    body.push(`<g class="cursor"><g class="y${i}"><circle cx="501" cy="${y(count(i,99))}" r="6.5" stroke="${c}" fill="white" stroke-width="4"/></g></g>`);
  });
  card('reliability',356,'Run reliability as the accuracy target rises','At 99% accuracy, the two LoRA recipes pass in 3 and 6 of 8 runs. Full fine-tuning passes in all 8.',body,css.join('\n'));
}

// Embed the original figures unchanged. The reveal uses their calibrated training-step axes.
function sao() {
  const body=[],css=[];
  for(const [i,key] of ['acc','reward'].entries()){
    const png=asset('math-hard-'+key+'.png');
    assert.equal(png.readUInt32BE(16),1472);
    assert.equal(png.readUInt32BE(20),736);
    const x=i?114:106, end=1414;
    body.push(`<g class="panel${i}" opacity="${1-i}" transform="translate(15 11)">
<image width="1472" height="736" xlink:href="data:image/png;base64,${png.toString('base64')}"/>
<clipPath id="clip${i}"><rect x="${x}" y="62" width="${end-x+2}" height="574"/></clipPath>
<g clip-path="url(#clip${i})"><g opacity="0" class="sweep${i}">
<rect x="${x}" y="62" width="1310" height="574" fill="white" opacity=".78"/>
<path d="M${x} 62V636" stroke="${purple}" stroke-width="4"/>
</g></g></g>`);
    css.push(`.sweep${i}{animation:scan${i} 10s linear infinite}
@keyframes scan${i}{0%{transform:translateX(0);opacity:0}3%{transform:translateX(0);opacity:1}72%{transform:translateX(${end-x}px);opacity:1}73%,100%{transform:translateX(${end-x}px);opacity:0}}`);
  }
  css.push('.panel0{animation:acc 20s step-end infinite}.panel1{animation:reward 20s step-end infinite}@keyframes acc{0%{opacity:1}50%{opacity:0}}@keyframes reward{0%{opacity:0}50%{opacity:1}}');
  card('sao',758,'SAO on MATH over 1,000 training steps','The original accuracy and reward figures alternate every ten seconds. Faint traces show individual updates.',body,css.join('\n'),1502);
}

function policy(){
  const runs=series('lag-points');
  assert.deepEqual(runs.map(a=>a.length),[200,200]);
  const x=i=>pos(75+790*i/199),y=v=>pos(251-(v-.25)*530);
  const body=[text(30,39,'Training reward with and without policy lag',26,ink,650),
    text(30,66,'Qwen3-4B-Instruct  ·  200 updates  ·  Raw reward and trailing 20-step mean',18,muted)];
  for(let n of [.25,.35,.45,.55])body.push(text(60,y(n)+6,n,17,muted,400,'end'),path('M75 '+y(n)+'H865',grid,1.5,'stroke-dasharray="4 5"'));
  for(let n of [1,50,100,150,200])body.push(text(x(n-1),277,n,17,muted,400,'middle'));
  body.push('<clipPath id="reveal"><rect class="window" x="75" width="793" y="80" height="178"/></clipPath>');
  const traces=[];
  for(const [i,values] of runs.entries()){
    const mean=values.map((_,j)=>{const a=values.slice(Math.max(j-19,0),j+1);return a.reduce((p,v)=>p+v,0)/a.length});
    for(const [k,line] of [values,mean].entries()){
      const d='M'+line.map((v,j)=>x(j)+' '+y(v)).join('L');
      traces.push(path(d,palette[i],k?3.6:1.7,'stroke-linejoin="round" opacity="'+(k?1:.25)+'"'));
    }
    const p=33+i*429;
    body.push(dot(p+4,316,palette[i]),text(p+19,322,i?'Lag 4':'Lag 0',20,palette[i],650),text(p+93,322,i?'43.3 steps/h  ·  75.0% on MATH':'32.8 steps/h  ·  78.1% on MATH',19,ink,500));
  }
  body.push('<defs><g id="curves">'+traces.join('')+'</g></defs>');
  body.push('<use xlink:href="#curves" opacity=".13"/><use xlink:href="#curves" clip-path="url(#reveal)"/>');
  body.push('<path class="scan" opacity="0" stroke="#726987" stroke-width="2" d="M75 89V252"/>');
  const css='.window{animation:reveal 9s linear infinite}.scan{animation:scan 9s linear infinite}@keyframes reveal{0%{transform:translateX(-793px)}72%,100%{transform:translateX(0)}}@keyframes scan{0%{opacity:1;transform:translateX(0)}72%{opacity:1;transform:translateX(790px)}73%,100%{opacity:0;transform:translateX(790px)}}';
  card('policy-lag',349,'Policy lag and training reward','Faint lines show complete raw traces. Each final checkpoint was evaluated on 256 held-out MATH problems.',body,css);
}

function inference(){
  const source=asset('terrain.js').toString();
  const matches=source.match(/time \? (\[[\d., ]+\]) : (\[[\d., ]+\])/);
  const [latency,accuracy]=matches.slice(1).map(JSON.parse);
  const body=[text(31,40,'LLM decisions on AG News',27,ink,650),text(31,69,'Qwen3.5-4B  ·  Free-text generation vs. a trained layer-8 classifier',18,muted)];
  for(const [i,values] of [latency,accuracy].entries()){
    const x=33+i*435;
    body.push(text(x,111,i?'Accuracy':'Latency',21,ink,650));
    for(const [j,n] of values.entries()){
      const y=143+j*42,w=pos(193*n/(i?100:520));
      body.push(text(x,y+6,j?'Layer 8':'Free text',18,muted),`<rect x="${x+96}" y="${y-8}" width="193" height="16" rx="3" fill="#efedf4"/><g transform="translate(${x+96} ${y-8})"><rect class="bar" width="${w}" height="16" rx="2" fill="${j?teal:purple}"/></g>`,text(x+401,y+6,n.toFixed(2)+(i?'%':' ms'),19,ink,600,'end'));
    }
  }
  card('decision',222,'Decision speed and accuracy on AG News','Layer 8 takes 12.04 ms per decision versus 511.05 ms for generation.',body,'.bar{animation:grow 6s ease-in-out infinite}@keyframes grow{0%{transform:scaleX(0)}34%,96%{transform:scaleX(1)}100%{transform:scaleX(0)}}');
}
recall();
sao();
policy();
inference();
