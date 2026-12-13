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
en:['Your turn','AI partner','Show your work','Next','Back','My choice','Example prompt','Check the result','With AI closed','Copy','Use fictional examples in prompts. Keep your own project results.','Step','Copied','Try this on your own','English guide'],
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
 <section class="task"><p class="label">Your turn · ${step+1} of 6</p><h2>${esc(a[2])}</h2>${pair('Show your team',a[3])}${kitPractice(k)}${choices(a[2])}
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


// All decisions affect only this fictional fair. No external files or accounts.
const fairDesk = {
  record: -1,
  reported: false,
  access: ['', '', '', ''],
  check: false,
  backup: -1,
  preview: false,
  restored: false
};
const fairChoices = [
  ['Read a second forward', 'It says Hall A too. Both forwards came from the same message. Find a separate source.'],
  ['Ask the organiser in person', 'The organiser checks today’s booking. The robot show is in Hall B at 14:30.'],
  ['Read yesterday’s poster', 'It says Hall B, but the booking could have changed since then. Check today’s record.']
];
const fairVersions = [['09:00','B','14:00'],['10:00','B','14:30'],['11:00','A','14:30']];
function cyberActivity(k,step) {
 const s=fairDesk;
 const action=(id,text,active=null)=>`<button type="button" data-cyber="${id}"${active===null?'':' aria-pressed="'+active+'"'}>${esc(text)}</button>`;
 const note=(msg,ok=false)=>`<p class="cy-reply${ok?' cy-ok':''}">${esc(msg)}</p>`;
 let content='';
 if(step===0){
   content=`<p class="cy-event">Robot show · New message<br><strong>“Send everyone to Hall A now.”</strong></p>
   <div class="cy-actions">${fairChoices.map(([name],i)=>action('source'+i,name,s.record===i)).join('')}</div>
   <div role="status">${s.record<0?'':note(fairChoices[s.record][1],s.record===1)}</div>
   ${s.record===1?`<p>What would you tell your teacher? Say it aloud, then compare.</p>
   ${action('report','Compare my report',s.reported)}
   <div role="status">${s.reported?note('“The message says Hall A. The organiser checked the booking and confirmed Hall B at 14:30. Can you correct the notice?”',true):''}</div>`:''}`;
 }
 if(step===1) {
   const roles=['Visitor','Pupil team'],files=['Timetable','Helper contacts'],names=['No access','View','Edit'];
   const expected=['1','0','2','0'];
   const issue=s.access.findIndex((v,i)=>v!==expected[i]);
   let msg='';
   if(s.check){
     const n=s.access.indexOf('');
     if(n>=0) msg=note('Choose access for '+roles[Math.floor(n/2)].toLowerCase()+' · '+files[n%2].toLowerCase()+'.');
     else if(issue===-1)msg=note('A visitor can read the time. The team can correct it. Both are locked out of the private file. The office keeps its own access.',true);
     else if(issue%2===1)msg=note(roles[Math.floor(issue/2)]+' can see the helper contacts. Which job needs those details?');
     else if(issue===0)msg=note(s.access[0]==='0'?'The visitor cannot see when the show starts.':'The visitor could change the room for everyone. What do visitors need?');
     else msg=note('A pupil editor cannot correct the room. Which permission would let them update it?');
   }
   content=`<p class="cy-event">The office already has access to both files.</p>
   ${roles.map((role,r)=>`<fieldset><legend>${role}</legend>${files.map((file,f)=>{
     const n=2*r+f;
     return `<label><span>${file}</span><select data-desk="${n}" aria-label="${role} · ${file}"><option value="">Choose</option>${names.map((txt,m)=>`<option value="${m}" ${s.access[n]===String(m)?'selected':''}>${txt}</option>`).join('')}</select></label>`
   }).join('')}</fieldset>`).join('')}
   ${action('check','Check both roles')}<div role="status">${msg}</div>`;
 }
 if(step===2) {
   const chosen=fairVersions[s.backup];
   content=`<p class="cy-event">Robot show · Saved copies</p><div class="cy-actions">${fairVersions.map(([stamp,room,time],i)=>action('backup'+i,stamp+' copy   ·   Hall '+room+' at '+time,s.backup===i)).join('')}</div>
   <div role="status">${!chosen?'':chosen[1]!=='B'?note('Right time, wrong room. A recent copy can still carry a mistake.'):chosen[2]!=='14:30'?note('Right room. This copy would send people half an hour early.'):note('Both details match. Check what visitors can open before you restore it.',true)}</div>
   ${s.backup===1?`${action('preview','Preview as a visitor',s.preview)}
   ${s.preview?`<div class="cy-event"><strong>Hall B · Robot show · 14:30</strong><br>Timetable · View only<br>Helper contacts · No access</div>${action('restore',s.restored?'Copy restored':'Restore this copy',s.restored)}`:''}
   <div role="status">${s.restored?note('The timetable is back. Visitors can read Hall B at 14:30. They cannot edit the time or see contacts. What would you do if no copy matched?',true):''}</div>`:''}`;
 }
 return `<div class="cy-desk" data-incident="${step}"><p class="label">School fair simulation · ${step+1} of 3</p>${content}</div>`;
}
main.addEventListener('change',e=>{
 const t=e.target.closest('.cy-desk [data-desk]');if(!t)return;
 fairDesk.access[Number(t.dataset.desk)]=t.value;
 fairDesk.check=false;
 t.closest('.cy-desk').querySelector('[role=status]').replaceChildren();
});
main.addEventListener('click',e=>{
 const b=e.target.closest('.cy-desk [data-cyber]');if(!b)return;
 const id=b.dataset.cyber,box=b.closest('.cy-desk'),n=Number(box.dataset.incident);
 const s=fairDesk;
 if(id.startsWith('source')){s.record=Number(id.slice(-1));s.reported=false}
 else if(id==='report')s.reported=!s.reported;
 else if(id==='check')s.check=true;
 else if(id.startsWith('backup')){s.backup=Number(id.slice(-1));s.preview=false;s.restored=false}
 else if(id==='preview'){s.preview=!s.preview}
 else if(id==='restore')s.restored=true;
 const host=box.parentElement;
 box.outerHTML=cyberActivity(null,n);
 const next=host.querySelector(`[data-cyber="${id}"]`);
 next?.focus({preventScroll:true});
});

const bank=window.library.literacy;
const ideas=window.library.theory;
const ksYear=n=>['7','8','9'].includes(String(n))?String(n):'7';
const ksTabs=(key,y,n='')=>`<nav class="tabs ks-nav" aria-label="Choose a year">${[7,8,9].map(v=>href(key+'/'+v+n,'Year '+v,+y===v?'here':'')).join('')}</nav>`;
function calendarRows(){
 const starts=[1,4,5,7,10,13,17,29,37];
 return starts.slice(0,-1).map((w,i)=>{
    const end=starts[i+1]-1;
    return `<tr><th>Week${w===end?'':'s'} ${w}${end>w?'–'+end:''}<small>${w===10?'November':w===13?'Dec – Jan':w===17?'Feb – Apr':w===29?'May – Jun':''}</small></th>${[6,7,8,9].map(y=>{
       let obj=Object.entries(kits).find(([key,k])=>k.year===y&&parseInt(k.slot[2])===w);
       if(!obj)return '';
       let [key,k]=obj,span=starts.indexOf(Number(k.slot[2].split('–')[1])+1)-i;
       return `<td rowspan="${span}">${href(key,k.title)}${k.id==='fair'?'<small>'+esc(fairData.standards[y].focus)+'</small>':''}</td>`
    }).join('')}</tr>`
 }).join('')
}
function miniContent(m){
 return `<p>${esc(m.learn)}</p><p class="try-line">${esc(m.tryit)}</p>${fold('Check your idea',`<p>${esc(m.explain)}</p>`)}`;
}
function miniCard(k){
 const m=ideas.find(t=>t.kit===screen&&t.step===step);
 return m?`<aside class="ks-bite"><p class="label">Week ${m.week} · 3 minutes</p><h3>${esc(m.title)}</h3>${miniContent(m)}</aside>`:'';
}
function ideaIndex(path,week){
 const y=ksYear(path),items=ideas.filter(t=>+y===t.year),m=items.find(t=>t.week===+week)||items[0];
 return `${head('Computing & design  /  Year '+y,'How it works','Take three minutes during the build. Explain your idea to someone, then check it.')}${ksTabs('ideas',y)}
 <div class="ks-index"><nav aria-label="Project concepts">${items.map(t=>href('ideas/'+y+'/'+t.week,'W'+t.week+' · '+t.title,t===m?'here':'')).join('')}</nav>
 <section class="paper"><p class="label">Week ${m.week} · ${esc(kits[m.kit].title)}</p><h2>${esc(m.title)}</h2>${miniContent(m)}
 <div class="links">${href(m.kit+'/stage-'+m.step,'Open project step','btn')}${href('lessons/'+y+'/'+m.week,'Lesson plan','link')}</div></section></div>
 <div class="links"><a class="link" href="project-theory.pdf" download>All theory cards · PDF ↓</a>${href('literacy/'+y,'Year '+y+' AI literacy','link')}</div>`
}
function litLinks(k){
 if(!bank[k.year])return '';
 let i=k.id==='fair'?2:k.id==='sprint'||k.id==='show'?1:0;
 if(k.id==='show')i=2;
 const t=bank[k.year].tasks[i];
 return `<div class="links">${href('literacy/'+k.year+'/'+t.week,'AI literacy · '+t.title,'link')}</div>`
}
function literacyPage(path,week){
 const y=ksYear(path),g=bank[y],t=g.tasks.find(r=>r.week===+week)||g.tasks[0],p=t.practice;
 const check=location.hash.endsWith('/check');
 document.title='AI literacy · Year '+y+' · Tech for Change';
 const dest='literacy/'+y+'/'+t.week;
 return `${head('AI literacy  /  KS3','Question, check, decide',g.aim)}
 <div class="bar">${ksTabs('literacy',y,'/'+t.week+(check?'/check':''))}<a class="link" href="ai-literacy.pdf" download>Cards and marking guide · PDF ↓</a></div>
 <nav class="ks-select" aria-label="Assessment cases">${g.tasks.map((c,i)=>`<a href="#literacy/${y}/${c.week}${check?'/check':''}" class="y${y}" ${c.week===t.week?'aria-current="page"':''}><span class="label">Weeks ${c.practice.week} &amp; ${c.week}</span><b>${esc(c.title)}</b></a>`).join('')}</nav>
 <nav class="tabs ks-nav" aria-label="Choose activity">${href(dest,'Week '+p.week+' · Practise',!check?'here':'')}${href(dest+'/check','Week '+t.week+' · Independent check',check?'here':'')}</nav>
 ${check?`<div class="duo ks-case"><section class="paper"><p class="label">AI suggestion · Fictional example</p><h2>“${esc(t.claim)}”</h2>${pair('What actually happened',t.evidence)}</section>
 <section class="task"><p class="label">Five minutes · AI closed</p><h2>${esc(t.task)}</h2>
 <p>Point to the evidence. Explain what you would do and why. You can speak, sketch or demonstrate.</p>
 ${fold('Now change one thing',`<p>${esc(t.solo)}</p>`)}</section></div>`:
 `<div class="duo ks-case"><section class="paper"><p class="label">Learn · Year ${y}</p><h2>${esc(p.name)}</h2><p>${esc(p.learn)}</p></section>
 <section class="task"><p class="label">Try it with a partner</p><h2>${esc(p.tryit)}</h2>${fold('Compare your thinking',`<p>${esc(p.explain)}</p>`)}
 <div class="links">${href(dest+'/check','Try the independent case','btn')}</div></section></div>`}
 <h2 class="gap">Year ${y} · How to assess</h2><p>Listen for three decisions. Record a level for each skill, separately from the team’s project. NE means you need another opportunity to see the skill. Keep records private.</p>
 ${fold('Teacher prompts · '+t.title,pair('Before the task',t.teach)+pair('Evidence to listen for',t.look))}
 <div class="grid3 ks-rubric">${g.rubric.map(r=>fold(r[0],r.slice(1).map((v,n)=>pair(['1 · With a model','2 · With a prompt','3 · Independently','4 · In a new situation'][n],v)).join(''))).join('')}</div>
 <div class="links">${href('lessons/'+y+'/'+(check?t.week:p.week),'Teacher lesson plan','link')}${href(window.lessonList[y][(check?t.week:p.week)-1][0],'Return to the project','link')}${href('ideas/'+y,'Project theory','link')}</div>`
}
function teacherExtras(y,w){
 const m=ideas.find(r=>r.year===y&&r.week===w),t=bank[y]?.tasks.find(r=>r.week===w||r.practice.week===w);
 const prefix=y===9&&w>=10&&w<=12?`<a href="#9-cyber/stage-${w-10}">Open simulation</a> `:'';
 const card=pf(y,w);
 return [prefix,card?href(practicePath(y,w),'Week card · '+card.title):'',m?href('ideas/'+y+'/'+w,'3 min · '+m.title):'',t?href('literacy/'+y+'/'+t.week+(w===t.week?'/check':''),'AI · '+(w===t.week?'5 min check':'Practise')):''].filter(Boolean).join('<br>')
}
const trial={more:false,width:9,run:false};
function modelView(){
 const examples=trial.more?[6,9.4,10]:[6,10],n=trial.width;
 const dist=v=>Math.abs(Math.round(10*v)-Math.round(n*10));
 const chosen=examples.reduce((a,b)=>dist(a)<=dist(b)?a:b);
 const label=x=>x>=10?'Fit':'Check';
 const result=label(chosen);
 const x=v=>18+(v-6)*53;
 return `<div class="model-lab"><p class="label">A label needs 10 cm × 10 cm</p><p>Every card is 11 cm high. Only the width changes. The model copies the answer from the nearest marked width.</p>
 <svg role="img" aria-label="Known widths in centimetres ${examples.map(s=>s+' '+label(s)).join(', ')}. New width ${n}." viewBox="0 0 310 112">
 <path d="M18 61 H286" stroke="#31584a" stroke-width="2"/>${[6,7,8,9,10,11].map(v=>`<path d="M${x(v)} 56v10" stroke="#31584a"/>`).join('')}
 ${examples.map((v,i)=>`<g transform="translate(${x(v)} 61)"><circle r="6" fill="${label(v)==='Fit'?'#14604a':'#963932'}"/><path d="M0 -7V-19" stroke="#31584a"/><text x="${v===9.4?-5:v===10?5:0}" text-anchor="${v===9.4?'end':v===10?'start':'start'}" y="-25" font-size="12" font-weight="bold">${v} · ${label(v)}</text></g>`).join('')}
 <path fill="#285491" d="M${x(n)} 66l-6 10h12Z"/><text fill="#23467c" x="${x(n)}" y="93" text-anchor="${n===11?'end':'middle'}" font-size="13" font-weight="bold">${n} cm</text></svg>
 <label>New width in cm <select data-width>${[9,9.8,11,7].map(v=>`<option value="${v}" ${n===v?'selected':''}>${v}</option>`).join('')}</select></label>
 <div class="links"><button type="button" class="btn" data-model="run">Predict the tray</button>
 <button type="button" class="plain" data-model="training">${trial.more?'Remove':'Add'} 9.4 cm · Check</button></div>
 <div role="status">${trial.run?`<p><b>Model · ${result}</b> (nearest width ${chosen} cm)<br><b>Template · ${label(n)}</b> (${n} cm is ${n<10?'below':'at least'} 10 cm)</p><p>${!trial.more?'Add 9.4 cm to the examples. Run the same width again.':n===9?'Try a new width of 9.8 cm. Is the prediction reliable yet?':'Which result should the art room trust? Show why.'}</p>`:'<p>Decide where you would put the card. Then run the model.</p>'}</div></div>`
}
function refreshModel(s){const a=main.querySelector('.model-lab');if(a){a.outerHTML=modelView();main.querySelector(s)?.focus({preventScroll:true})}}
main.addEventListener('change',e=>{if(e.target.matches('[data-width]')){trial.width=Number(e.target.value);trial.run=false;refreshModel('[data-width]')}});
main.addEventListener('click',e=>{let b=e.target.closest('[data-model]');if(!b)return;const id=b.dataset.model;if(id==='training')trial.more=!trial.more;trial.run=id==='run';refreshModel('[data-model="'+id+'"]')});


const pr=window.library.practice;
const yearCards=y=>pr.cards.filter(a=>a.year===Number(y));
const pf=(y,w)=>yearCards(y).find(t=>t.week===Number(w));
const practicePath=(y,w)=>'practice/'+y+'/'+w;
const schedule=(y,w)=>window.lessonList[y][w-1];
function projectStep(y,w){
 const [id]=schedule(y,w), k=kits[id],offset=w-parseInt(k.slot[2]);
 if(k.id==='fair')return [0,0,1,2,2,3,3,4,4,4,5,5][offset];
 if(k.id==='show')return Math.max(0,w-32);
 if(k.id==='make'&&y===9)return [0,1,2,2,3][offset];
 if(k.steps.length===4&&+k.year!==9&&k.id!=='sprint')return [0,1,3][offset];
 return offset;
}
function toProject(y,w){
 const [key]=schedule(y,w);
 return key+'/stage-'+projectStep(y,w);
}
function kitPractice(k){
 if(k.year<7)return '';
 const rows=yearCards(k.year).filter(t=>schedule(t.year,t.week)[0]===screen&&(projectStep(t.year,t.week)===step||(step===2&&k.steps.length===4&&k.year!==9&&k.id!=='sprint'&&projectStep(t.year,t.week)===1)));
 if(!rows.length)return '';
 return '<div class="pr-links">'+rows.map(t=>href(practicePath(t.year,t.week),'W'+t.week+' · '+t.title+' ↗','pr-jump')).join('')+'</div>';
}
const prWrap=(y,s)=>`<article class="y${y} pr">${s}</article>`;
function pdfButton(file,label,page=1){
 return `<a class="link" href="${file}.pdf#page=${page}" target="_blank" rel="noopener">${esc(label)} ↗</a>`;
}
const prSolo={};
const prRow=(n,s,d)=>`<div class="pr-job"><span aria-hidden="true">${n}</span><div><h3>${esc(s)}</h3><p>${esc(d)}</p></div></div>`;
const miniTags=['Introduce','Practise','Solo','Assess','Revisit'];
function activity(t,kind){
 const {year:y,week:w}=t, extra=kind!=='practice', food=kind==='food', all=pr.sessions.concat(pr.food);
 const own=!extra&&schedule(y,w)[0], key=kind+'-'+y+'-'+w, solo=prSolo[key], game=y===9&&w===3&&!extra;
 const cue=food?'Department planning brief':extra?'Additional Design period · '+(y===9?50:40)+' min':'Week '+w+' · '+kits[own].title;
 let crumb=href((extra?'studio/':'practice/')+y,extra?'Additional teaching':'Week cards');
 const mainPart=`<div class="duo pr-pair">
 <section class="paper"><p class="label">${solo?'Show your thinking':'Learn'}</p><h2>${solo?'What to show':esc(t.title)}</h2>
 ${solo?`<p>${esc(t.proof)}</p><p class="pr-wash">You can point, speak or demonstrate. Keep your usual access tools.</p>`:`<p>${esc(t.learn)}</p>${prExample(t)}${game?href('9-code/stage-2','See the 9 cm example','link'):''}${sketch(t,kind)}`}
 </section>
 <section class="task"><p class="label">${solo?'Try it on your own':'Your turn'}</p>
 ${solo?prRow(1,food?'Show your teacher':'With AI closed',t.solo)+prRow(2,'Explain your choice',t.defend)+fold('Another challenge',`<p>${esc(t.stretch)}</p>`):prRow(1,'Start here',t.build)+prRow(2,'Try a change',t.modify)}
 ${solo||food?'':choices(t.title+' · '+t.build)}<div class="controls"><button type="button" class="btn" data-own="${key}" >${solo?'See the example again':'Try it on my own →'}</button></div></section></div>`;
 return prWrap(y,`<div class="back">${crumb} / ${href(toProject(y,w),'Return to the project')}</div><p class="label">Year ${y} · ${esc(cue)}</p><h1 class="pr-title">${esc(t.title)}</h1>
 ${mainPart.replace('<h2>'+esc(t.title)+'</h2>','')}${y===8&&w===1&&!extra?bitmap():''}
 ${game?`<div id="trials">${experiment()}</div>`:''}
 ${!extra&&y===9&&w===33?joinExample():''}
 <div class="links">${pdfButton(extra?'studios':'practice-'+y,'Open printable card',extra?all.indexOf(t)+1:yearCards(y).indexOf(t)+1)}${href('lessons/'+y+'/'+w,'Core lesson plan','link')}${href('track/'+y,'Evidence map','link')}</div>
 ${fold('Teaching note',`<p>${esc(t.teach)}</p><p>${food?'Ask the food lead to confirm supervision, provision and assessment.':extra?'Suggested alongside Week '+w+'. Count only separately timetabled, taught Design time.':'Use this in the existing lesson. Swap operator and checker. Ask each student to show the key move alone.'}</p>`)}
 `);
}
function prIndex(y,w,optional){
 const items=optional?pr.sessions.filter(r=>r.year===y):yearCards(y);
 const food=optional&&w==='food', card=food?pr.food.find(t=>t.year===y):items.find(t=>t.week===Number(w)),where=optional?'studio':'practice';
 if(card)return activity(card,food?'food':where);
 const group=(a,b,title)=>{let selected=items.filter(t=>t.week>=a&&t.week<=b);
 return selected.length?`<h2 class="gap">${title}</h2><div class="pr-grid">${selected.map(t=>`<a href="#${where}/${y}/${t.week}" class="pr-tile"><small>${optional?'Alongside ':''}Week ${t.week} · ${esc(kits[schedule(y,t.week)[0]].title)}</small><b>${esc(t.title)} →</b></a>`).join('')}</div>`:''};
 return prWrap(y,head('Year '+y+(optional?' / Teacher planning':' / Project kits'),optional?'Additional Design periods':'Week cards',optional?'Use only where the timetable needs more Design teaching. Each is a separate supervised period. Keep the 36 core weeks.':'Open the card for your week. Start with the example, then hide it and try a new problem.')+
 ksTabs(where,y)+`<div class="links">${href('track/'+y,'Evidence map','link')}${href('lessons/'+y,'Lesson plans','link')}
 ${pdfButton(optional?'studios':'practice-'+y,optional?'Additional plans · PDF':'Year '+y+' cards · PDF',optional?pr.sessions.indexOf(items[0])+1:1)}</div>
 ${optional?hours(y):''}${group(1,12,'Autumn builds')}${group(13,16,'Canva Code')}${group(17,28,'Tech for Change')}${group(29,36,'Exhibition and enterprise')}
 ${optional?box('Food and nutrition',`<p>Confirm existing provision with the food lead. This separate brief cannot establish coverage of a range of dishes or count towards the Design timetable by itself.</p>${href('studio/'+y+'/food','Open the Year '+y+' food brief','btn')}`):''}`);
}
function hours(y){
 const h=y===9?30:48,sz=y===9?50:40, n=y===9?24:3;
 return `<div class="note"><strong>Year ${y} · ${h} core hours planned</strong><p>${y===9?36:72} × ${sz} minutes. If this is all the Design teaching, ${n} additional periods of ${sz} minutes would bring the plan to 50 hours. Check the school timetable first.</p></div>`;
}
function track(y){
 const items=yearCards(y),jump=w=>pf(y,w)?practicePath(y,w):'lessons/'+y+'/'+w;
 const table=(headers,rows)=>`<div class="tablewrap"><table><thead><tr>${headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map((v,i)=>i?'<td>'+v+'</td>':'<th scope="row">'+v+'</th>').join('')+'</tr>').join('')}</tbody></table></div>`;
 const links=`<div class="links">${href('practice/'+y,'Year '+y+' week cards','btn')}${pdfButton('practice-'+y,'Blank individual record',items.length+1)}${pdfButton('teacher-records','Design and AI records',y-4)}${href('studio/'+y,'Additional periods','link')}${href('literacy/'+y,'AI assessment','link')}</div>`;
 const weeks=window.lessonList[y].map(([key,title],n)=>`<li>${href('lessons/'+y+'/'+(n+1),'W'+(n+1)+' · '+title)} ${pf(y,n+1)?' · '+href(jump(n+1),'Week card'):''} ${[12,16,26].includes(n+1)?' · '+href('literacy/'+y+'/'+(n+1)+'/check','AI check'):''}</li>`);
 return prWrap(y,head('Teachers  /  Year '+y,'Evidence map','These weeks are opportunities to observe a skill. Record only what each learner actually shows.')+ksTabs('track',y)+links+
 table(['Skill',...miniTags],pr.strands[y].map(([s,...a])=>[`${esc(s)}<small>${esc(a.at(-1))}</small>`,...a.slice(0,5).map(w=>href(jump(w),'W'+w))]))+
 `<div class="pr-info">${fold('All 36 weeks · Year '+y,`<ul>${weeks.join('')}</ul>`)}
 ${fold('What to record for each learner',`<p>Teach one move, build together, change one detail, then remove the worked answer. Ask each learner to demonstrate and defend a new case. Accept speech, pointing or a live build.</p><p>Note the date, evidence and help given. Keep usual access tools. Mark evidence pending when a learner has had no fair opportunity. Recheck in a different project.</p>${href('rubric','Local feedback levels')}`)}
 ${fold('AI literacy · cases and making',`<p>Practise in W4, W14 and W23. Hear each learner question, check and decide in W12, W16 and W26. Keep those three judgements separate.</p><p>In W15 ask what the student kept or delegated, how they checked it and who made the final decision. Use a sample suggestion if they chose to work alone. Judge the reasoning equally across all three routes.</p>${href('practice/'+y+'/15','Observe the app test')} · ${href('literacy/'+y,'AI rubric')}${y===9?' · '+href('practice/9/3','Model experiment'):''}`)}</div>
 <h2 class="gap">MYP Design · planning and evidence</h2>
 <p>Use official, year-appropriate descriptors and clarify them for the task. This guide organises evidence for the four equally weighted criteria. Each has a maximum of 8. Keep school feedback, AI scores and the team award out of 12 separate.</p>
 ${table(['Criterion','Weeks','Individual evidence'],pr.criteria.map(([id,n,t,e])=>[id+' · '+esc(n),href(jump(parseInt(t)),t),esc(e)]))}
 ${fold('Unit planning · concepts, contexts and skills',table(['Unit','Key concept','Global context','Approaches to Learning'],pr.units.map(([u,c,g,a,s])=>[u,c,g,esc(a)+' · '+esc(s)]))+list(pr.observations.map(r=>r.join(' · '))))}
 ${fold('Science and Design · proposal for W24',`<p>Plan the inquiry and assessment together. Science asks how to isolate a variable. Design asks whether the change helps a user. Students use the same results to answer both questions.</p><p>${esc(({7:'Compare two lid joints. Keep the load fixed. Explain how a smaller dip helps the player.',8:'Compare two sample openings. Explain measurement variation and choose the more usable fit.',9:'Compare pivot positions with the same load. Explain the trade-off between effort and movement and justify the best clearance.'})[y])} Adapt the test to the team’s invention. Each learner explains how the science changed a design decision.</p><p>Confirm the annual jointly planned unit with the programme coordinator. If the MYP ends in its third or fourth year, also confirm arrangements for the community project.</p>`)}
 <h2 class="gap">School provision to check</h2>${pdfButton('teacher-records','Planning checklist · PDF')}${hours(y)}
 <p>Confirm actual teaching time, food and nutrition practicals, safeguarding routes and workshop provision. Where a physical process has only been simulated, keep the making assessment pending.</p>
 <div class="links">${href('studio/'+y,'Additional teaching periods','link')}${href('studio/'+y+'/food','Food brief','link')}${link(['IB curriculum','https://www.ibo.org/programmes/middle-years-programme/curriculum/'])}${link(['IB Design brief','https://www.ibo.org/globalassets/new-structure/brochures-and-infographics/pdfs/myp-brief_design_2015.pdf'])}</div>`);
}
function prRoute(key,y,w){y=+ksYear(y);return key==='track'?track(y):prIndex(y,w,key==='studio')}
main.addEventListener('click',e=>{
 const a=e.target.closest('[data-own]');if(!a)return;
 const key=a.dataset.own;prSolo[key]=!prSolo[key];render();
 const h=main.querySelector('.pr-title');h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:'start'});
});

const widthLab={index:0,example:0,frozen:false,seen:false,previous:0};
const sets=[[6.4,8.7,9.3,9.6,9.75,9.92,10.1,10.5],[6.2,8.2,9.1,9.55,9.84,9.98,10.2,10.9]];
function experiment(){
 const {index,example,frozen,seen,previous}=widthLab;
 const name=n=>n>=10?'Fit':'Check';
 const near=(n,arr)=>arr.slice().sort((a,b)=>Math.abs(Math.round(a*100)-Math.round(n*100))-Math.abs(Math.round(b*100)-Math.round(n*100))||a-b)[0];
 const base=[6,10],trained=base.concat(example?[example]:[]);
 const marked=v=>v+' cm · '+name(v);
 const results=sets[index].map(n=>[n,name(near(n,base)),name(near(n,trained)),name(n)]);
 const count=(i,bad)=>results.filter(r=>r[i]!==r[3]&&r[i]===bad).length;
 const summary=[1,2,3].map((i,j)=>`<div><b>${['Original','Your model','Width rule'][j]}</b><span>${count(i,'Fit')} wrongly accepted</span><span>${count(i,'Check')} wrongly rejected</span></div>`).join('');
 return `<section class="pr-lab"><p class="label">Model challenge · Round ${index+1} of 2</p><h2 tabindex="-1">Will your example change the result?</h2>
 <p>Every card is 11 cm high. The square needs a width of at least 10 cm. The original model knows just two widths. It copies the closest label. A tie goes to the smaller width.</p>
 <div class="pr-mark"><span>6 cm · Check</span><span>10 cm · Fit</span>${example?`<span>+ ${marked(example)}</span>`:''}</div>
 ${frozen?'':`<label for="pr-choice"><strong>Choose one more training card</strong></label><select id="pr-choice"><option value="0">Pick a width</option>${[7.6,8.6,9.4,9.9,10.6].filter(n=>n!==previous).map(n=>`<option value="${n}" ${example===n?'selected':''}>${marked(n)}</option>`).join('')}</select>`}
 <div role="status">${!frozen?`<p>First predict where a 9 cm card will go. Freezing locks your example for this round.</p><button class="btn" data-trial="freeze" ${example?'':'disabled'}>Freeze my model</button>`:`<p>9 cm is now closest to ${near(9,trained)} cm. Your model predicts <b>${name(near(9,trained))}</b>. The label needs 10 cm.</p>${!seen?'<button class="btn" data-trial="open">Open eight fresh test cards</button>':''}`}</div>
 ${!seen?'':`<div class="pr-results">${summary}</div>
 <div class="tablewrap"><table><thead><tr><th>Width</th><th>Original</th><th>Your model</th><th>Rule</th></tr></thead><tbody>
 ${results.map(r=>`<tr><th>${r[0]} cm</th>${r.slice(1).map(z=>`<td>${z===r[3]?z:`<mark>${z} ×</mark>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <p>× means a wrong tray. Pick a row to explain. Would you keep the model or use a width rule?</p>
 ${index===0?'<button class="btn" data-trial="second">Try a different card on a fresh set</button>':'<p>Both test sets are open. Use new measurements for another fair test.</p>'}`}
 </section>`;
}
function renderTrials(){
 const lab=main.querySelector('#trials'); if(!lab)return;
 lab.innerHTML=experiment();lab.querySelector('button:not(:disabled), select, h2:only-child')?.focus({preventScroll:true});
 if(widthLab.seen)lab.querySelector('.pr-results')?.scrollIntoView({block:'center'});
 if(!widthLab.frozen)lab.querySelector('h2').scrollIntoView({block:'start'});
}
main.addEventListener('change',e=>{
 if(e.target.id!=='pr-choice'||widthLab.frozen)return;
 widthLab.example=Number(e.target.value);
 main.querySelector('[data-trial="freeze"]').disabled=!widthLab.example;
});
main.addEventListener('click',e=>{
 const a=e.target.closest('[data-trial]');if(!a)return;
 const t=a.dataset.trial;
 if(t==='freeze'&&widthLab.example)widthLab.frozen=true;
 if(t==='open'&&widthLab.frozen)widthLab.seen=true;
 if(t==='second'&&widthLab.seen&&widthLab.index===0)Object.assign(widthLab,{index:1,previous:widthLab.example,example:0,seen:false,frozen:false});
 renderTrials();
});
function joinExample(){
 return fold('See how the two tables link',`<p>Pick a sign. Its ID selects the matching visits. Each 1 in Help means one person asked for help.</p>
 <label>Event <select id="pr-event"><option value="A">A · Words</option><option value="B">B · Icons</option><option value="C">C · Unknown</option></select></label>
 <div id="pr-table" aria-live="polite">${eventRows('A')}</div>`);
}
function eventRows(id){
 const selected=[[1,'A',1],[2,'B',0],[3,'A',0],[4,'B',0]].filter(r=>r[1]===id);
 return !selected.length?'<p>No matching event. Check the ID before you report a total.</p>':list(selected.map(r=>'Visit '+r[0]+' · Event '+r[1]+' · Help '+r[2]))+`<p><b>${selected.reduce((sum,r)=>sum+r[2],0)} of ${selected.length}</b> visitors needed help.</p>`;
}
main.addEventListener('change',e=>{if(e.target.id==='pr-event')main.querySelector('#pr-table').innerHTML=eventRows(e.target.value)});
function sketch(t,kind){
 if(kind!=='practice')return '';
 const key=t.year+'-'+t.week;
 const sketches={
 '7-6':['Bridge two supports. Measure at the button mark.',`<g fill="#e1ae62"><rect x="36" y="76" width="36" height="46"/><rect x="248" y="76" width="36" height="46"/></g><path d="M25 67H295" stroke="#244643" stroke-width="9"/><rect x="138" y="34" width="44" height="28" fill="#435885"/><text x="160" y="24">Same load</text><path d="M75 76Q160 109 245 76" fill="none" stroke="#ba543b" stroke-width="3" stroke-dasharray="4 3"/><text x="160" y="116">Dip in mm</text>`],
 '8-6':['Measure the button body below the rim. Try both openings.',`<path d="M26 48H98V59H26Z M38 59H86V94H38Z" fill="#64518b"/><text x="62" y="36">Rim</text><text x="62" y="115">Body</text><rect x="128" y="28" width="178" height="76" rx="8" fill="#c6dcc5"/><g fill="#fff"><circle cx="174" cy="65" r="24"/><circle cx="258" cy="65" r="25"/></g><text x="174" y="70">A</text><text x="258" y="70">B</text>`],
 '9-5':['Keep your hand and the flap in the same places. Move only the pivot.',`<text x="45" y="18">Push</text><path stroke="#273d6f" stroke-width="4" d="M45 24V52M38 44L45 53L52 44"/><path d="M18 61H298" stroke="#23483f" stroke-width="9"/><rect x="264" y="33" width="30" height="23" fill="#d9934e"/><text x="278" y="22">Flap</text><path d="M160 66l-16 30h32Z" fill="#4975b3"/><path d="M223 66l-16 30h32Z" fill="#aa5434"/><text x="160" y="118">1</text><text x="223" y="118">2</text>`]
 };
 const row=sketches[key];if(!row)return '';
 return `<figure class="pr-fig"><svg viewBox="0 0 320 132" role="img" aria-label="${row[0]}"><g text-anchor="middle" font-size="15" font-weight="bold" fill="#183c38">${row[1]}</g></svg><figcaption>${row[0]}</figcaption></figure>`;
}
function quizFocus(k){
 if(k.id!=='quiz')return '';
 const py=k.year===8;
 const a=py?[
 ['Show a question','show(questions[i], choices[i])','i is the question number, starting at 0. The supplied show function sends two rows to the screen.'],
 ['Keep a question and its key together','if answer == keys[i]:\n    score = score + 1','keys[i] is the correct letter for this question. A match adds one point. The indented line runs only for a match.'],
 ['End the round','if boss == 0 or team == 0:\n    break','or means either side can finish the game. break leaves the question loop.']
 ]:[
 ['Read one quiz card','card("Red: 4 x 3?", "A:7 B:12 C:16", 2);','The first text goes on the top row. The second gives the choices. The last number is the key. Here 2 means B.'],
 ['Check the answer','if (pick == correct) {','pick is the button number. correct is the key. The code inside the braces runs when the numbers match.'],
 ['Keep each sound short','delay(1000);\nnoTone(9);','delay waits one second. noTone stops the sound on pin 9.']
 ];
 const [name,code,meaning]=a[step];
 return `<div class="pr-snippet"><h3>${name}</h3><pre><code>${esc(code)}</code></pre><p>${esc(meaning)}</p><small>Find this part in the full starter. The display setup is supplied.</small></div>`;
}

function prExample(t){
 const key=t.year+'-'+t.week;
 if(!t.code)return '';
 if(t.code.includes('\t')){
  const rows=t.code.split('\n').map(s=>s.split('\t')),cols=rows[0].length;
  return `<div class="pr-data"><div class="tablewrap"><table><thead><tr>${rows[0].map((c,i)=>'<th>'+String.fromCharCode(i+65)+'</th>').join('')}</tr></thead><tbody>${rows.map(a=>`<tr>${Array.from({length:cols},(_,i)=>'<td>'+esc(a[i]||'')+'</td>').join('')}</tr>`).join('')}</tbody></table></div><div class="copybox"><pre hidden>${esc(t.code)}</pre>${button('copy','Copy table','plain')}</div></div>`;
 }
 if(['8-10','8-11','9-6','9-36'].includes(key))return copyBlock(t.code,true);
 return `<pre class="pr-sample">${esc(t.code)}</pre>`;
}
const pixels=Array(9).fill(0);
function bitmap(){
 return `<div class="pr-pixels"><p>Tap a square to switch it on or off.</p><div class="pr-small-grid">${pixels.map((n,i)=>`<button type="button" aria-pressed="${!!n}" aria-label="Row ${Math.floor(i/3)+1} column ${1+i%3}" data-sq="${i}">${n}</button>`).join('')}</div>
 <button type="button" data-clear class="plain">Clear squares</button></div>`;
}
main.addEventListener('click',e=>{
 const b=e.target.closest('[data-sq],[data-clear]');if(!b)return;
 if(b.hasAttribute('data-clear'))pixels.fill(0);else pixels[+b.dataset.sq]^=1;
 main.querySelectorAll('[data-sq]').forEach((a,i)=>{a.textContent=String(pixels[i]);a.setAttribute('aria-pressed',String(!!pixels[i]))});
});

const choiceLabels={...window.library.choice,en:{
 heading:'How do you want to tackle this step?',intro:'Switch whenever you like. Use invented details only.',
 self:'I’ll do it',quick:'Quick answer',coach:'Guide me',
 selfText:'Keep this step for yourself. Use the kit or your notes. Try your idea and see what happens.',
 quickText:'Ask for one direct answer. Change the question if you need to. Check the answer in your project.',
 coachText:'Ask AI to guide you with one question at a time. You do the thinking.',
 quickPrompt:'Give me one short, direct answer for just this step. If you are unsure, say so. My task is …',
 coachPrompt:'Ask me one short question to help me work this out. Wait for my reply. Do not give me the answer. My task is …',
 check:'Whichever route you take, show what you decided and how you checked it.',
 sample:'Example for this project',own:'My decision',closed:'Independent check',
 reminder:'I can do this myself, ask AI for a quick answer or ask for one question at a time. I can switch.'}};
function choices(task,lang='en',expanded=false){
 const l=choiceLabels[lang],buttons=['self','quick','coach'].map(n=>`<button type="button" aria-pressed="false" data-opt="${n}">${esc(l[n])}</button>`).join('');
 const body=`<div class="opt" data-choice-lang="${lang}" data-focus="${esc(task)}"><div class="opt-actions" role="group" aria-label="${esc(l.heading)}">${buttons}</div><div class="opt-result" aria-live="polite"></div><small>${esc(l.intro)}</small></div>`;
 return expanded?`<section class="opt-open"><h2>${esc(l.heading)}</h2>${body}</section>`:`<details class="opt-menu"><summary>${esc(l.heading)}</summary>${body}</details>`;
}
main.addEventListener('click',e=>{
 const b=e.target.closest('button[data-opt]');if(!b)return;
 const root=b.closest('.opt'),v=b.dataset.opt,loc=root.dataset.choiceLang,l=choiceLabels[loc];
 root.querySelectorAll('[data-opt]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 const out=root.querySelector('.opt-result');
 const phrase=v==='self'?'':l[v+'Prompt'].replace(/…+$/,'').trimEnd()+' “'+root.dataset.focus+'”';
 const paste={en:'Copy into your school AI tool. You can edit the question before sending.',ru:'Скопируй запрос в школьный ИИ. Перед отправкой его можно изменить.',zh:'复制到学校批准的 AI 工具中。发送前可以修改。',he:'אפשר להעתיק לכלי הבינה המלאכותית של בית הספר ולערוך לפני השליחה.'};
 out.innerHTML=`<p>${esc(l[v+'Text'])}</p>${v==='self'?'':`<div class="copybox"><p class="prompt">${esc(phrase.trim())}</p>${button('copy',T[loc][9],'plain')}</div><small>${paste[loc]}</small><br>`}`;
});
function aiView(k,l){
 const t=T[language], c=choiceLabels[language];
 return choices(l?l[2][step]:k.steps[step][2],language,true)+
 `<div class="duo"><section class="paper"><p class="label">${esc(c.self)}</p><h2>${esc(l?l[0]:k.steps[step][0])}</h2><p>${esc(l?l[4]:k.first)}</p>
 ${fold(c.sample,copyBlock(l?l[5]:k.prompt))}
 <small>${esc(t[10])}</small><div class="links">${(k.id==='sprint'?k.links:[['Gemini','https://gemini.google.com/']]).map(link).join('')}</div></section>
 <section class="task"><p class="label">${esc(c.own)}</p><h2>${esc(c.check)}</h2><p>${esc(l?l[6]:k.verify)}</p>${pair(c.closed,l?l[3]:k.solo)}${l?'':litLinks(k)+href('ai','How to choose help')}</section></div>`;
}

function home(){
 return `<div class="intro">${head('Years 6 – 9  /  Design & computing','Project kits','Choose your year. Start with a problem, make something and see how it works for someone else.')}</div>
 <div class="years">${Object.entries(years).map(([y,v])=>`<a class="year y${y}" href="#${y}"><div class="artpad">${art(y)}</div><div class="yeartext"><p class="label">Year ${y}</p><h2>${esc(v[0])}</h2><p>${esc(v[1])}</p><strong>See all ${[7,8].includes(+y)?'seven':+y===9?'six':'five'} kits</strong></div></a>`).join('')}</div>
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
 return `${yearNav(y)}<div class="routehead y${y}"><div>${head('Year '+y+'  /  '+(['7','8'].includes(y)?'Seven':+y===9?'Six':'Five')+' project kits',yr[0],yr[1])}${['7','8'].includes(y)?`<div class="links">${link(['Weekly lessons','../year-'+y+'/'])}${link(['Detailed curriculum','../year-'+y+'/curriculum-map/'])}</div>`:''}</div>${art(y)}</div>
 <div class="links">${href('lessons/'+y,'Year '+y+' lesson plans · PDF','link')}${+y>=7?href('practice/'+y,'Week cards','link')+href('track/'+y,'Evidence map','link')+href('ideas/'+y,'Project theory','link')+href('literacy/'+y,'AI literacy & assessment','link'):''}</div><div class="grid2">${Object.keys(kits).filter(key=>kits[key].year===+y).map(teaser).join('')}<aside class="paper"><p class="label">By the end of Year ${y}</p><h2>${esc(yr[3])}</h2><p>${esc(yr[2])}</p>${href('rubric','See how to show your learning','link')}</aside></div>`;
}
function kitSetup(k){
 const src=(k.wires?'':'pico-')+k.id+'.svg';
 const alt=k.wires?k.title+' wiring guide':k.id==='sensors'?'Distance sensor on the left. White motion dome on the right.':'LCD above three buttons. A is red, B is yellow and C is green.';
 const picture=`<a href="${src}" target="_blank" rel="noopener"><img class="circuit" src="${src}" alt="${esc(alt)}"></a>`;
 const model=k.wires?`<small>Click the drawing to enlarge it. Match the pin labels.</small>${fold('Pin connections',k.wires.map(([a,b])=>pair(a,b)).join(''))}`:`<p>In Wokwi, replace the contents of each file below. Click a blank part of the circuit and press <b>F</b> to see all the parts.</p>${k.id==='sensors'?'<small>Use this wiring in Wokwi only.</small>':''}${fold('1 · diagram.json',copyBlock(k.diagram,true))}`;
 const title=k.id==='quiz'?'Full starter · '+(k.wires?'Arduino C++':'main.py'):k.wires?'Arduino starter · Code / Text':'2 · main.py';
 return `<div class="equipment"><div class="links">${link(['Open '+k.links[0][0],k.links[0][1]])}</div>${picture}${model}${fold(title,`<p>${esc(k.example[2])}</p>`+copyBlock(k.example[1],true))}${fold('Setup and controls','<ol>'+k.method.map(s=>`<li>${esc(s)}</li>`).join('')+'</ol>')}</div>`;
}
function build(k){
 if(k.id==='fair')return fairBuild(k);
 const a=k.steps[step];
 return `<div class="progress" aria-label="Build steps">${k.steps.map((s,i)=>button('step'+i, (i+1)+' · '+s[0],i===step?'here':'')).join('')}</div>
 <div class="duo"><section class="paper"><p class="label">Learn</p><h2>${esc(a[0])}</h2><p>${esc(a[1])}</p>
 ${quizFocus(k)}${miniCard(k)}
 ${k.wires||k.diagram?kitSetup(k):''}
 ${k.test?fold('Our fair test',k.test.map((x,i)=>pair(['Change','Keep the same','Measure'][i],x)).join('')):''}
 ${k.sample?fold(k.id==='sprint'?'See one possible idea':'Examples to try',list(k.sample)):''}
 ${k.method&&!k.wires&&!k.diagram?fold('Build instructions',`<ol>${k.method.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`):''}
 ${fold('Parts for one team',list(k.parts)+pair('If you need another way',k.fallback))}
 <div class="links">${k.links.slice(k.wires||k.diagram?1:0).map(link).join('')}</div></section>
 <section class="task"><p class="label">Your turn &nbsp; / &nbsp; ${step+1} of ${k.steps.length}</p><h2>${esc(a[2])}</h2>${k.id==='cyber'?cyberActivity(k,step):screen==='9-code'&&step===2?modelView():''}${pair('Look for',a[3])}${kitPractice(k)}${choices(a[2])}
 ${fold('Need a starting point?',`<p>${esc(k.id==='cyber'&&step?['','Start with the visitor. Should this person be able to change a time?','Compare the scheduled time with the time when each copy was saved.'][step]:k.support)}</p>`)}
 <div class="controls">${step?button('prev','Back','plain'):''}${step===k.steps.length-1?href(screen+'/show','Show your work','btn'):button('next','Next')}</div></section></div>
 ${k.variants?fold('Choose a community partner',`<p>Choose one idea or ask a local partner what they need. Agree what you will measure and what you will give them at the April science fair.</p>`+k.variants.map(([x,v])=>pair(x,v)).join(''),step===0?'open':''):''}
 ${k.id==='sprint'?`<aside class="note"><strong>Choose your own problem.</strong> The AI partner tab shows one example. Change the user, action and test to fit your idea. ${href('ai','How to get started')}</aside>`:''}
 ${k.id==='show'?`<aside class="note">Use practice tokens. Your teacher arranges any real donations or sales with the school. Keep free turns available.</aside>`:''}`;
}
const copyBlock=(s,isCode=false)=>`<div class="copybox">${isCode?`<pre><code>${esc(s)}</code></pre>`:`<p class="prompt">${esc(s)}</p>`}${button('copy',T[language][9],'plain')}</div>`;
function assess(k,l){
 const t=T[language];
 return `<div class="duo"><section class="paper"><h2>${t[2]}</h2>${(l?l[7]:k.evidence).map((s,i)=>`<label class="tick"><input type="checkbox" data-index="${i}" ${isTicked(i)?'checked':''}><span>${l?'':`<b>${names[i]}</b>`}${esc(s)}</span></label>`).join('')}
 ${l?'':`<small>These reminders stay in this tab. Show the real project to your teacher.</small>`}</section><section class="task"><p class="label">${t[8]}</p><h2>${esc(l?l[3]:k.solo)}</h2>
 ${pair(t[7],l?l[6]:k.verify)}${l?'':`<div class="links">${href(k.id==='fair'?'engineering/'+k.year:'rubric','How assessment works','link')}${href(screen,k.id==='cyber'?'Back to simulation':'Back to build','link')}</div>`}</section></div>`;
}
function book(k){
 return `<div class="duo"><section class="paper"><p class="label">Quick reference</p>${k.notes.map(([a,b])=>`<div class="def"><bdi>${esc(a)}</bdi><p>${esc(b)}</p></div>`).join('')}</section>
 <section class="task">${k.example?`<h2>${esc(k.example[0])}</h2><p>${esc(k.example[2])}</p>${copyBlock(k.example[1],true)}`:`<h2>Return to your project</h2><p>${esc(k.goal)}</p>`}<div class="links">${k.links.map(link).join('')}</div>${href(screen,k.id==='cyber'?'Back to simulation':'Back to build','plain')}</section></div>`;
}
function translated(k,l){
 let t=T[language];
 return `<section class="task translated"><p class="label">${t[11]} ${step+1} / ${k.steps.length}</p><h2>${esc(l[2][step])}</h2>${choices(l[2][step],language)}<div class="controls">${step?button('prev',t[4],'plain'):''}${step===k.steps.length-1?href(screen+'/show',t[2],'btn'):button('next',t[3])}</div><div class="links">${k.links.map(link).join('')}</div>${button('english',t[14],'plain')}</section>`;
}
function kit(key,path){
 let k=kits[key],p=k.slot,l=langs[language]?.[key],t=T[language];
 if(/^stage-\d+$/.test(path)){const n=Number(path.slice(6));if(k.steps[n]){step=n;saved[key]=n;}path='';history.replaceState(null,'','#'+key)}
 let tabs=[['',l?t[0]:k.id==='fair'?'Design process':k.id==='cyber'?'Simulation':'Build'],['ai',t[1]],['show',t[2]]];
 if(!l)tabs.push(['challenge','Extra challenge'],['notes','Notebook']);
 if(!tabs.some(x=>x[0]===path))path='';
 let title=l?l[0]:k.title;
 document.title=title+' · Year '+k.year+' · Tech for Change';
 return `<div class="bar">${navBack(k.year)}<select id="lang" aria-label="Student card language">${Object.entries(langNames).map(([v,n])=>`<option value="${v}" ${v===language?'selected':''}>${n}</option>`).join('')}</select></div>
 <article class="y${k.year}" lang="${language==='zh'?'zh-Hans':language}" dir="${language==='he'?'rtl':'ltr'}"><div class="kit-title"><div>${head('Year '+k.year+'  /  '+p[0]+'  /  '+p[1],title,l?l[1]:k.id==='fair'?k.brief:k.goal)}</div>${l?'':`<aside>${k.id==='fair'?`<strong>Year ${k.year} · ${esc(fairData.standards[k.year].focus)}</strong><p>${esc(k.goal)}</p>`:`<p>${esc(k.brief)}</p><strong>${esc(k.question)}</strong>`}</aside>`}</div>
 <nav class="tabs" aria-label="Kit">${tabs.map(([v,n])=>href(key+(v?'/'+v:''),n,path===v?'here':'')).join('')}</nav>
 ${path==='ai'?aiView(k,l):path==='show'?assess(k,l):path==='notes'?book(k):path==='challenge'?`<div class="duo"><section class="task"><p class="label">Extra challenge</p><h2>${esc(k.depth)}</h2>${choices(k.depth)}${href(key+'/notes','Open notebook','plain')}</section>${box('Show it working',list(k.id==='cyber'?['Give the judge only the access needed to score.','Show what a visitor can see. Keep helper contacts private.','Act out the end of the ten minutes. Check the judge can no longer edit.']:['Show the problem with the first version.','Demonstrate the change with the same test.','Name one thing your design still cannot do.'])+`<div class="links">${k.links.map(link).join('')}</div>`,'paper')}</div>`:l?translated(k,l):build(k)}
 ${l?'':`<div class="links">${+k.year>=7?href('practice/'+k.year,'All week cards','link'):''}${href('lessons/'+k.year+'/'+k.slot[2].split('–')[0],'Teacher lesson plans · PDF','link')}${k.id==='cyber'?'<a class="link" href="year-9-cybersecurity.pdf" download>Print the three cases ↓</a>':''}</div>`}
 </article>`;
}
const saved={};
const isTicked=i=>!!saved[screen+'-'+i];
function aiGuide(){
 return `${head('Hybrid intelligence','What will you do yourself?','Choose for each part of the project. You can keep a job, hand it to AI or ask for help thinking it through. During an independent check, show what you know with AI closed.')}
 <div class="links">${href('literacy','AI literacy · Practise and assess','btn')}</div>
 <div class="grid2">${habits.map(([a,b])=>box(a,`<p>${esc(b)}</p>`,'paper')).join('')}</div>
 <section class="band"><div><p class="label">December – January · Years 6–9</p><h2>Canva Code competition</h2><p>Choose an SDG and a user. Draw five ideas. Compare three. Ask Canva Code to build the one you choose.</p></div><div class="quick">${[6,7,8,9].map(y=>href(y+'-sprint/ai','Year '+y+' · Example')).join('')}</div></section>
 <div class="grid2">${box('At the computer',`<ol><li>Sketch the buttons and decide what each one does.</li><li>On the Canva homepage, choose Code. Use invented data. Leave Canva Sheets disconnected.</li><li>Choose which job to give Canva Code. Adapt the example or use your own words. Try the preview.</li><li>Keep the first version. Ask for one specific fix. Repeat the same test.</li></ol><div class="links">${sources.slice(8,10).map(link).join('')}</div>`,'paper')}
 ${box('Keep control',`<p>Use invented data. Leave out names, photos, logins, locations and private school work. Keep the prototype in class. Ask your teacher before sharing.</p><p>Use a school-approved account. If access is off, the teacher can project one example or a partner can act out the rules on paper.</p><p>An AI answer is a suggestion. Check facts against a named source. Test code in the actual project.</p>`,'paper')}</div>`;
}
function rubric(){
 return `${head('Assessment','Show what you can do','Work with your team. Then show your teacher your own decision and one change you can make with AI closed.')}
 <div class="links">${href('track/7','Individual evidence maps','link')}${href('engineering','Science fair grades and judging sheets','link')}${href('literacy','AI literacy · Individual assessment','link')}</div>
 <div class="grid2">${levels.map(([n,d])=>box(n,`<p>${esc(d)}</p>`,'paper')).join('')}</div>
 <h2 class="gap">What counts as evidence?</h2>
 ${fold('The design',list(['Investigate · Show who needs this and what you found out.','Design · Show two options or a trade-off. Explain your choice.','Make · Run the build and explain which part you made.','Evaluate · Show a test, a change and the result, or explain why the original worked.']),'open')}
 ${fold('Your AI decision and your own skills',list(['Show a choice and how you checked it. If you worked without AI, use the class example to show how you would judge advice.','Close AI. Change or repair something and show what happens. Your teacher may ask for a different change next time.','You can talk, point, use a drawing or demonstrate. Keep your usual access tools. No extra report needed.']),'open')}
 <div class="note">Use Show your work in each kit for the exact task. ${href('home','Choose a project')}</div>`;
}
function plan(){
 return `${head('Design & computing  /  Years 6 – 9','The year at a glance','Year 9 finishes the autumn with a cybersecurity simulation in November. All years take part in the Canva Code competition in December and January. The Tech for Change science fair competition runs from February to April.')}
 <div class="tablewrap"><table><thead><tr><th>Suggested timing</th>${[6,7,8,9].map(y=>`<th>${href(y,'Year '+y)}</th>`).join('')}</tr></thead><tbody>${calendarRows()}</tbody></table></div>
 <p class="note">Weeks are planning blocks. Keep the existing Year 7 and 8 lesson numbers. Choose your app in December. Build, test and show it in January. Choose a need affecting Humans, Animals or Nature. Design your own solution and bring the evidence to the fair.</p>
 <div class="links">${href('engineering','Tech for Change · Assessment and student kits','link')}${href('track/7','Evidence maps · Years 7–9','link')}${href('studio/7','Additional teaching','link')}${href('ideas','Theory by project','link')}${href('literacy','AI literacy · Years 7–9','link')}</div>
 <h2 class="gap">What changes each year?</h2>
 ${Object.entries(years).map(([y,v])=>fold('Year '+y+' · '+v[0],`<p>${esc(v[2])}</p>${list(coverage[y])}<div class="links">${href(y,'See kits','link')}${['7','8'].includes(y)?link(['Full weekly map','../year-'+y+'/curriculum-map/']):''}</div>`)).join('')}
 <h2 class="gap">Team skills</h2>${fold('From research to the exhibition',list(['Research · Check one claim against an observation or a named source.','Thinking · Find a case that could prove your rule wrong.','Collaboration · Swap builder and tester. Show the next person how to run your part.','Self-management · Keep a working copy before a change. Reopen it if the change fails.','Communication · Give a one-minute demonstration. Make the limit of your claim clear.']),'open')}
 <div class="note">These projects cover selected computing, design and AI competencies. Keep a separate check for skills the projects do not demonstrate. ${href('sources','Framework and sources')}</div>`;
}
function render(reset=false){
 let [key,path='']=location.hash.slice(1).split('/');
 if(key==='content'){main.focus();return;}
 if(!Object.hasOwn(kits,key)&&!Object.hasOwn(years,key)&&!['home','ai','plan','rubric','sources','lessons','engineering','literacy','ideas','practice','track','studio'].includes(key))key='home';
 if(screen!==key){prev=screen;screen=key;step=Object.hasOwn(saved,key)?saved[key]:0;}
 document.title='Project kits · Tech for Change';
 main.innerHTML=['practice','track','studio'].includes(key)?prRoute(key,path,location.hash.split('/')[2]):key==='literacy'?literacyPage(path,location.hash.split('/')[2]):key==='ideas'?ideaIndex(path,location.hash.split('/')[2]):key==='engineering'?engineering(path):key==='lessons'?teacherPlans(path,location.hash.split('/')[2]):Object.hasOwn(kits,key)?kit(key,path):Object.hasOwn(years,key)?route(key):key==='ai'?aiGuide():key==='plan'?plan():key==='rubric'?rubric():key==='sources'?head('Curriculum design','Framework & sources','The project criteria are school-designed. The kits draw on selected ideas from these references.')+`<div class="grid2">${sources.map(s=>`<div class="paper">${link(s)}<p>${esc(s[2])}</p></div>`).join('')}</div>`:home();
 const group=Object.hasOwn(kits,key)?kits[key].year:years[key]?key:path;
 const quick=document.querySelector('.toplinks a[href^="#practice/"]');
 if(quick)quick.href='#practice/'+ksYear(group);
 document.querySelectorAll('.toplinks a').forEach(x=>x.classList.toggle('active',x.hash==='#'+key||(x===quick&&key==='practice')||(x.hash==='#home'&&(years[key]||kits[key]))));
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
 <div class="line row" style="margin-top:13pt"><div>${entry(choiceLabels[locale].own,choiceLabels[locale].reminder)}${entry(choiceLabels[locale].sample,l?l[5]:k.prompt)}${entry(choiceLabels[locale].check,l?l[6]:k.verify)}</div>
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
