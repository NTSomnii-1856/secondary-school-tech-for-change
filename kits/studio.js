const art = y => {
const sketch={
6:`<g transform="rotate(-6 130 90)">
<rect x="44" y="23" width="147" height="106" rx="9" fill="#fffffb"/>
<path d="M44 43 H191M57 33h2m7 0h2m7 0h2"/>
<path fill="#f49a39" d="M57 63q12-22 29-8h32v18H88l-5 5h-9l-5-5H57Z"/>
<path fill="#58bfff" d="M57 73h12l5 5h9l5-5h42v21H88l-5 5h-9l-5-5H57Z"/>
<path fill="#b094ff" d="M57 94h12l5 5h9l5-5h20v19H88l-5 5h-9l-5-5H57Z"/>
<path d="M94 84h20M69 105h15"/><path d="M148 91l2-32 31 16Z" fill="#71c67f"/>
</g><g transform="rotate(10 205 100)"><path d="M175 89l49 21-19 6-7 20Z" fill="#fff"/><path d="M209 88l9-10m1 18 15-3m-38-16-1-12"/></g>`,
7:`<path d="M53 88l98-32 64 30v33l-97 32-65-31Z" fill="#408b88"/><path d="M53 88l65 32 97-34-64-30Z" fill="#fff"/><path d="M118 120v31"/><path d="M184 123v-10m10 7V110m10 7V107"/>
<path d="M86 63v16c0 25 68 25 68 0V63" fill="#b54a36"/><ellipse cx="120" cy="63" rx="34" ry="17" fill="#ff7855"/><path d="M101 61q8-8 22-6" stroke="white"/>
<circle cx="174" cy="83" r="7" fill="#f9de56"/>
<path d="M120 32V16M95 38 84 23m64 13 10-13m30 48 10-10m-15 3 2-9"/>
<path d="M53 106q-39-21-26-42 6-10 26-9" fill="none"/>`,
8:`<path d="M53 26h154q11 0 11 11v86q0 12-11 12H53q-11 0-11-12V37q0-11 11-11" fill="#493972"/>
<rect x="41" y="18" width="177" height="107" rx="12" fill="#fff"/>
<path d="M57 30v4m144-4v4M57 111v4m144-4v4"/>
<g fill="#ff7755"><circle cx="84" cy="48" r="9"/><rect x="67" y="74" width="34" height="29" rx="6"/></g>
<g fill="#fbd251"><circle cx="130" cy="48" r="9"/><rect x="113" y="74" width="34" height="29" rx="6"/></g>
<g fill="#63c78b"><circle cx="176" cy="48" r="9"/><rect x="159" y="74" width="34" height="29" rx="6"/></g>
<path d="M113 47h-7m40-1h8M119 34l-4-5m25 5 5-6M130 32v-8M81 86l3-3v12m42-10q4-6 8 0l-8 10h8m38-12q12 0 4 6 8 6-4 6" fill="none"/>
<path d="M218 80h9q22 0 17 20t-3 30" fill="none"/>`,
9:`<path d="M32 63l53-36 53 36v68H32Z" fill="#ffdc72"/><path d="M22 62l63-44 64 44-7 8-57-40-57 40Z" fill="#fff"/>
<path d="M32 81h106M32 103h106m-74 14h41M45 138h80"/>
<g fill="#fff"><path d="M68 57l9-6 9 6v11l-9 5-9-5Z"/><path d="M86 57l9-6 9 6v11l-9 5-9-5Z"/></g>
<path d="M57 91h51q8 0 11 12t26 9" fill="none"/><circle cx="54" cy="91" r="5" fill="#70c196"/>
<rect x="129" y="73" width="103" height="65" rx="7" fill="#fff"/>
<path d="M142 84v39h77" fill="none"/><path d="M149 112l17-18 17 11 18-21 17 8" stroke="#085d55" fill="none"/>
<path d="M125 138h112l-6 8h-99Z" fill="#f6835b"/><path d="M175 45l7-21 8 19 17 4-17 6-8 15-7-16-17-5Z" fill="#fff"/>`
};
return `<svg class="art" viewBox="0 0 260 164" aria-hidden="true"><g fill="none" stroke="#1b3534" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round">${sketch[y]}</g></svg>`;
};

'use strict';
const {years,phase,kits,langs,sources,coverage,levels,habits}=window.library;
const main=document.querySelector('main');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const href=(hash,label,cl='')=>`<a class="${cl}" href="#${hash}">${esc(label)}</a>`;
const link=([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener" class="link">${esc(label)}</a>`;
const list=arr=>`<ul>${arr.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const box=(title,body,cl='')=>`<section class="panel ${cl}"><h2>${esc(title)}</h2>${body}</section>`;
const pair=(title,body)=>`<div><p class="label">${esc(title)}</p><p>${esc(body)}</p></div>`;
const fold=(title,body,open='')=>`<details ${open}><summary>${esc(title)}</summary><div>${body}</div></details>`;
const head=(tag,title,brief)=>`<p class="label">${esc(tag)}</p><h1>${esc(title)}</h1><p class="lead">${esc(brief)}</p>`;
const button=(id,label,cl='btn')=>`<button type="button" class="${cl}" data-action="${id}">${esc(label)}</button>`;
const tags=a=>`<div class="tags">${a.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`;
const yearNav=y=>`<nav class="tabs" aria-label="Years">${Object.keys(years).map(n=>href(n,'Year '+n,n===y?'here':'')).join('')}</nav>`;
const navBack=y=>`<div class="back">${href('home','All kits')} <span>/</span> ${href(y,'Year '+y)}</div>`;
const langNames={en:'English',ru:'Русский',zh:'简体中文',he:'עברית'};
let language='en',step=0,prev='',screen='';
const names=['Investigate','Design','Make','Evaluate','AI judgement','Independent change'];
const T={
en:['Your turn','AI partner','Show your work','Next','Back','Before you ask','Ask your AI partner','Check the advice','With AI closed','Copy','Use fictional examples in prompts. Keep your own project results.','Step','Copied','Try this on your own','English guide'],
ru:['Твой ход','Работа с ИИ','Покажи результат','Далее','Назад','Сначала сам','Спроси ИИ','Проверь совет','Закрой ИИ','Копировать','Бери только вымышленные примеры. Если нужен доступ, обратись к учителю.','Шаг','Скопировано','Попробуй самостоятельно','Инструкция на английском'],
zh:['轮到你了','AI 伙伴','展示成果','下一步','上一步','先自己想','向 AI 提问','验证建议','关掉 AI','复制','只用虚构的例子。需要使用权限时，请找老师。','步骤','已复制','独立试一试','英文指南'],
he:['תורכם','שותף בינה מלאכותית','הציגו את העבודה','הבא','הקודם','לפני ששואלים','שאלו את הבינה המלאכותית','בדקו את העצה','אחרי שסוגרים את הבינה המלאכותית','העתקה','השתמשו בדוגמאות מומצאות בלבד. אם צריך גישה, פנו למורה.','שלב','הועתק','נסו בעצמכם','מדריך באנגלית']
};
const fairData=window.library.engineering;
const fairMemo={};
const fairState=k=>fairMemo[k.year]??={pillar:-1,example:false,table:Array(9).fill(''),measure:'',better:'less'};
const drawings=[
'<path d="M7 56 Q7 35 23 35 Q35 35 40 48 Q43 37 57 37 Q72 37 74 56 M20 57V48 M60 56V49"/><circle cx="23" cy="21" r="10"/><circle cx="57" cy="23" r="9"/><path d="M40 23 C20 7 39 5 40 13 C47 2 57 11 40 23Z" fill="#FC9978"/>',
'<path d="M23 33 Q-3 5 18 7 Q32 8 38 25 Q52 1 62 12 Q71 23 51 34" fill="#fff"/><ellipse cx="38" cy="38" rx="25" ry="15" fill="#ffda66"/><path d="M26 26Q19 37 26 50 M39 24Q31 37 38 52 M47 27L51 17 M58 28L65 21 M13 38H6 M30 52L24 58 M43 53L40 59"/><circle cx="54" cy="37" r="1.8" fill="#173a33"/>',
'<path d="M9 55Q37 49 69 55 M38 53Q41 29 56 18"/><path d="M42 37Q37 11 70 7Q69 43 42 37Z M37 43Q36 14 8 19Q7 42 37 43Z" fill="#B3DB75"/><path d="M20 29L39 45 M42 37L56 22"/>'
];
const lensIcon=i=>`<svg width="66" height="56" aria-hidden="true" viewBox="0 0 80 64" fill="none" stroke="#1b423b" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6">${drawings[i]}</svg>`;
function fairExample(k){
 const state=fairState(k),i=state.pillar,r=fairData.routes[i];
 if(!r)return '<p class="choose-tip">Try a pillar above for an example. You can also follow your own idea.</p>';
 return `<div class="ex-note"><p class="label">${esc(r[0])} · A question to explore</p><p>${esc(r[2])}</p>
 <details data-example ${state.example?'open':''}><summary>One possible design · ${esc(r[1])}</summary><div><p>${esc(i===2&&step===4?fairData.standards[k.year].example:r[3][step])}</p>${i===1?link(['Explore the beehive research','../community-project/smart-beehive/']):''}</div></details></div>`
}
function fairTest(k){
 const state=fairState(k);
 return fold('Compare my results · optional',`<p>Use this for a count, time or measurement. Repeat the same task three times for each version. Keep your own record. These figures clear when you reload.</p>
 <label>What did you measure? <input id="unit" maxlength="35" placeholder="e.g. water lost in ml" value="${esc(state.measure)}"></label>
 <label>My aim <select id="aim"><option value="less">A smaller number</option><option value="more" ${state.better==='more'?'selected':''}>A bigger number</option></select></label>
 <div class="calc"><b>Version</b><b>Try 1</b><b>Try 2</b><b>Try 3</b>${['Before','First build','Improved'].map((v,j)=>`<b>${v}</b>${[0,1,2].map(n=>`<input type="number" step="any" inputmode="decimal" aria-label="${v} try ${n+1}" data-value="${3*j+n}" value="${esc(state.table[3*j+n])}">`).join('')}`).join('')}</div>
 <output aria-live="polite" id="compare">${esc(comparison(state))}</output><p>Did you reach the target you agreed? If one trial looks odd, find out why before making a claim.</p>`)
}
function comparison(s){
 const vals=s.table;
 if(vals.some(v=>!v.trim()||!Number.isFinite(Number(v))))return 'Add your nine readings to compare the averages. Leave missing results blank until you can repeat that trial.';
 const means=[0,3,6].map(i=>vals.slice(i,i+3).reduce((a,v)=>a+Number(v)/3,0));
 if(means.some(v=>!Number.isFinite(v)))return 'Check the size of your measurements.';
 const fmt=n=>Number(n.toPrecision(5)).toString();
 const relation=(u,v)=>u===v?'the same as':(u<v)===(s.better==='less')?'better than':'worse than';
 return `Averages${s.measure?' for '+s.measure:''} · Before ${fmt(means[0])} / First build ${fmt(means[1])} / Improved ${fmt(means[2])}. On this measure the last version is ${relation(+fmt(means[2]),+fmt(means[0]))} the starting point and ${relation(+fmt(means[2]),+fmt(means[1]))} the first build.`
}
function fairBuild(k){
 const a=k.steps[step],s=fairState(k);
 const hints=['Walk through an ordinary day. Where does someone struggle, waste a resource or need help?','Try this sentence aloud. “We want to change ___ from ___ to ___ while keeping ___.”','Try three different actions. Could you prevent the problem, warn someone or make the job easier?','Use scrap materials to see if the important action works. Ask a teammate to try it.','Use the same task each time. Write down or show the starting result, first build and retest.','Let the visitor try first. Then tell them what you changed and which result made you change it.'];
 return `<div class="progress" aria-label="Engineering design process">${k.steps.map((v,i)=>button('step'+i,(i+1)+' · '+v[0],step===i?'here':'')).join('')}</div>
 <section class="lens" aria-label="Project choices"><div class="lens-label"><strong>${step===0?'Who or what needs help?':'Your pillar'}</strong><small>Choose any problem. Examples are optional.</small></div>
 ${fairData.routes.map((r,i)=>`<button type="button" class="pillar p${i}" data-pillar="${i}" aria-pressed="${i===s.pillar}">${lensIcon(i)}<span>${esc(r[0])}</span></button>`).join('')}</section>
 <div class="duo fair-duo"><section class="paper"><p class="label">Learn · ${step===1?'Week':'Weeks'} ${fairData.schedule[step]}</p><h2>${esc(a[0])}</h2><p>${esc(a[1])}</p><div id="fairExample" aria-live="polite">${fairExample(k)}</div></section>
 <section class="task"><p class="label">Your turn · ${step+1} of 6</p><h2>${esc(a[2])}</h2>${pair('Show your team',a[3])}
 ${fold('Need a starting point?',`<p>${esc(step===0?k.question:hints[step])}</p>`)}
 ${step===3?fold('Materials you could use',list(k.parts)+`<p>${esc(k.fallback)}</p>`):''}
 ${step===4?fairTest(k):''}
 ${step===5?fold('What the judges look for',list(fairData.standards[k.year].team.map(t=>t[0]+' · '+t[3]))):''}
 <div class="controls">${step?button('prev','Back','plain'):''}${step===5?href(screen+'/show','Show your work','btn'):button('next','Next')}</div></section></div>
 <div class="links"><a class="link" href="fair/year-${k.year}-student-kit.pdf" download>Student kit · PDF ↓</a>${href('engineering/'+k.year,'Year '+k.year+' assessment','link')}</div>`
}
main.addEventListener('click',e=>{
 const b=e.target.closest('button[data-pillar]');if(!b)return;
 const k=kits[screen],s=fairState(k);
 s.pillar=s.pillar===+b.dataset.pillar?-1:+b.dataset.pillar;s.example=false;
 main.querySelectorAll('button[data-pillar]').forEach(v=>v.setAttribute('aria-pressed',String(+v.dataset.pillar===s.pillar)));
 main.querySelector('#fairExample').innerHTML=fairExample(k)
});
main.addEventListener('toggle',e=>{if(e.target.matches('[data-example]')&&e.target.isConnected&&kits[screen]?.id==='fair')fairState(kits[screen]).example=e.target.open},true);
main.addEventListener('input',e=>{
 const t=e.target;if(!t.matches('[data-value],#unit,#aim'))return;
 const s=fairState(kits[screen]);if(t.id==='unit')s.measure=t.value;else if(t.id==='aim')s.better=t.value;else s.table[+t.dataset.value]=t.value;
 main.querySelector('#compare').textContent=comparison(s)
});
function engineering(path){
 const y=['6','7','8','9'].includes(path)?path:'6';
 const group=fairData.standards[y];
 const grid=(titles,rows)=>`<div class="scoregrid">${rows.map(row=>fold(row[0],row.slice(1).map((desc,i)=>pair(titles[i],desc)).join(''))).join('')}</div>`;
 document.title='Year '+y+' assessment · Design a working invention';
 return `${head('Tech for Change  /  Science fair assessment','Design a working invention',kits[y+'-fair'].brief)}
 <nav class="standards" aria-label="Choose assessment year">${Object.entries(fairData.standards).map(([v,g])=>`<a href="#engineering/${v}" class="y${v}" ${v===y?'aria-current="page"':''}><b>Year ${v}</b><span>${esc(g.focus)}</span></a>`).join('')}</nav>
 <section class="year-standard y${y}"><div><p class="label">Year ${y} · What to show</p><h2>${esc(group.goal)}</h2><div class="links">${href(y+'-fair','Open Year '+y+' kit','btn')}${href('lessons/'+y+'/17','Lesson plans','link')}</div></div>
 <div><p class="label">One example · Smart greenhouse</p><p>${esc(group.example)}</p></div></section>
 <div class="links"><a class="link" href="fair/assessment.pdf" download>Assessment guide · PDF ↓</a><a class="link" href="fair-judging.pdf" download>Judging sheets · PDF ↓</a><a class="link" href="fair/year-${y}-student-kit.pdf" download>Year ${y} student kit · PDF ↓</a></div>
 <h2 class="gap">Year ${y} team award · 12 points</h2><p>Ask the team to demonstrate. For each row, choose the highest description they meet. Give 0 for no evidence. Add the four scores. Cost and choice of technology earn no extra marks.</p>
 ${grid(['1 · Starting','2 · Demonstrated','3 · Justified'],group.team)}
 <h2 class="gap">Year ${y} individual assessment</h2><p>Keep one level per skill. Level 3 means the student meets this year’s expectation independently. Level 4 means they can use it in a new situation. Use NE for missing evidence and offer another chance to show the skill.</p>
 ${grid(['1 · With a model','2 · With a prompt','3 · Independently','4 · In a new situation'],group.individual)}
 <h2 class="gap">When to assess</h2>${fairData.checks.map(v=>fold(v[0],pair(v[2],v[1]))).join('')}
 <aside class="note">A student can point, sketch, explain aloud or demonstrate. Keep access tools available. A partner can offer advice to test if AI is unavailable. Use each student’s own decisions to assess individual learning.</aside>
 ${fold('Compare all four years · Smart greenhouse',Object.entries(fairData.standards).map(([yr,g])=>pair('Year '+yr+' · '+g.focus,g.example)).join(''))}`;
}


function home(){
 return `<div class="intro">${head('Years 6 – 9  /  Design & computing','Project kits','Choose your year. Start with a problem, make something and see how it works for someone else.')}</div>
 <div class="years">${Object.entries(years).map(([y,v])=>`<a class="year y${y}" href="#${y}"><div class="artpad">${art(y)}</div><div class="yeartext"><p class="label">Year ${y}</p><h2>${esc(v[0])}</h2><p>${esc(v[1])}</p><strong>See all ${[7,8].includes(+y)?'seven':'five'} kits</strong></div></a>`).join('')}</div>
 <section class="band"><div><p class="label">December + January</p><h2>Create. Code. Change.</h2><p>Years 6–9 · Canva Code competition. Pick one UN goal. Build an app that helps someone.</p></div><div class="quick">${[6,7,8,9].map(y=>href(y+'-sprint','Year '+y+' · Start')).join('')}</div></section>
 <div class="section-title"><h2>Tech for Change · April science fair</h2>${href('plan','See the whole year')}</div>
 <div class="grid2">${[6,7,8,9].map(y=>teaser(y+'-fair')).join('')}</div>`;
}
function teaser(key){
 const k=kits[key],s=k.slot;
 return `<a class="teaser y${k.year}" href="#${key}"><div class="label">Year ${k.year} &nbsp; / &nbsp; ${s[0]} &nbsp; / &nbsp; ${s[1]}</div><h2>${esc(k.title)}</h2><p>${esc(k.id==='fair'?k.goal:k.brief)}</p>${tags(k.skills)}</a>`;
}
function route(y){
 const yr=years[y];
 return `${yearNav(y)}<div class="routehead y${y}"><div>${head('Year '+y+'  /  '+(['7','8'].includes(y)?'Seven':'Five')+' project kits',yr[0],yr[1])}${['7','8'].includes(y)?`<div class="links">${link(['Weekly lessons','../year-'+y+'/'])}${link(['Detailed curriculum','../year-'+y+'/curriculum-map/'])}</div>`:''}</div>${art(y)}</div>
 <div class="links">${href('lessons/'+y,'Year '+y+' lesson plans · PDF','link')}</div><div class="grid2">${Object.keys(kits).filter(key=>kits[key].year===+y).map(teaser).join('')}<aside class="paper"><p class="label">By the end of Year ${y}</p><h2>${esc(yr[3])}</h2><p>${esc(yr[2])}</p>${href('rubric','See how to show your learning','link')}</aside></div>`;
}
function kitSetup(k){
 const src=(k.wires?'':'pico-')+k.id+'.svg';
 const alt=k.wires?k.title+' wiring guide':k.id==='sensors'?'Distance sensor on the left. White motion dome on the right.':'LCD above three buttons. A is red, B is yellow and C is green.';
 const picture=`<a href="${src}" target="_blank" rel="noopener"><img class="circuit" src="${src}" alt="${esc(alt)}"></a>`;
 const model=k.wires?`<small>Click the drawing to enlarge it. Match the pin labels.</small>${fold('Pin connections',k.wires.map(([a,b])=>pair(a,b)).join(''))}`:`<p>In Wokwi, replace the contents of each file below. Click a blank part of the circuit and press <b>F</b> to see all the parts.</p>${k.id==='sensors'?'<small>Use this wiring in Wokwi only.</small>':''}${fold('1 · diagram.json',copyBlock(k.diagram,true))}`;
 const title=k.wires?'Arduino starter · Code / Text':'2 · main.py';
 return `<div class="equipment"><div class="links">${link(['Open '+k.links[0][0],k.links[0][1]])}</div>${picture}${model}${fold(title,`<p>${esc(k.example[2])}</p>`+copyBlock(k.example[1],true))}${fold('Setup and controls','<ol>'+k.method.map(s=>`<li>${esc(s)}</li>`).join('')+'</ol>')}</div>`;
}
function build(k){
 if(k.id==='fair')return fairBuild(k);
 const a=k.steps[step];
 return `<div class="progress" aria-label="Build steps">${k.steps.map((s,i)=>button('step'+i, (i+1)+' · '+s[0],i===step?'here':'')).join('')}</div>
 <div class="duo"><section class="paper"><p class="label">Learn</p><h2>${esc(a[0])}</h2><p>${esc(a[1])}</p>
 ${k.wires||k.diagram?kitSetup(k):''}
 ${k.test?fold('Our fair test',k.test.map((x,i)=>pair(['Change','Keep the same','Measure'][i],x)).join('')):''}
 ${k.sample?fold(k.id==='sprint'?'See one possible idea':'Examples to try',list(k.sample)):''}
 ${k.method&&!k.wires&&!k.diagram?fold('Build instructions',`<ol>${k.method.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`):''}
 ${fold('Parts for one team',list(k.parts)+pair('If you need another way',k.fallback))}
 <div class="links">${k.links.slice(k.wires||k.diagram?1:0).map(link).join('')}</div></section>
 <section class="task"><p class="label">Your turn &nbsp; / &nbsp; ${step+1} of ${k.steps.length}</p><h2>${esc(a[2])}</h2>${pair('Look for',a[3])}
 ${fold('Need a starting point?',`<p>${esc(k.support)}</p>`)}
 <div class="controls">${step?button('prev','Back','plain'):''}${step===k.steps.length-1?href(screen+'/show','Show your work','btn'):button('next','Next')}</div></section></div>
 ${k.variants?fold('Choose a community partner',`<p>Choose one idea or ask a local partner what they need. Agree what you will measure and what you will give them at the April science fair.</p>`+k.variants.map(([x,v])=>pair(x,v)).join(''),step===0?'open':''):''}
 ${k.id==='sprint'?`<aside class="note"><strong>Choose your own problem.</strong> The AI partner tab shows one example. Change the user, action and test to fit your idea. ${href('ai','How to get started')}</aside>`:''}
 ${k.id==='show'?`<aside class="note">Use practice tokens. Your teacher arranges any real donations or sales with the school. Keep free turns available.</aside>`:''}`;
}
const copyBlock=(s,isCode=false)=>`<div class="copybox">${isCode?`<pre><code>${esc(s)}</code></pre>`:`<p class="prompt">${esc(s)}</p>`}${button('copy',T[language][9],'plain')}</div>`;
function aiCard(k,l){
 const t=T[language];
 return `<div class="duo"><section class="paper">${pair(t[5],l?l[4]:k.first)}<h2>${t[6]}</h2>${copyBlock(l?l[5]:k.prompt)}
 <small>${t[10]}</small><div class="links">${(k.id==='sprint'?k.links:[['Gemini','https://gemini.google.com/']]).map(link).join('')}</div></section>
 <section class="task">${pair(t[7],l?l[6]:k.verify)}${pair(t[8],l?l[3]:k.solo)}
 ${l?'':`<p class="note">Show one decision. “AI suggested … I checked … I kept or changed it because …” You can say it aloud.</p>${href('ai','AI partner guide')}`}</section></div>`;
}
function assess(k,l){
 const t=T[language];
 return `<div class="duo"><section class="paper"><h2>${t[2]}</h2>${(l?l[7]:k.evidence).map((s,i)=>`<label class="tick"><input type="checkbox" data-index="${i}" ${isTicked(i)?'checked':''}><span>${l?'':`<b>${names[i]}</b>`}${esc(s)}</span></label>`).join('')}
 ${l?'':`<small>These reminders stay in this tab. Show the real project to your teacher.</small>`}</section><section class="task"><p class="label">${t[8]}</p><h2>${esc(l?l[3]:k.solo)}</h2>
 ${pair(t[7],l?l[6]:k.verify)}${l?'':`<div class="links">${href(k.id==='fair'?'engineering/'+k.year:'rubric','How assessment works','link')}${href(screen,'Back to build','link')}</div>`}</section></div>`;
}
function book(k){
 return `<div class="duo"><section class="paper"><p class="label">Quick reference</p>${k.notes.map(([a,b])=>`<div class="def"><bdi>${esc(a)}</bdi><p>${esc(b)}</p></div>`).join('')}</section>
 <section class="task">${k.example?`<h2>${esc(k.example[0])}</h2><p>${esc(k.example[2])}</p>${copyBlock(k.example[1],true)}`:`<h2>Return to your project</h2><p>${esc(k.goal)}</p>`}<div class="links">${k.links.map(link).join('')}</div>${href(screen,'Back to build','plain')}</section></div>`;
}
function translated(k,l){
 let t=T[language];
 return `<section class="task translated"><p class="label">${t[11]} ${step+1} / ${k.steps.length}</p><h2>${esc(l[2][step])}</h2><div class="controls">${step?button('prev',t[4],'plain'):''}${step===k.steps.length-1?href(screen+'/show',t[2],'btn'):button('next',t[3])}</div><div class="links">${k.links.map(link).join('')}</div>${button('english',t[14],'plain')}</section>`;
}
function kit(key,path){
 let k=kits[key],p=k.slot,l=langs[language]?.[key],t=T[language];
 let tabs=[['',l?t[0]:k.id==='fair'?'Design process':'Build'],['ai',t[1]],['show',t[2]]];
 if(!l)tabs.push(['challenge','Extra challenge'],['notes','Notebook']);
 if(!tabs.some(x=>x[0]===path))path='';
 let title=l?l[0]:k.title;
 document.title=title+' · Year '+k.year+' · Tech for Change';
 return `<div class="bar">${navBack(k.year)}<select id="lang" aria-label="Student card language">${Object.entries(langNames).map(([v,n])=>`<option value="${v}" ${v===language?'selected':''}>${n}</option>`).join('')}</select></div>
 <article class="y${k.year}" lang="${language==='zh'?'zh-Hans':language}" dir="${language==='he'?'rtl':'ltr'}"><div class="kit-title"><div>${head('Year '+k.year+'  /  '+p[0]+'  /  '+p[1],title,l?l[1]:k.id==='fair'?k.brief:k.goal)}</div>${l?'':`<aside>${k.id==='fair'?`<strong>Year ${k.year} · ${esc(fairData.standards[k.year].focus)}</strong><p>${esc(k.goal)}</p>`:`<p>${esc(k.brief)}</p><strong>${esc(k.question)}</strong>`}</aside>`}</div>
 <nav class="tabs" aria-label="Kit">${tabs.map(([v,n])=>href(key+(v?'/'+v:''),n,path===v?'here':'')).join('')}</nav>
 ${path==='ai'?aiCard(k,l):path==='show'?assess(k,l):path==='notes'?book(k):path==='challenge'?`<div class="duo"><section class="task"><p class="label">Extra challenge</p><h2>${esc(k.depth)}</h2>${href(key+'/notes','Open notebook','plain')}</section>${box('Show it working',list(['Show the problem with the first version.','Demonstrate the change with the same test.','Name one thing your design still cannot do.'])+`<div class="links">${k.links.map(link).join('')}</div>`,'paper')}</div>`:l?translated(k,l):build(k)}
 ${l?'':`<div class="links">${href('lessons/'+k.year+'/'+k.slot[2].split('–')[0],'Teacher lesson plans · PDF','link')}</div>`}
 </article>`;
}
const saved={};
const isTicked=i=>!!saved[screen+'-'+i];
function aiGuide(){
 return `${head('Hybrid intelligence','Work with AI','You decide what matters. AI can offer a second idea. Your own test decides what stays.')}
 <div class="grid2">${habits.map(([a,b])=>box(a,`<p>${esc(b)}</p>`,'paper')).join('')}</div>
 <section class="band"><div><p class="label">December – January · Years 6–9</p><h2>Canva Code competition</h2><p>Choose an SDG and a user. Draw five ideas. Compare three. Ask Canva Code to build the one you choose.</p></div><div class="quick">${[6,7,8,9].map(y=>href(y+'-sprint/ai','Year '+y+' · Example')).join('')}</div></section>
 <div class="grid2">${box('At the computer',`<ol><li>Sketch the buttons and decide what each one does.</li><li>On the Canva homepage, choose Code. Use invented data. Leave Canva Sheets disconnected.</li><li>Open AI partner in your project. Adapt the prompt to your design. Try the preview.</li><li>Keep the first version. Ask for one specific fix. Repeat the same test.</li></ol><div class="links">${sources.slice(8,10).map(link).join('')}</div>`,'paper')}
 ${box('Keep control',`<p>Use invented data. Leave out names, photos, logins, locations and private school work. Keep the prototype in class. Ask your teacher before sharing.</p><p>Use a school-approved account. If access is off, the teacher can project one example or a partner can act out the rules on paper.</p><p>An AI answer is a suggestion. Check facts against a named source. Test code in the actual project.</p>`,'paper')}</div>`;
}
function rubric(){
 return `${head('Assessment','Show what you can do','Work with your team. Then show your teacher your own decision and one change you can make with AI closed.')}
 <div class="links">${href('engineering','Science fair grades and judging sheets','link')}</div>
 <div class="grid2">${levels.map(([n,d])=>box(n,`<p>${esc(d)}</p>`,'paper')).join('')}</div>
 <h2 class="gap">What counts as evidence?</h2>
 ${fold('The design',list(['Investigate · Show who needs this and what you found out.','Design · Show two options or a trade-off. Explain your choice.','Make · Run the build and explain which part you made.','Evaluate · Show a test, a change and the result, or explain why the original worked.']),'open')}
 ${fold('Your AI decision and your own skills',list(['Show your first attempt and the advice you considered. Show the check that helped you decide. A class example or a suggestion from a partner works too.','Close AI. Change or repair something and show what happens. Your teacher may ask for a different change next time.','You can talk, point, use a drawing or demonstrate. Keep your usual access tools. No extra report needed.']),'open')}
 <div class="note">Use Show your work in each kit for the exact task. ${href('home','Choose a project')}</div>`;
}
function plan(){
 return `${head('Design & computing  /  Years 6 – 9','The year at a glance','Years 7 and 8 build four autumn projects. All years take part in the Canva Code competition in December and January. The Tech for Change science fair competition runs from February to April.')}
 <div class="tablewrap"><table><thead><tr><th>Suggested timing</th>${[6,7,8,9].map(y=>`<th>${href(y,'Year '+y)}</th>`).join('')}</tr></thead><tbody>${['code','make','sensors','quiz','sprint','fair','show'].map((id,i)=>`<tr><th>${kits['7-'+id].slot[0]}${id==='fair'?'<br>Tech for Change':''}<small>Weeks ${kits['7-'+id].slot[2]}</small></th>${[6,7,8,9].map(y=>{
 if([6,9].includes(y)&&i<4){if(i%2)return '';const key=y+'-'+(i===0?'code':'make');return `<td rowspan="2">${href(key,kits[key].title)}</td>`}
 const key=y+'-'+id;return `<td>${href(key,kits[key].title)}${id==='fair'?'<small>'+esc(fairData.standards[y].focus)+'</small>':''}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>
 <p class="note">Weeks are planning blocks. Keep the existing Year 7 and 8 lesson numbers. Choose your app in December. Build, test and show it in January. Choose a need affecting Humans, Animals or Nature. Design your own solution and bring the evidence to the fair.</p>
 <div class="links">${href('engineering','Tech for Change · Assessment and student kits','link')}</div>
 <h2 class="gap">What changes each year?</h2>
 ${Object.entries(years).map(([y,v])=>fold('Year '+y+' · '+v[0],`<p>${esc(v[2])}</p>${list(coverage[y])}<div class="links">${href(y,'See kits','link')}${['7','8'].includes(y)?link(['Full weekly map','../year-'+y+'/curriculum-map/']):''}</div>`)).join('')}
 <h2 class="gap">Team skills</h2>${fold('From research to the exhibition',list(['Research · Check one claim against an observation or a named source.','Thinking · Find a case that could prove your rule wrong.','Collaboration · Swap builder and tester. Show the next person how to run your part.','Self-management · Keep a working copy before a change. Reopen it if the change fails.','Communication · Give a one-minute demonstration. Make the limit of your claim clear.']),'open')}
 <div class="note">These projects cover selected computing, design and AI competencies. Keep a separate check for skills the projects do not demonstrate. ${href('sources','Framework and sources')}</div>`;
}
function render(reset=false){
 let [key,path='']=location.hash.slice(1).split('/');
 if(key==='content'){main.focus();return;}
 if(!Object.hasOwn(kits,key)&&!Object.hasOwn(years,key)&&!['home','ai','plan','rubric','sources','lessons','engineering'].includes(key))key='home';
 if(screen!==key){prev=screen;screen=key;step=Object.hasOwn(saved,key)?saved[key]:0;}
 document.title='Project kits · Tech for Change';
 main.innerHTML=key==='engineering'?engineering(path):key==='lessons'?teacherPlans(path,location.hash.split('/')[2]):Object.hasOwn(kits,key)?kit(key,path):Object.hasOwn(years,key)?route(key):key==='ai'?aiGuide():key==='plan'?plan():key==='rubric'?rubric():key==='sources'?head('Curriculum design','Framework & sources','The project criteria are school-designed. The kits draw on selected ideas from these references.')+`<div class="grid2">${sources.map(s=>`<div class="paper">${link(s)}<p>${esc(s[2])}</p></div>`).join('')}</div>`:home();
 document.querySelectorAll('.toplinks a').forEach(x=>x.classList.toggle('active',x.hash==='#'+key||(x.hash==='#home'&&(years[key]||kits[key]))));
 if(reset){window.scrollTo(0,0);main.focus({preventScroll:true});}
 if(key==='lessons'&&document.querySelector('.lp-row.chosen:not(:first-child)'))requestAnimationFrame(()=>document.querySelector('.lp-row.chosen')?.scrollIntoView({block:'center'}));
}
function switchLang(v){language=v;render();main.querySelector('select')?.focus({preventScroll:true})}
main.addEventListener('change',e=>{
 if(e.target.id==='lang')switchLang(e.target.value);
 else if(e.target.matches('[data-index]'))saved[screen+'-'+e.target.dataset.index]=e.target.checked;
});
main.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-action]');if(!b)return;
 const v=b.dataset.action;
 if(v==='copy'){
   const source=b.previousElementSibling;
   try{await navigator.clipboard.writeText(source.textContent);b.textContent=T[language][12]}
   catch{const range=document.createRange();range.selectNodeContents(source);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);b.textContent='Ctrl / ⌘ + C'}
 }else if(v==='english'){switchLang('en')}
 else if(v==='prev'||v==='next'||v.startsWith('step')){
  step=v==='next'?step+1:v==='prev'?step-1:Number(v.slice(4));saved[screen]=step;render();
  const target=main.querySelector('.progress')||main.querySelector('.translated');
  if(target.getBoundingClientRect().top<0||innerWidth<800)target.scrollIntoView({block:'start'});
  const h=main.querySelector('.task h2');h.tabIndex=-1;h.focus({preventScroll:true});
 }
});
window.addEventListener('hashchange',()=>render(true));
document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus()};
document.querySelector('.print').onclick=()=>window.print();
render();

function handout(key,locale='en'){
 const k=kits[key],l=langs[locale]?.[key],t=T[locale],p=k.slot;
 const entry=(h,s)=>`<h2>${esc(h)}</h2><p>${esc(s)}</p>`;
 return `<article class="handout ${k.steps.length>=5?'long':''}" dir="${locale==='he'?'rtl':'ltr'}" lang="${locale}">
 <p class="label">Tech for Change &nbsp; / &nbsp; Year ${k.year} &nbsp; / &nbsp; ${p[1]}</p>
 <h1>${esc(l?l[0]:k.title)}</h1>${l?'':'<p>'+esc(k.brief)+'</p>'}<p><strong>${esc(l?l[1]:k.goal)}</strong></p>
 <div class="line">${k.steps.map((a,i)=>`<h2>${i+1} &nbsp; ${l?t[0]:esc(a[0])}</h2><p>${esc(l?l[2][i]:a[2])}</p>${l?'':`<small>${esc(a[3])}</small>`}`).join('')}</div>
 <div class="line row" style="margin-top:13pt"><div>${entry(t[5],l?l[4]:k.first)}${entry(t[6],l?l[5]:k.prompt)}${entry(t[7],l?l[6]:k.verify)}</div>
 <div><h2>${t[2]}</h2>${list(l?l[7]:k.evidence)}${entry(t[8],l?l[3]:k.solo)}</div></div>
 <p class="line"><small>${t[10]}</small><a style="font-size:9pt;direction:ltr;display:block" href="https://ntsomnii-1856.github.io/secondary-school-tech-for-change/kits/#${key}">ntsomnii-1856.github.io/secondary-school-tech-for-change/kits/#${key}</a></p></article>`;
}
const sheets=document.createElement('div');sheets.id='sheets';document.body.appendChild(sheets);
window.addEventListener('beforeprint',()=>{
 if(Object.hasOwn(kits,screen)&&!location.hash.endsWith('/notes')&&!location.hash.endsWith('/challenge')){
   sheets.innerHTML=handout(screen,language);
   document.body.classList.add('sheet');
 }
});
window.addEventListener('afterprint',()=>{document.body.classList.remove('sheet');sheets.replaceChildren()});
