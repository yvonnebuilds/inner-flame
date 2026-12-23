// ═══════════════════════════════════════════════════════════════
// EMBER WITHIN — ember.js
// App logic, data model, rendering and tab navigation
// Generated from ember_index.html — July 2026
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
// DATA CONSTANTS
// ═══════════════════════════════════════════════════════════════
var SYMPTOMS = ['Hot flashes','Night sweats','Brain fog','Insomnia','Joint pain','Headache','Bloating','Breast tenderness','Cramps','Back pain','Vaginal dryness','Dry mouth','Low libido','Palpitations','Dizziness','Fatigue','Chills','Nausea','Skin changes','Hair thinning','Weight changes','Tingly tongue'];
var TRIGGERS = ['Stress','Alcohol','Caffeine','Poor sleep','Spicy food','Hot drinks','Exercise','Dehydration','Sugar','Late night','Cannabis','CBD'];
var FLOW_COLORS = {none:'var(--accent3)',spot:'#f5dde2',light:'var(--flow-light)',medium:'var(--flow-medium)',heavy:'var(--flow-heavy)'};
var HISTORICAL = []; // seed data removed for public release
// Bleeding rules, used everywhere. Spotting is recorded but never starts a period.
function isBleed(l){return !!l&&(l.flow==='light'||l.flow==='medium'||l.flow==='heavy');}
function dayGap(a,b){return Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/86400000);}
function addDays(ds,n){var d=new Date(ds+'T12:00:00');d.setDate(d.getDate()+n);return d2s(d);}
// Older quick taps saved 'spotting'; the rest of the app expects 'spot'
function fixFlow(all){Object.keys(all).forEach(function(k){if(all[k]&&all[k].flow==='spotting')all[k].flow='spot';});return all;}
// First day of each period. One unlogged day in the middle does not start a new period.
function periodStarts(includeImported){
  var out=[],last=null;
  Object.keys(logs).filter(function(d){return /^\d{4}-\d{2}-\d{2}$/.test(d)&&d<=tod()&&isBleed(logs[d])&&(includeImported||!logs[d]._imp);}).sort().forEach(function(d){
    if(!last||dayGap(last,d)>2)out.push(d);
    last=d;
  });
  return out;
}
// Estimate from the shortest and longest of the last 6 cycles. No estimate if there is too little to go on.
function nextRange(){
  var st=periodStarts(true);
  if(!st.length)return{status:'none'};
  var last=st[st.length-1];
  var gaps=getCycleLengths(true).slice(-6).map(function(c){return c.gap;});
  if(gaps.length<2){
    var c=getSettings().cycleLenDays;
    if(!c)return{status:'few',last:last};
    var q={status:'ok',last:last,lo:c-3,hi:c+3,n:0,from:addDays(last,c-3),to:addDays(last,c+3)};
    if(tod()>q.to)q.status='past';
    return q;
  }
  var lo=Math.min.apply(null,gaps),hi=Math.max.apply(null,gaps);
  if(hi-lo>21)return{status:'varied',last:last,lo:lo,hi:hi,n:gaps.length};
  if(hi-lo<4){lo-=2;hi+=2;}
  var r={status:'ok',last:last,lo:lo,hi:hi,n:gaps.length,from:addDays(last,lo),to:addDays(last,hi)};
  if(tod()>r.to)r.status='past';
  return r;
}
var PRED_STARTS = [];
var PERI_SX = [{k:'hotFlashes',l:'Hot flushes'},{k:'nightSweats',l:'Night sweats'},{k:'sleepProblems',l:'Sleep problems / insomnia'},{k:'brainFog',l:'Brain fog / memory issues'},{k:'moodChanges',l:'Mood swings / irritability'},{k:'anxiety',l:'Anxiety / low mood'},{k:'fatigue',l:'Fatigue / low energy'},{k:'jointPain',l:'Joint or muscle pain'},{k:'headaches',l:'Headaches'},{k:'vaginalDryness',l:'Vaginal dryness / discomfort'},{k:'libido',l:'Low libido'},{k:'irregular',l:'Irregular periods'},{k:'bloating',l:'Bloating / digestive changes'},{k:'skinHair',l:'Skin / hair changes'},{k:'palpitations',l:'Heart palpitations'}];
var LEARN_ARTICLES = [
  {q:'What is perimenopause?',a:'<strong>Perimenopause</strong> is the transition phase before menopause, typically lasting 4&#8211;10 years. It begins when the ovaries start producing less oestrogen, usually in the mid-40s &#8212; though it can start earlier or later.<br><br>During this time, oestrogen and progesterone levels fluctuate irregularly rather than falling steadily. This unpredictability is what causes the wide range of symptoms.<div class="highlight">Menopause is officially reached after 12 consecutive months without a period. Everything before that point is perimenopause.</div>'},
  {q:'Why do cycles become irregular?',a:'During perimenopause, the ovaries produce less oestrogen, which disrupts the hormonal feedback loop that regulates the menstrual cycle. Cycles can become <strong>shorter, longer, heavier, lighter or skip entirely</strong>.<br><br>A cycle may occasionally return after a long gap &#8212; which is why the 12-month rule exists for confirming menopause. Tracking your cycle in Inner Flame helps build a picture of your personal pattern.'},
  {q:'What is spotting in perimenopause?',a:'<strong>Spotting</strong> refers to light bleeding or brown discharge between periods. It is very common during perimenopause due to fluctuating oestrogen levels causing irregular shedding of the uterine lining.<br><br>Spotting is usually harmless, but you should speak to your GP if it:<ul style="margin:8px 0 0 16px;"><li>Happens frequently or unpredictably</li><li>Occurs after sex</li><li>Happens after menopause is confirmed</li></ul>'},
  {q:'What causes hot flushes?',a:'Hot flushes occur because falling oestrogen affects the hypothalamus &#8212; the brain\'s temperature control centre. It becomes oversensitive to tiny changes in body temperature and triggers a heat-release response: <strong>flushing, sweating and increased heart rate</strong>.<br><br>Common triggers include alcohol, caffeine, spicy food, stress and warm environments. Inner Flame\'s trigger logging can help you identify your personal triggers.<div class="highlight">Hot flushes can last 1&#8211;5 minutes on average and may occur multiple times a day or at night (night sweats).</div>'},
  {q:'Why does perimenopause affect mood and anxiety?',a:'Oestrogen plays a significant role in regulating <strong>serotonin, dopamine and GABA</strong> &#8212; the brain chemicals that govern mood, motivation and calm. As oestrogen fluctuates, these systems are disrupted.<br><br>This is why anxiety, irritability, tearfulness and low mood are neurological symptoms of perimenopause &#8212; not a sign of weakness or depression, though the two can co-occur. If mood symptoms are severe, speak to your GP.'},
  {q:'What is HRT and how does it help?',ukBadge:true,a:'<strong>Hormone Replacement Therapy (HRT)</strong> replaces the oestrogen (and sometimes progesterone) that the ovaries are no longer producing. It is the most effective treatment for perimenopausal symptoms.<br><br>Modern HRT comes in many forms: patches, gels, sprays, pills and pessaries. The type, dose and application method are tailored to each individual. <strong>Body-identical HRT</strong> (regulated by the MHRA) has a well-established safety profile for most women.<div class="highlight">Current NICE guidelines recommend HRT be offered to women with perimenopausal symptoms. If you\'re interested, ask your GP or visit a menopause specialist.</div>'},
  {q:'What is brain fog?',a:'Brain fog &#8212; difficulty concentrating, forgetting words, feeling mentally slow &#8212; is one of the most distressing and least-discussed symptoms of perimenopause. It\'s caused by <strong>oestrogen\'s effect on the hippocampus</strong>, the brain region central to memory and learning.<br><br>It typically improves once hormone levels stabilise (either naturally post-menopause or with HRT). Sleep deprivation and stress worsen it significantly.'},
  {q:'How does perimenopause affect sleep?',a:'Falling progesterone (which has a sedative effect) and night sweats disrupt sleep architecture, reducing <strong>deep and REM sleep</strong>. Poor sleep then cascades into worse fatigue, brain fog and mood symptoms.<br><br>Sleep hygiene strategies that help include: keeping the bedroom cool, avoiding alcohol and caffeine after 2pm, consistent sleep times, and addressing night sweats (HRT is highly effective for this).'},
  {q:'What do my hormone blood test results mean?',a:'Blood tests are one of the most useful tools for understanding where you are in perimenopause, but the results can be confusing. Here\'s what the key markers mean:<br><br><strong style="color:var(--accent1)">FSH (Follicle Stimulating Hormone)</strong> — produced by the pituitary gland to stimulate egg development. Rising FSH is a key indicator of perimenopause as the ovaries become less responsive. A reading above 10 IU/L suggests the ovaries are working harder; above 30 IU/L on two tests 6 weeks apart is used to confirm menopause in the UK for women over 50. <em>Note: FSH fluctuates significantly in perimenopause — a single reading can be misleading.</em><br><br><strong style="color:var(--accent1)">LH (Luteinising Hormone)</strong> — works alongside FSH to trigger ovulation. Rises with FSH as ovarian function declines.<br><br><strong style="color:var(--accent1)">Oestradiol (E2)</strong> — the main form of oestrogen. Levels fluctuate widely in perimenopause rather than declining steadily, which is why symptoms can feel unpredictable. Low oestradiol contributes to hot flashes, brain fog, vaginal dryness and bone loss.<br><br><strong style="color:var(--accent1)">Progesterone</strong> — produced after ovulation. Low progesterone (below 3 nmol/L mid-luteal) suggests anovulatory cycles are becoming more frequent — a hallmark of perimenopause.<br><br><strong style="color:var(--accent1)">Testosterone</strong> — often overlooked in women but important for energy, libido and mood. Declines gradually from the mid-30s.<br><br><strong style="color:var(--accent1)">TSH (Thyroid Stimulating Hormone)</strong> — thyroid dysfunction is common in perimenopausal women and can mimic or worsen symptoms. Worth checking if fatigue, weight gain or brain fog are prominent.<br><br><strong style="color:var(--accent1)">Vitamin D</strong> — deficiency is extremely common and worsens fatigue, mood and bone health. Optimal levels are generally considered above 75 nmol/L.<br><br><strong style="color:var(--accent1)">Ferritin</strong> — iron stores. Heavy or irregular periods can deplete ferritin, causing fatigue that is often mistaken for perimenopausal exhaustion.<div class="highlight">Reference ranges vary between labs. Always discuss your specific results with your GP or a menopause specialist — context matters as much as the numbers.</div>'},
  {q:'When should I see a doctor?',a:'Speak to your GP if:<br><ul style="margin:8px 0 0 16px;line-height:2;"><li>Symptoms are affecting your daily life</li><li>You have bleeding after confirmed menopause</li><li>You have very frequent spotting or prolonged heavy periods</li><li>Mood symptoms are severe or you feel you can\'t cope</li><li>You\'d like to discuss HRT or other treatments</li></ul><div class="highlight">You can also ask for a referral to a menopause specialist clinic. Many GPs now have specific menopause training.</div>'},
  {q:'What is PMDD and could it explain my symptoms?',a:'<strong>Premenstrual Dysphoric Disorder (PMDD)</strong> is a severe, hormone-sensitive mood disorder that causes significant psychological and physical symptoms in the 1&#8211;2 weeks before a period (the luteal phase), which resolve once bleeding begins.<br><br>PMDD affects around <strong>3&#8211;8% of people who menstruate</strong> and is distinct from ordinary PMS &#8212; the mood symptoms are often disabling, not merely uncomfortable. Common symptoms include severe anxiety, rage, depression, irritability, feeling out of control, insomnia, and brain fog &#8212; all time-locked to the luteal phase.<br><br><strong>PMDD and perimenopause often overlap</strong> and can be confused with each other. Fluctuating oestrogen in perimenopause can worsen pre-existing PMDD, and the luteal-phase pattern of PMDD can be mistaken for generalised perimenopausal mood instability.<div class="highlight">The key distinguishing feature of PMDD is <strong>cyclical timing</strong> &#8212; symptoms appear in the 1&#8211;2 weeks before your period and lift within a few days of it starting. Inner Flame\'s daily logging can help you identify whether your mood symptoms follow this pattern.</div>If you suspect PMDD, speak to your GP. Treatment options include SSRIs (which can be taken only in the luteal phase), hormonal treatments such as the combined pill or HRT, and psychological support. PMDD is a recognised medical condition &#8212; you deserve specialist assessment and support.'},
  {q:'What is endometriosis?',a:'<strong>Endometriosis</strong> is a chronic condition where tissue similar to the lining of the womb grows outside it &#8212; on the ovaries, fallopian tubes, bowel, bladder, or elsewhere. It affects around <strong>1 in 10 people with a uterus</strong> and takes an average of 7&#8211;9 years to diagnose.<br><br>Common symptoms include:<ul style="margin:8px 0 0 16px;line-height:2;"><li>Severe period pain (beyond typical cramping)</li><li>Pelvic pain throughout the cycle</li><li>Pain during or after sex</li><li>Heavy or irregular bleeding</li><li>Fatigue, bloating, bowel or bladder symptoms</li><li>Difficulty conceiving</li></ul>Endometriosis symptoms can overlap with perimenopause, particularly around pain, fatigue, and irregular bleeding. Some people are diagnosed with both simultaneously.<div class="highlight"><strong>Inner Flame is not designed to track endometriosis</strong> &#8212; it is a complex condition that deserves a dedicated tool and specialist care. If you recognise these symptoms, please speak to your GP and ask for a referral to a gynaecologist or endometriosis specialist. Endometriosis UK (endometriosis-uk.org) provides excellent support and resources.</div>'}
];

// ═══════════════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════════════
var logs = {};
try { logs = JSON.parse(localStorage.getItem('ember-build2-logs') || '{}'); } catch(e) {}
fixFlow(logs);
var selFlow = null, selSymptoms = {}, selTriggers = {}, selMoods = {}, selCustomTags = {}, waterGlasses = 0;
var calYear, calMonth;

// ═══════════════════════════════════════════════════════════════
// SEED HISTORICAL DATA
// ═══════════════════════════════════════════════════════════════
function seed() {
  var changed = false;
  HISTORICAL.forEach(function(pair) {
    var sD = new Date(pair[0]+'T12:00:00'), eD = new Date(pair[1]+'T12:00:00');
    var total = Math.round((eD-sD)/86400000)+1, day=0, cur=new Date(sD);
    while (cur<=eD) {
      var ds = d2s(cur);
      if (!logs[ds]) {
        day++;
        var flow = (day===1||day===total)?'light':((total>=5&&(day===2||day===3))?'heavy':'medium');
        logs[ds]={date:ds,flow:flow,symptoms:[],triggers:[],moods:[],water:0,activity:'',notes:'Imported from period log',_imp:true};
        changed=true;
      }
      cur.setDate(cur.getDate()+1);
    }
  });
  if (changed) lsSet('ember-build2-logs', logs);
}

// ═══════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════
function d2s(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function tod(){return d2s(new Date());}
function fmtDate(ds){var d=new Date(ds+'T12:00:00');return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}
function fmtShort(ds){var d=new Date(ds+'T12:00:00');return d.toLocaleDateString('en-GB',{day:'numeric',month:'short'});}
function lsGet(k){try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function getSettings(){return lsGet('ember-build2-settings')||{};}
function saveSettings(s){lsSet('ember-build2-settings',s);}
function toast(msg){var t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show');},2500);}
function toggleTip(id){var el=document.getElementById(id);if(el)el.classList.toggle('open');}

// ═══════════════════════════════════════════════════════════════
// TABS
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
// LOG DAY
// ═══════════════════════════════════════════════════════════════
function selectFlow(flow) {
  // Clear all flow chips
  document.querySelectorAll('.flow-chip').forEach(function(b){
    b.className='flow-chip';
  });
  // Set selection
  selFlow = flow;
  // Find the matching chip and highlight it
  document.querySelectorAll('.flow-chip').forEach(function(b){
    if(b.dataset.flow === flow) b.classList.add('selected-'+flow);
  });
}
function toggleMood(btn) {
  var m=btn.dataset.mood;
  if(selMoods[m]){delete selMoods[m];btn.classList.remove('active');}
  else{selMoods[m]=true;btn.classList.add('active');}
}
// ── Sliders ── blank until touched, so a number is only saved if it was chosen
var SLIDERS={'mood-intensity':'mi-display','energy-slider':'energy-display','sleep-slider':'sleep-display'};
function setSlider(id,v){
  var el=document.getElementById(id),on=v!=null&&v!=='',x=document.getElementById(id+'-x');
  if(!on&&document.activeElement===x)el.focus({preventScroll:true});
  el.value=on?v:3;el.classList.toggle('unset',!on);
  el.setAttribute('aria-valuetext',on?el.value+' of 5':'Not set');
  document.getElementById(SLIDERS[id]).textContent=on?el.value:'Not set';
  document.getElementById(SLIDERS[id]).classList.toggle('none',!on);
  x.style.visibility=on?'visible':'hidden';
}
function sliderVal(id){var el=document.getElementById(id);return el.classList.contains('unset')?null:Number(el.value);}
Object.keys(SLIDERS).forEach(function(id){
  var el=document.getElementById(id),touch=function(){setSlider(id,el.value);};
  el.addEventListener('input',touch);el.addEventListener('click',touch); // a tap on the middle counts as choosing 3
  // iPhones send no click for a tap on the handle, so watch the finger. Scrolling past doesn't count.
  var from=null;
  el.addEventListener('touchstart',function(e){var t=e.changedTouches[0];from=[t.clientX,t.clientY];},{passive:true});
  el.addEventListener('touchend',function(e){var t=e.changedTouches[0];if(from&&Math.abs(t.clientX-from[0])<10&&Math.abs(t.clientY-from[1])<10)touch();from=null;});
  el.addEventListener('touchcancel',function(){from=null;});
  el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();touch();}});
  setSlider(id,null);
});
var pendingLogDate = null;

function commitLog(date) {
  var was=Object.assign({},logs[date]);delete was._ex;delete was._imp;delete was._approx; // keep any fields this form doesn't show
  // Older entries may hold a watch score. It stays unless sleep is changed.
  var sl=sliderVal('sleep-slider'),keepPct=was.sleepMode==='pct'&&was.sleepPct!=null&&(was.sleep||null)===sl;
  logs[date]=Object.assign(was,{
    date:date,flow:selFlow,
    symptoms:Object.keys(selSymptoms),triggers:Object.keys(selTriggers),
    customTags:Object.keys(selCustomTags),
    moods:Object.keys(selMoods),moodIntensity:sliderVal('mood-intensity'),
    energy:sliderVal('energy-slider'),
    sleep:sl,sleepPct:keepPct?was.sleepPct:null,sleepMode:keepPct?'pct':'scale',
    water:waterGlasses,
    activity:document.getElementById('activity-select').value,
    notes:document.getElementById('log-notes').value,
    pmdd:was.pmdd
  });
  lsSet('ember-build2-logs',logs);
  toast('Entry saved');
  resetLogForm();
}
function resetLogForm(){
  selFlow=null;selSymptoms={};selTriggers={};selMoods={};selCustomTags={};
  selectFlow(null);
  document.querySelectorAll('#symptom-grid .chip').forEach(function(c){c.classList.remove('active');});
  document.querySelectorAll('#trigger-grid .chip').forEach(function(c){c.classList.remove('active','trigger-active');});
  document.querySelectorAll('.mood-btn').forEach(function(b){b.classList.remove('active');});
  Object.keys(SLIDERS).forEach(function(id){setSlider(id,null);});
  document.getElementById('activity-select').value='';
  document.getElementById('log-notes').value='';
  document.getElementById('log-date').value=tod();
  buildWaterRow(0);
}
// ═══════════════════════════════════════════════════════════════
// CUSTOM TAGS
// ═══════════════════════════════════════════════════════════════
function getCustomTags() {
  var s=getSettings();
  return s.customTags||[];
}
function saveCustomTagList(tags) {
  var s=getSettings();s.customTags=tags;saveSettings(s);
}
function saveCustomTag() {
  var input=document.getElementById('settings-tag-input');
  var val=input.value.trim();
  var status=document.getElementById('settings-tag-status');
  if(!val){status.textContent='Please enter a tag name.';return;}
  var tags=getCustomTags();
  // Normalise to title case, deduplicate
  var normalised=val.charAt(0).toUpperCase()+val.slice(1);
  if(tags.indexOf(normalised)>-1){status.textContent='"'+normalised+'" already exists.';return;}
  if(tags.length>=30){status.textContent='Maximum 30 custom tags reached.';return;}
  tags.push(normalised);
  saveCustomTagList(tags);
  input.value='';
  status.textContent='Tag "'+normalised+'" saved.';
  renderSettingsTagGrid();
  renderCustomTagGrid();
  setTimeout(function(){status.textContent='';},2500);
}
function deleteCustomTag(tag) {
  var tags=getCustomTags().filter(function(t){return t!==tag;});
  saveCustomTagList(tags);
  // Also remove from any active selection
  delete selCustomTags[tag];
  renderSettingsTagGrid();
  renderCustomTagGrid();
}
function addQuickTag() {
  // Add a tag from the Log Day quick-add input — saves to library AND selects it
  var input=document.getElementById('new-tag-input');
  var val=input.value.trim();
  if(!val) return;
  var normalised=val.charAt(0).toUpperCase()+val.slice(1);
  var tags=getCustomTags();
  if(tags.indexOf(normalised)===-1 && tags.length<30){
    tags.push(normalised);
    saveCustomTagList(tags);
  }
  selCustomTags[normalised]=true;
  input.value='';
  renderCustomTagGrid();
}

function medRow(m,ds){return '<div class="med-item"><div class="med-dot"></div><div class="med-info"><div class="med-name">'+esc(m.name)+'</div><div class="med-detail">'+doseText(medAt(m,ds))+'</div></div></div>';}
function renderLogMeds() {
  var ds=document.getElementById('log-date').value||tod(),meds=medsOn(ds);
  document.getElementById('log-meds-list').innerHTML=meds.length?meds.map(function(m){return medRow(m,ds);}).join(''):'<div class="hint">No medications recorded for this day. You can add them under Record.</div>';
}

// ═══════════════════════════════════════════════════════════════
// CALENDAR
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
// HISTORY
// ═══════════════════════════════════════════════════════════════

// ═══ CALENDAR, JOURNAL, CHARTS AND SHARED CONTROLS ═══
function changeMonth(dir){calMonth+=dir;if(calMonth>11){calMonth=0;calYear++;}if(calMonth<0){calMonth=11;calYear--;}renderCal();}
function calToday(){var n=new Date();calYear=n.getFullYear();calMonth=n.getMonth();renderCal();}
function openDay(ds){if(logs[ds])showDetail(ds);else openLogOverlay(null,ds);}
// Last bleeding day of the period that starts on s
function periodEnd(s){var last=s;for(var d=addDays(s,1);dayGap(last,d)<=2;d=addDays(d,1))if(isBleed(logs[d]))last=d;return last;}
function renderCal() {
  var MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
  var FN={spot:'spotting',light:'light bleeding',medium:'medium bleeding',heavy:'heavy bleeding'};
  var now=new Date(),toDay=tod(),r=nextRange(),seen={};
  document.getElementById('cal-month-label').innerHTML=MN[calMonth]+(calYear===now.getFullYear()?'':' <span>'+calYear+'</span>');
  document.getElementById('cal-now').hidden=calMonth===now.getMonth()&&calYear===now.getFullYear();
  var est=function(ds){return r.status==='ok'&&ds>=r.from&&ds<=r.to&&ds>=toDay&&!isBleed(logs[ds]);};
  var first=(new Date(calYear,calMonth,1).getDay()+6)%7,days=new Date(calYear,calMonth+1,0).getDate();
  var html=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(function(d){return '<div class="cal-wd" aria-hidden="true">'+d.charAt(0)+'</div>';}).join('');
  for(var d=1;d<=days;d++){
    var ds=calYear+'-'+String(calMonth+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
    var log=logs[ds],bl=isBleed(log),e=est(ds),cls='cd',say=[fmtDate(ds)],col=(first+d-1)%7;
    var same=bl?function(x){return isBleed(logs[x]);}:est;
    if(bl||e){
      cls+=bl?' bleed':' est-day';seen[bl?'bleed':'est']=1;
      if(col===0||d===1||!same(addDays(ds,-1)))cls+=' r-s';
      if(col===6||d===days||!same(addDays(ds,1)))cls+=' r-e';
      if(e)say.push('period may start');
    }
    if(log){cls+=' logged';say.push('logged');}
    if(log&&FN[log.flow]){say.push(log._approx?'period':FN[log.flow]);if(log.flow==='spot'){cls+=' spot';seen.spot=1;}}
    if(ds===toDay){cls+=' now';say.push('today');}
    html+='<button class="'+cls+'"'+(d===1&&first?' style="grid-column-start:'+(first+1)+'"':'')+(ds>toDay?' disabled':'')+' aria-label="'+say.join(', ')+'" onclick="openDay(\''+ds+'\')"><span>'+d+'</span></button>';
  }
  document.getElementById('cal-grid').innerHTML=html;
  document.getElementById('cal-key').innerHTML=[['bleed','Period'],['spot','Spotting'],['est','May start']].filter(function(k){return seen[k[0]];}).map(function(k){return '<span><i class="ck-'+k[0]+'"></i>'+k[1]+'</span>';}).join('');
}
// ── Words shown on screen. The stored value stays as it was, so old journals and backups still match. ──
function lab(x){return x==='Hot flashes'?'Hot flushes':x;}
function lowFirst(s){s=String(s);return s.charAt(0).toLowerCase()+s.slice(1);}
function listOf(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
function plural(n,w){return n+' '+w+(n===1?'':'s');}

// ── What you've noticed ──
// Compares the seven days before each period with the rest of the cycle. It counts back from the day
// the next period really started, so it works however uneven the cycles are.
var LOW_MOOD='Harder moods',LOW_SLEEP='Poor sleep',LOW_ENERGY='Low energy';
function dayItems(l){
  var a=(l.symptoms||[]).slice();
  if(moodLevel(l)===1)a.push(LOW_MOOD);
  if(l.sleep&&l.sleep<=2)a.push(LOW_SLEEP);
  if(l.energy&&l.energy<=2)a.push(LOW_ENERGY);
  return a;
}
function weekBefore(){
  var f={cycles:0,nb:0,no:0,hit:{},before:{},other:{}};
  getCycleLengths(true).slice(-6).forEach(function(c){
    var pe=periodEnd(c.from),wk=[];
    for(var i=0;i<c.gap;i++){
      var ds=addDays(c.from,i),l=logs[ds];if(!l||l._imp)continue;
      if(c.gap-i<=7&&ds>pe)wk.push(l);
      else{f.no++;dayItems(l).forEach(function(x){f.other[x]=(f.other[x]||0)+1;});}
    }
    // Skip a cycle when its last week was barely filled in, or was only bleeding
    if(wk.filter(function(l){return dayItems(l).length||(l.moods||[]).length;}).length<2)return;
    f.cycles++;f.nb+=wk.length;var seen={};
    wk.forEach(function(l){dayItems(l).forEach(function(x){f.before[x]=(f.before[x]||0)+1;seen[x]=1;});});
    Object.keys(seen).forEach(function(x){f.hit[x]=(f.hit[x]||0)+1;});
  });
  f.ready=f.cycles>=2&&f.nb>=6&&f.no>=10;
  return f;
}
// True when something clearly turns up more in the week before a period
function leans(f,x){
  var b=f.before[x]||0,o=f.other[x]||0;
  return f.ready&&b>=3&&(f.hit[x]||0)>=2&&f.hit[x]>=f.cycles/2&&b/f.nb>=1.5*o/f.no;
}
function renderNoticed(){
  var f=weekBefore(),n=f.cycles,h='',len=getCycleLengths(true).slice(-6).map(function(c){return c.gap;});
  var tot=function(x){return (f.before[x]||0)+(f.other[x]||0);},all=Object.keys(Object.assign({},f.before,f.other));
  if(f.ready){
    var yes=all.filter(function(x){return leans(f,x);}).sort(function(a,b){return f.hit[b]-f.hit[a]||f.before[b]-f.before[a];}).slice(0,5);
    var no=all.filter(function(x){return !leans(f,x)&&tot(x)>=4;}).sort(function(a,b){return tot(b)-tot(a);}).slice(0,Math.max(1,5-yes.length));
    h='<p class="lead">In the week before your last '+n+' periods</p><div class="rows">'+yes.concat(no).map(function(x){
      var k=f.hit[x]||0,y=yes.indexOf(x)>-1;
      return '<details class="fold"><summary><span>'+esc(lab(x))+'</span><em>'+(y?(k===n?(n===2?'before both':'before all '+n):'before '+k+' of '+n):'no pattern yet')+'</em></summary><p>'+(y?'You logged it on '+(f.before[x]||0)+' of '+plural(f.nb,'day')+' in the week before a period, and '+(f.other[x]||0)+' of '+plural(f.no,'other day')+'.':'You logged it on '+plural(tot(x),'day')+', spread through your cycle.')+'</p></details>';
    }).join('')+'</div>';
    if(!yes.length)h='<p class="lead">Nothing stands out before your periods so far.</p>'+h.replace(/<p class="lead">.*?<\/p>/,'');
  }else h='<p class="lead">Log how you feel through two full cycles and this page will tell you what tends to turn up before a period.</p>';
  if(len.length)h+='<p class="lead">'+(len.length===1?'Your last cycle was '+plural(len[0],'day')+'.':'Your last cycles were '+listOf(len)+' days.')+'</p>';
  document.getElementById('nt').innerHTML=h;
  var groups=[['Symptoms','symptoms'],['Moods','moods'],['Triggers','triggers'],['Your tags','customTags']].map(function(g){
    var r=countBy(g[1]);return r.length?'<h3>'+g[0]+'</h3><ul class="counts">'+r.map(function(e){return '<li><span>'+esc(lab(e[0]))+'</span><em>'+plural(e[1],'day')+'</em></li>';}).join('')+'</ul>':'';
  }).join('');
  document.getElementById('nt-all').hidden=!groups;
  document.getElementById('nt-counts').innerHTML=groups;
}

// ── One line back after logging today ──
// Only ever says something the journal shows. Most days it says nothing.
function dayReply(l){
  var T=tod(),it=dayItems(l);
  if(!it.length&&!(l.moods||[]).length&&!isBleed(l))return '';
  var run=function(f){var n=0;for(var d=T;logs[d]&&!logs[d]._imp&&f(logs[d]);d=addDays(d,-1))n++;return n;};
  var hard=run(function(x){return moodLevel(x)===1;}),r=nextRange();
  if(hard>=3)return 'That\u2019s '+hard+' harder days in a row. If it\u2019s getting heavy, <button onclick="openHelp()">there\u2019s help here</button>.';
  if(isBleed(l)){
    var c=getCycleLengths(true).slice(-1)[0];
    return r.last===T&&c?'A new cycle starts today. The last one was '+plural(c.gap,'day')+'.':'';
  }
  var f=weekBefore(),x=it.filter(function(i){return leans(f,i);}).sort(function(a,b){return f.hit[b]-f.hit[a]||f.before[b]-f.before[a];})[0];
  var near=r.status==='ok'&&T>=addDays(r.from,-7);
  if(x&&(near||r.status!=='ok')){
    var n=f.cycles,k=f.hit[x];
    return esc(lab(x))+' turned up in the week before '+(k<n?k+' of':n===2?'both of':'each of')+' your last '+n+' periods.'+(near?' You may be in that week now.':'');
  }
  var days=0,which='';
  (l.symptoms||[]).forEach(function(s){var n=run(function(e){return (e.symptoms||[]).indexOf(s)>-1;});if(n>days){days=n;which=s;}});
  if(days>=3)return 'That\u2019s '+days+' days in a row with '+esc(lowFirst(lab(which)))+'.';
  if(Object.keys(logs).filter(function(d){return (logs[d].moods||[]).length||(logs[d].symptoms||[]).length;}).length===1)return 'That\u2019s your first day logged. After two full cycles, you\u2019ll start to see what tends to come before a period.';
  return '';
}
function openHelp(){
  showTab('checkins');var d=document.querySelector('#pmdd-help details');
  d.open=true;d.scrollIntoView({block:'center'});d.querySelector('summary').focus({preventScroll:true});
}

// ── The phase card under the calendar ──
function renderPredict(){
  var r=nextRange(),p=cyclePhases(r),h='<div class="day-top"><h3>'+(p.cur>=0?PHASES[p.cur].t:p.day?'Day '+p.day:'Your cycle')+'</h3>'+(p.cur>=0?'<span class="quiet">Day '+p.day+'</span>':'')+'</div>';
  if(p.cur>=0)h+='<p>'+PHASES[p.cur].s+'</p>';
  if(r.status==='ok')h+='<p class="next">Next period, '+fmtShort(r.from)+' to '+fmtShort(r.to)+'</p><p class="hint">Estimates only, not for contraception.</p>';
  else h+='<p>'+estimateText(r)+'</p>';
  if(r.status==='few')h+='<button class="text-btn plain" onclick="showTab(\'past\');document.getElementById(\'usual-len\').scrollIntoView()">Set my usual cycle length</button>';
  document.getElementById('phase-card').innerHTML=h;
  if(document.getElementById('panel-phases').classList.contains('active'))renderPhaseGuide();
  if(document.getElementById('panel-noticed').classList.contains('active'))renderNoticed();
}
function renderPhaseGuide(){
  var r=nextRange(),p=cyclePhases(r),f=weekBefore(),yours=['','','',''];
  var when=['Starts on day 1','After your period','Around mid-cycle','Before your next period'];
  var pr=periodStarts(true).slice(-7).filter(function(s){return dayGap(periodEnd(s),tod())>2&&logs[s]._approx!=='start';}).slice(-6).map(function(s){return dayGap(s,periodEnd(s))+1;});
  if(pr.length){var a=Math.min.apply(null,pr),b=Math.max.apply(null,pr);yours[0]=(pr.length===1?'Your last one':'Your last '+pr.length)+' lasted '+(a===b?a:a+' to '+b)+(b===1?' day.':' days.');}
  var top=Object.keys(f.before).filter(function(x){return leans(f,x);}).sort(function(x,y){return f.before[y]-f.before[x];}).slice(0,3);
  if(top.length)yours[3]='For you, '+listOf(top.map(function(x){return esc(lowFirst(lab(x)));}))+' tend to turn up here.'.replace('tend',top.length===1?'tends':'tend');
  var note=document.getElementById('cy-guide-note');
  note.textContent=p.cur>=0?'':r.status==='none'?'What usually happens in each one.':r.status==='few'?'We need a little more of your record to say which one you\u2019re in.':'We can\u2019t tell which one you\u2019re in right now, but this is what usually happens.';
  note.hidden=p.cur>=0;
  document.getElementById('cy-guide').innerHTML=PHASES.map(function(x,i){
    return '<li class="cy-p-'+x.k+(i===p.cur?' on" aria-current="true':'')+'"><h3>'+x.t+'</h3><span class="quiet">'+(i===p.cur?'You are here':when[i])+'</span><p>'+x.d+'</p>'+(yours[i]?'<p class="cy-yours">'+yours[i]+'</p>':'')+'</li>';
  }).join('');
}

var FLAMES=['Great','Good','Okay','Low','Awful'],OLD_FLAME={Happy:'Great',Content:'Good',Neutral:'Okay'}; // older entries used the words on the left
var MOOD_LV={Great:4,Good:3,Okay:2,Happy:4,Empowered:4,Content:3,Neutral:2},MOOD_LN=['','Low or harder','Okay','Good','Great'];
// A day with several moods is shown by its lowest one
function hasFlame(l,m){return (l.moods||[]).some(function(x){return x===m||OLD_FLAME[x]===m;});}
function moodLevel(l){var m=(l&&l.moods)||[];return m.length?Math.min.apply(null,m.map(function(x){return MOOD_LV[x]||1;})):0;}
function flame(lv){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="var(--'+['','rose','ember2','ember','gold'][lv]+')" transform="translate(12 21) scale('+[0,.46,.64,.84,1][lv]+') translate(-12 -21)" d="M12.3 2c.8 4.300 6.200 6.400 6.200 12.300a6.500 6.700 0 0 1-13 0c0-2.700 1.300-4.500 2.600-5.700.2 1.500.9 2.500 1.800 2.900C9.700 8.300 10.600 4.700 12.300 2z"/></svg>';}
var jFilter='all',jMonths=3;
function setJFilter(f){jFilter=f;jMonths=3;renderHistory();}
function moreJournal(){jMonths+=6;renderHistory();}
function renderHistory() {
  var el=document.getElementById('history-list'),bar=document.getElementById('j-filter');
  var keys=Object.keys(logs).filter(function(k){return /^\d{4}-\d{2}-\d{2}$/.test(k);}).sort().reverse();
  bar.innerHTML=keys.length?[['all','All'],['periods','Periods'],['sx','Symptoms'],['notes','Notes']].map(function(f){return '<button class="sx'+(jFilter===f[0]?' active':'')+'" aria-pressed="'+(jFilter===f[0])+'" onclick="setJFilter(\''+f[0]+'\')">'+f[1]+'</button>';}).join(''):'';
  if(!keys.length){el.innerHTML='<section class="day blank"><h3>Nothing here yet</h3><p>Tap a mood or a symptom on Today and your first entry appears here.</p></section>';return;}
  var months=[],by={},add=function(ds,h){var m=ds.slice(0,7);if(!by[m]){by[m]=[];months.push(m);}by[m].push(h);};
  if(jFilter==='periods')periodStarts(true).reverse().forEach(function(s){
    var e=periodEnd(s),n=dayGap(s,e)+1;
    add(s,'<button class="je je-bleed" onclick="showDetail(\''+s+'\')"><span class="je-d"><b>'+Number(s.slice(8))+'</b>'+wday(s)+'</span><span class="je-m"><span class="je-t">'+(n===1?'1 day':n+' days')+'</span><span class="je-s">'+(n===1?fmtShort(s):fmtShort(s)+' to '+fmtShort(e))+'</span></span></button>');
  });
  else keys.forEach(function(ds){
    var l=logs[ds],sx=l.symptoms||[];
    if(jFilter==='sx'&&!sx.length||jFilter==='notes'&&!l.notes)return;
    var BL={spot:'Spotting',light:'Light bleeding',medium:'Medium bleeding',heavy:'Heavy bleeding'},lv=moodLevel(l);
    var head=[l._approx?'Period':BL[l.flow]].concat(l.moods||[]).filter(Boolean),tags=sx.map(lab).concat(l.customTags||[]);
    if(l.pmdd&&l.pmdd.bad)head.push('Bad day');
    var t=head.map(esc).join(', '),s=tags.map(esc).join(', ');
    if(!t){t=s||(l.notes?'Note':l.pmdd?'PMDD ratings':'Logged');if(t===s)s='';}
    add(ds,'<button class="je'+(isBleed(l)?' je-bleed':l.flow==='spot'?' je-spot':'')+'" onclick="showDetail(\''+ds+'\')"><span class="je-d"><b>'+Number(ds.slice(8))+'</b>'+wday(ds)+'</span><span class="je-m"><span class="je-t">'+t+'</span>'+(s?'<span class="je-s">'+s+'</span>':'')+(l.notes?'<span class="je-q">'+esc(l.notes)+'</span>':'')+'</span>'+(lv?'<span class="je-f">'+flame(lv)+'</span>':'')+'</button>');
  });
  if(!months.length){el.innerHTML='<section class="day blank"><p>'+{periods:'No periods logged yet.',sx:'No symptoms logged yet.',notes:'No notes yet. You can add one from the full day log.'}[jFilter]+'</p></section>';return;}
  el.innerHTML=months.slice(0,jMonths).map(function(m){
    return '<h3 class="j-month">'+new Date(m+'-15T12:00:00').toLocaleDateString('en-GB',{month:'long',year:'numeric'})+'</h3><div class="j-list">'+by[m].join('')+'</div>';
  }).join('')+(months.length>jMonths?'<button class="line-btn wide" onclick="moreJournal()">Show earlier months</button>':'');
}
function wday(ds){return new Date(ds+'T12:00:00').toLocaleDateString('en-GB',{weekday:'short'});}
function showDetail(ds) {
  var log=logs[ds];if(!log)return;
  var FN={none:'None',spot:'Spotting',light:'Light',medium:'Medium',heavy:'Heavy'};
  var ACT={rest:'Rest day',light:'Light activity',moderate:'Moderate exercise',intense:'Intense exercise'};
  var list=function(a){return a.map(function(s){return '<span class="tag">'+esc(lab(s))+'</span>';}).join('');};
  var h='<h3 class="detail-date" tabindex="-1">'+new Date(ds+'T12:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})+'</h3>';
  var row=function(l,v){if(v)h+='<div class="detail-row"><div class="detail-label">'+l+'</div><div class="detail-val">'+v+'</div></div>';};
  row('Bleeding',log._approx?'Period day':log.flow?(FN[log.flow]||esc(log.flow)):'');
  row('Mood',log.moods&&log.moods.length?esc(log.moods.join(', '))+(log.moodIntensity?' <span class="quiet">strength '+Number(log.moodIntensity)+' of 5</span>':''):'');
  row('Symptoms',log.symptoms&&log.symptoms.length?list(log.symptoms):'');
  row('Triggers',log.triggers&&log.triggers.length?list(log.triggers):'');
  row('Your tags',log.customTags&&log.customTags.length?list(log.customTags):'');
  if(log.pmdd){var lv=pmddLevel(log.pmdd);row('PMDD',[lv!==null?'Highest rating: '+PMDD_WORDS[lv].toLowerCase():'',log.pmdd.bad?'marked as a bad day':''].filter(Boolean).join(', '));}
  row('Energy',log.energy?Number(log.energy)+' of 5':'');
  row('Sleep',log.sleepMode==='pct'&&log.sleepPct!=null?Number(log.sleepPct)+'%':log.sleep?Number(log.sleep)+' of 5':'');
  row('Water',log.water?Number(log.water)+(Number(log.water)===1?' glass':' glasses'):'');
  row('Movement',log.activity?(ACT[log.activity]||esc(log.activity)):'');
  row('Medicines',medsOn(ds).map(function(m){return '<div>'+esc(m.name)+' <span class="quiet">'+doseText(medAt(m,ds))+'</span></div>';}).join(''));
  row('Notes',log.notes?esc(log.notes):'');
  h+='<div class="two"><button class="go" onclick="loadEntryForEdit(\''+ds+'\')">Edit</button><button class="line-btn danger" onclick="delEntry(\''+ds+'\')">Delete</button></div>';
  document.getElementById('detail-content').innerHTML=h;
  document.getElementById('detail-overlay').classList.add('open');
}
function countBy(field){
  var c={};Object.values(logs).forEach(function(l){if(!l._imp)(l[field]||[]).forEach(function(s){c[s]=(c[s]||0)+1;});});
  return Object.entries(c).sort(function(a,b){return b[1]-a[1];});
}
function renderStageBox() {
  var el=document.getElementById('stage-box-container'),dob=getSettings().dob;if(!el)return;
  if(!dob){el.innerHTML='<p class="hint" style="margin-top:0">Add your date of birth to see this. Tap your name at the top of Record.</p>';return;}
  var age=ageFrom(dob),cycles=getCycleLengths(true),avg=cycles.length?cycles.reduce(function(a,c){return a+c.gap;},0)/cycles.length:28,s,d;
  if(age<40){s='Pre-perimenopause';d='A good time to get to know what is usual for you.';}
  else if(age<45){s='Perhaps early perimenopause';d='Some people notice changes in their cycles or new symptoms around this age.';}
  else if(avg>35||cycles.some(function(c){return c.gap>60;})){s='Perhaps later perimenopause';d='Longer gaps between periods are common at this stage.';}
  else{s='Perhaps perimenopause';d='Tracking your cycles and symptoms gives you something solid to take to your GP.';}
  el.innerHTML='<div class="stage-name">'+s+'</div><p class="stage-desc">'+d+'</p><p class="hint">Based only on your age and cycle lengths. It isn\u2019t a diagnosis.</p>';
}
// ── Small shared controls ──
function pillGrid(el,tags,sel){
  el.innerHTML='';
  tags.forEach(function(t){
    var c=document.createElement('button');c.type='button';c.className='chip'+(sel[t]?' active':'');c.textContent=t;c.setAttribute('aria-pressed',!!sel[t]);
    c.onclick=function(){if(sel[t])delete sel[t];else sel[t]=true;c.classList.toggle('active',!!sel[t]);c.setAttribute('aria-pressed',!!sel[t]);};
    el.appendChild(c);
  });
}
function renderCustomTagGrid() {
  var grid=document.getElementById('custom-tag-grid'),tags=getCustomTags();if(!grid)return;
  if(tags.length)pillGrid(grid,tags,selCustomTags);else grid.innerHTML='<span class="hint" style="margin:0">None yet. Add one below.</span>';
}
function renderSettingsTagGrid() {
  var grid=document.getElementById('settings-tag-grid');if(!grid)return;
  grid.innerHTML='';
  getCustomTags().forEach(function(tag){
    var b=document.createElement('button');b.className='sx';b.textContent=tag+'  \u00d7';b.setAttribute('aria-label','Remove tag '+tag);
    b.onclick=function(){deleteCustomTag(tag);};grid.appendChild(b);
  });
}
function buildWaterRow(current) {
  waterGlasses=current||0;
  var row=document.getElementById('water-row');row.innerHTML='';
  for(var i=1;i<=8;i++)(function(i){
    var b=document.createElement('button');b.type='button';b.className='water-btn'+(i<=waterGlasses?' filled':'');b.setAttribute('aria-label',i+(i===1?' glass':' glasses'));b.setAttribute('aria-pressed',i<=waterGlasses);
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.500 4h13l-1.500 16h-10z"/></svg>';
    b.onclick=function(){buildWaterRow(waterGlasses===i?i-1:i);};row.appendChild(b);
  })(i);
  var cnt=document.createElement('span');cnt.className='water-count';cnt.textContent=waterGlasses+' of 8 glasses';row.appendChild(cnt);
}
function renderLearn() {
  var el=document.getElementById('learn-content');if(!el)return;
  el.innerHTML=LEARN_ARTICLES.map(function(a){return '<details class="fold"><summary>'+a.q+'</summary><div class="learn-body">'+(a.ukBadge?'<span class="uk-badge">UK guidance</span><br>':'')+a.a+'</div></details>';}).join('');
}
// ── Monthly check-in ──
function renderPeriForm() {
  var el=document.getElementById('peri-score-form');if(!el)return;
  var s=getSettings(),saved=(s.periScores&&s.periScores[s.periScores._latest])||{};
  el.innerHTML=PERI_SX.map(function(sx){
    var v=Number(saved[sx.k])||0,b='';
    for(var i=0;i<5;i++)b+='<button type="button" aria-pressed="'+(i===v)+'" class="'+(i===v?'active':'')+'" onclick="setPeri(\''+sx.k+'\','+i+')">'+i+'</button>';
    return '<div class="peri-item" role="group" aria-labelledby="pr-l-'+sx.k+'"><div class="peri-row" id="pr-l-'+sx.k+'">'+sx.l+'</div><div class="seg" id="pr-b-'+sx.k+'">'+b+'</div><input type="hidden" id="pr-'+sx.k+'" value="'+v+'"></div>';
  }).join('')+'<div class="peri-total-box"><span class="peri-big" id="peri-total">0</span> <span class="quiet">of '+PERI_SX.length*4+'</span><div class="peri-interp" id="peri-interp"></div></div>';
  updatePeriTotal();
}
function setPeri(k,v){
  document.getElementById('pr-'+k).value=v;
  Array.from(document.getElementById('pr-b-'+k).children).forEach(function(b,i){b.classList.toggle('active',i===v);b.setAttribute('aria-pressed',i===v);});
  updatePeriTotal();
}
function updatePeriTotal(){
  var t=PERI_SX.reduce(function(a,sx){var el=document.getElementById('pr-'+sx.k);return a+(el?Number(el.value):0);},0);
  document.getElementById('peri-total').textContent=t;document.getElementById('peri-interp').textContent=periInterp(t);
}
function updateScoreDonut(){
  var sc=getSettings().periScores||{},e=sc[sc._latest],el=document.getElementById('score-last');
  if(!e){el.textContent='Rate 15 symptoms once a month and see how things change.';return;}
  var t=scoreOf(e),k=Object.keys(sc).filter(function(x){return x!=='_latest';}).sort(),prev=k[k.indexOf(sc._latest)-1],d=prev?t-scoreOf(sc[prev]):null;
  el.textContent=t+' of '+PERI_SX.length*4+' on '+fmtDate(sc._latest)+(d===null?'':d?', '+Math.abs(d)+(d>0?' higher':' lower')+' than the time before':', the same as the time before')+'. A higher number means symptoms affected you more.';
}
function scoreOf(e){return Object.values(e).reduce(function(a,b){return a+Number(b);},0);}
function renderScoreHist(){
  var sc=getSettings().periScores||{},keys=Object.keys(sc).filter(function(k){return k!=='_latest';}).sort().reverse();
  document.getElementById('peri-score-history').innerHTML=keys.length?'<ul class="counts">'+keys.map(function(d){return '<li><span>'+fmtDate(d)+'</span><em>'+scoreOf(sc[d])+' of '+PERI_SX.length*4+'</em></li>';}).join('')+'</ul>':'<p class="hint">Your saved check-ins will be listed here.</p>';
}
function renderBloodHistory() {
  var el=document.getElementById('blood-history');if(!el)return;
  var all=getSettings().bloodResults||[],has=function(v){return v!==null&&v!==undefined&&v!=='';};
  if(!all.length){el.innerHTML='<p class="empty">Nothing added yet.</p>';return;}
  el.innerHTML=all.map(function(r,i){return{r:r,i:i};}).sort(function(a,b){return String(b.r.date).localeCompare(String(a.r.date));}).map(function(x){
    var r=x.r;
    return '<div class="bl"><div class="bl-h"><div><div class="mc-n">'+(r.date?fmtDate(r.date):'No date')+'</div>'+(r.lab?'<div class="mc-d">'+esc(r.lab)+'</div>':'')+'</div><button class="mc-x" aria-label="Delete this result" onclick="deleteBloodResult('+x.i+')">&#10005;</button></div><dl>'
      +BLOOD_MARKERS.filter(function(m){return has(r[m.k]);}).map(function(m){return '<div><dt>'+m.label+'</dt><dd>'+esc(r[m.k])+' <span class="quiet">'+m.unit+'</span></dd></div>';}).join('')+'</dl>'+(r.notes?'<p class="hint">'+esc(r.notes)+'</p>':'')+'</div>';
  }).join('');
}
function switchBloodTab(tab) {
  ['import','manual','paste'].forEach(function(t) {
    document.getElementById('blood-panel-'+t).style.display=t===tab?'block':'none';
    var b=document.getElementById('blood-tab-'+t);b.classList.toggle('active',t===tab);b.setAttribute('aria-pressed',t===tab);
  });
  document.getElementById('blood-manual-save-btn').style.display=tab==='manual'?'block':'none';
}

// ═══════════════════════════════════════════════════════════════
// DETAIL
// ═══════════════════════════════════════════════════════════════
function closeDetail(e){if(!e||e.target===document.getElementById('detail-overlay'))document.getElementById('detail-overlay').classList.remove('open');}
function loadEntryForEdit(ds) {
  if(!logs[ds])return;
  closeDetail();
  openLogOverlay(null,ds);
}
function fillLogForm(ds){
  var log=logs[ds];if(!log)return;
  document.getElementById('log-date').value=ds;
  // Flow — selectFlow uses 'selected-{flow}' classes
  selectFlow(log.flow||null);
  // Symptoms
  selSymptoms={};
  document.querySelectorAll('#symptom-grid .chip').forEach(function(c){
    var on=log.symptoms&&log.symptoms.indexOf(c.dataset.mood)>-1;
    c.classList.toggle('active',on);
    if(on) selSymptoms[c.dataset.mood]=true;
  });
  // Triggers
  selTriggers={};
  document.querySelectorAll('#trigger-grid .chip').forEach(function(c){
    var on=log.triggers&&log.triggers.indexOf(c.dataset.mood)>-1;
    c.classList.toggle('active',on);
    c.classList.toggle('trigger-active',on);
    if(on) selTriggers[c.dataset.mood]=true;
  });
  (log.symptoms||[]).forEach(function(x){selSymptoms[x]=true;});(log.triggers||[]).forEach(function(x){selTriggers[x]=true;});
  // Moods
  selMoods={};
  document.querySelectorAll('.mood-btn').forEach(function(b){
    var on=hasFlame(log,b.dataset.mood);
    b.classList.toggle('active',on);
  });
  (log.moods||[]).forEach(function(x){selMoods[x]=true;});
  // Sliders — just set value, no separate display element needed
  setSlider('mood-intensity',log.moodIntensity);setSlider('energy-slider',log.energy);setSlider('sleep-slider',log.sleep);
  document.getElementById('activity-select').value=log.activity||'';
  // Water
  waterGlasses=log.water||0;
  buildWaterRow(waterGlasses);
  // Notes
  var notesEl=document.getElementById('log-notes');
  if(notesEl) notesEl.value=log.notes||'';
  // Custom tags
  selCustomTags={};
  if(log.customTags){log.customTags.forEach(function(t){selCustomTags[t]=true;});}
  renderCustomTagGrid();
}
function delEntry(ds){
  if(!confirm('Delete this entry?'))return;
  delete logs[ds];lsSet('ember-build2-logs',logs);
  closeDetail();renderHistory();renderCal();renderPredict();updateTodayTab();toast('Entry deleted');
}

// ═══════════════════════════════════════════════════════════════
// PREDICT
// ═══════════════════════════════════════════════════════════════
// getCycleLengths: measures gap between CYCLE STARTS (first day of each bleed),
// not between consecutive flow days — fixes off-by-N error for multi-day periods.
// By default excludes seeded/imported entries for accurate anomaly detection.
function getCycleLengths(includeImported) {
  var st=periodStarts(includeImported);
  return st.slice(1).map(function(d,i){return{gap:dayGap(st[i],d),from:st[i],to:d};});
}

// ═══════════════════════════════════════════════════════════════
// TREND CHART — 30-day energy & sleep SVG line chart
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
// SCORE SPARKLINE — peri score trend over time
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
// INSIGHTS
// ═══════════════════════════════════════════════════════════════


// ═══════════════════════════════════════════════════════════════
// HORMONE PATTERN DETECTION
// Based on the algorithm suggested in review, adapted for Inner Flame's
// data structure, mobile-compatible JS, and corrected cycle logic.
// ═══════════════════════════════════════════════════════════════

// Predict next symptom window using real cycle avg + detected cluster day

// ═══════════════════════════════════════════════════════════════
// PMDD CHECK-IN
// Optional. Records daily ratings and shows them against logged periods.
// It never scores, labels or suggests a diagnosis.
// ═══════════════════════════════════════════════════════════════
var PMDD_ITEMS=[['low','Low or hopeless'],['anx','Anxious or on edge'],['swing','Tearful or up and down'],['angry','Angry or irritable'],['over','Overwhelmed'],['impact','How much it affected my day']];
var PMDD_WORDS=['Not at all','A little','Quite a bit','A lot'];
var SUPPORT_HTML='<details class="support"><summary>Need help now?</summary><p>If you\u2019re having thoughts of ending your life, or can\u2019t keep yourself safe, please reach out now. You deserve help today, not at your next appointment.</p><p><a href="tel:999">Call 999</a> if life is at risk<br><a href="tel:111">Call 111</a> and choose the mental health option<br><a href="tel:116123">Call Samaritans on 116 123</a>, day or night<br><a href="sms:85258">Text SHOUT to 85258</a></p></details>';
function setPmdd(on){var s=getSettings();s.pmddOn=on;saveSettings(s);renderPmddCard();renderPmddSet();toast(on?'Added to Today':'Taken off Today. Your ratings are kept.');}
function renderPmddSet(){
  var on=!!getSettings().pmddOn;
  document.getElementById('pmdd-set').innerHTML='<p class="hint">Six quick ratings a day, plus a one-tap bad day.</p><button class="'+(on?'line-btn':'go')+' wide" onclick="setPmdd('+!on+')">'+(on?'Take it off Today':'Add it to Today')+'</button>';
  document.getElementById('pmdd-help').innerHTML=SUPPORT_HTML;
}
function entryFor(d){return logs[d]||(logs[d]={date:d,symptoms:[],triggers:[],moods:[],customTags:[]});}
function setPmddVal(key,v){
  var e=entryFor(tod()),p=e.pmdd||(e.pmdd={});
  if(p[key]===v)delete p[key];else p[key]=v;
  if(!Object.keys(p).length)delete e.pmdd;
  lsSet('ember-build2-logs',logs);renderPmddCard();renderExampleBar();
  var b=document.getElementById('pm-'+key+v);if(b)b.focus({preventScroll:true});
}
function setBadDay(){
  var e=entryFor(tod()),p=e.pmdd||(e.pmdd={});
  if(p.bad)delete p.bad;else p.bad=1;
  if(!Object.keys(p).length)delete e.pmdd;
  lsSet('ember-build2-logs',logs);renderPmddCard();
}
var pmddOpen=false;
function renderPmddCard(){
  var el=document.getElementById('pmdd-card');if(!el)return;
  if(!getSettings().pmddOn){
    el.innerHTML='';return;
  }
  var p=(logs[tod()]||{}).pmdd||{};
  var rows=PMDD_ITEMS.map(function(it){
    return '<div class="pm-row" role="group" aria-label="'+it[1]+'"><div class="pm-lab">'+it[1]+'</div><div class="pm-btns">'+PMDD_WORDS.map(function(w,v){return '<button class="pm-btn" aria-pressed="'+(p[it[0]]===v)+'" id="pm-'+it[0]+v+'" onclick="setPmddVal(\''+it[0]+'\','+v+')">'+w+'</button>';}).join('')+'</div></div>';
  }).join('');
  var done=PMDD_ITEMS.filter(function(it){return p[it[0]]!==undefined;}).length;
  el.innerHTML='<section class="day pm" aria-label="PMDD check-in">'
    +'<button class="bad-btn" aria-pressed="'+(!!p.bad)+'" onclick="setBadDay()">'+(p.bad?'Bad day saved. That\u2019s enough for today.':'Bad day. Just save that.')+'</button>'
    +(p.bad?SUPPORT_HTML.replace('<details','<details open'):'')
    +'<details class="more pm-more"'+(pmddOpen?' open':'')+' ontoggle="pmddOpen=this.open"><summary>'+(done?done+' of '+PMDD_ITEMS.length+' rated today':p.bad?'Add ratings if you feel up to it':'PMDD check-in, '+PMDD_ITEMS.length+' quick taps')+'</summary>'+rows+(p.bad?'':SUPPORT_HTML)+'</details>'+'</section>';
}
function pmddLevel(p){
  if(!p)return null;
  var v=['low','anx','swing','angry','over'].filter(function(k){return p[k]!==undefined;}).map(function(k){return p[k];});
  return v.length?Math.max.apply(null,v):null;
}
// One row per cycle, so timing against bleeding can be seen side by side
function pmddChart(limit){
  var st=periodStarts(true),rows=[];
  st.forEach(function(s,i){
    var end=i+1<st.length?addDays(st[i+1],-1):tod(),n=Math.min(dayGap(s,end)+1,60),days=[],any=false;
    for(var k=0;k<n;k++){var l=logs[addDays(s,k)]||{},p=l.pmdd;if(p)any=true;days.push({lv:pmddLevel(p),bad:p&&p.bad,bl:isBleed(l)});}
    if(any)rows.push({s:s,n:n,days:days,now:i===st.length-1});
  });
  rows=rows.slice(-limit);
  if(!rows.length)return '';
  var max=Math.max.apply(null,rows.map(function(r){return r.n;}).concat([28])),w=320/max;
  return rows.map(function(r){
    return '<div class="pmc"><div class="pmc-h">'+(r.now?'This cycle, from ':'Cycle from ')+fmtDate(r.s)+'</div><svg viewBox="0 -5 320 63" role="img" aria-label="Daily ratings for the cycle starting '+fmtDate(r.s)+'. '+r.days.filter(function(d){return d.lv===3||d.bad;}).length+' days rated a lot or marked as a bad day.">'
      +r.days.map(function(d,i){var x=i*w,o='';
        if(d.lv!==null){var h=d.lv?d.lv*13:2;o+='<rect class="pmc-b" x="'+(x+.7).toFixed(1)+'" y="'+(44-h)+'" width="'+(w-1.4).toFixed(1)+'" height="'+h+'" rx="1.5"/>';}
        if(d.bad)o+='<circle class="pmc-x" cx="'+(x+w/2).toFixed(1)+'" cy="'+(d.lv?40-d.lv*13+(-1):39)+'" r="2.6"/>';
        if(d.bl)o+='<rect class="pmc-p" x="'+(x+.7).toFixed(1)+'" y="49" width="'+(w-1.4).toFixed(1)+'" height="6" rx="1.5"/>';
        return o;}).join('')+'<line x1="0" x2="320" y1="44.5" y2="44.5" class="pmc-l"/></svg></div>';
  }).join('')+'<div class="pmc-k"><span><i class="k-b"></i>Highest mood rating that day</span><span><i class="k-x"></i>Bad day</span><span><i class="k-p"></i>Period</span></div>';
}
function renderPmddInsights(){
  var el=document.getElementById('pmdd-insights');if(!el)return;
  var c=pmddChart(4);
  el.innerHTML=c?c+'<p class="hint">Each row is one cycle, starting on the first day of a period. Doctors usually ask for daily ratings over at least two cycles. This shows what you logged. It isn\u2019t a diagnosis.</p>':'<p class="hint">Your daily ratings will appear here, lined up against your periods, once you\u2019ve used the PMDD check-in and logged a period.</p>';
}

// ═══════════════════════════════════════════════════════════════
// QUICK CATCH-UP
// ═══════════════════════════════════════════════════════════════
function renderCatchUp(){
  var el=document.getElementById('catch-up');if(!el)return;
  var y=logs[addDays(tod(),-1)]||{},t=logs[tod()]||{};
  var has=function(l){return (l.symptoms||[]).length+(l.moods||[]).length>0;};
  document.getElementById('same-as').innerHTML=has(y)&&!has(t)?'<button onclick="sameAsYesterday()">Same as yesterday</button>':'';
  el.innerHTML=Object.keys(logs).length?'<button onclick="openLogOverlay(null,addDays(tod(),-1))">'+(logs[addDays(tod(),-1)]?'Change yesterday':'Fill in yesterday')+'</button>':'';
}
// Copies symptoms and mood only. Bleeding is never copied, because it would change cycle dates.
function sameAsYesterday(){
  var y=logs[addDays(tod(),-1)];if(!y)return;
  var e=entryFor(tod());
  e.symptoms=(y.symptoms||[]).slice();e.moods=(y.moods||[]).slice();
  lsSet('ember-build2-logs',logs);updateTodayTab();renderHistory();toast('Copied yesterday\u2019s symptoms and mood');
}
// ── First time here ──
function welcome(step){
  var el=document.getElementById('welcome'),h;
  el.hidden=false;document.body.classList.add('greeting');
  if(step===2){
    var opts='<option value="">Not sure</option><option value="on">It\u2019s still going</option>';
    for(var i=1;i<=10;i++)opts+='<option value="'+i+'">'+plural(i,'day')+'</option>';
    h='<button class="back" onclick="welcome(1)"><i></i>Back</button><h1 class="title" tabindex="-1">When did your last period start?</h1><p class="lead">A rough date is fine. Tap the box to pick one.</p>'
      +'<label for="w-date">First day</label><input type="date" id="w-date" max="'+tod()+'"><label for="w-len">How long did it last?</label><select id="w-len">'+opts+'</select>'
      +'<p class="hint" id="w-say" role="alert"></p><button class="go wide" onclick="welcomePeriod()">Start</button><button class="text-btn" onclick="welcomeDone()">I don\u2019t know, skip this</button>';
  }else{
    h='<div class="brand"><span class="logo" style="--w:52px" aria-hidden="true"><img src="logo-back.png" alt=""><img class="lit" src="logo-flame.png" alt=""><img src="logo-front.png" alt=""></span>Inner Flame</div><h1 class="title" tabindex="-1">Hello.</h1><p class="lead">This is a private place to keep track of perimenopause. What you log stays on this device, and we never see it.</p>'
      +'<label for="w-name">What should we call you?</label><input type="text" id="w-name" autocomplete="given-name" autocapitalize="words" value="'+esc(getSettings().name)+'" onkeydown="if(event.key===\'Enter\')welcomeName()">'
      +'<button class="go wide" onclick="welcomeName()">Next</button><button class="text-btn" onclick="welcome(2)">Skip</button>'
      +'<div class="w-more"><button class="text-btn" onclick="document.getElementById(\'import-file\').click()">I have a backup</button><button class="text-btn" onclick="welcomeDone();loadExample()">Just look around</button></div>';
  }
  el.innerHTML=h;window.scrollTo(0,0);el.querySelector('h1').focus({preventScroll:true});
}
function welcomeName(){
  var s=getSettings();s.name=document.getElementById('w-name').value.trim().replace(/\s+/g,' ');saveSettings(s);welcome(2);
}
function welcomePeriod(){
  var a=document.getElementById('w-date').value,v=document.getElementById('w-len').value,say=function(t){document.getElementById('w-say').textContent=t;};
  if(!a)return say('Pick a date, or skip this for now.');
  if(a>tod())return say('That\u2019s in the future. Please check the date.');
  if(v==='on'&&dayGap(a,tod())>20)return say('That\u2019s more than three weeks ago. Please check the date.');
  var n=v==='on'?dayGap(a,tod())+1:Number(v)||1;
  for(var i=0;i<n;i++){
    var d=addDays(a,i);if(d>tod())break;
    // The amount wasn't asked, so it is marked as a period day and never shown as medium bleeding
    var e=entryFor(d);e.flow='medium';e._approx=v?'days':'start';
  }
  lsSet('ember-build2-logs',logs);welcomeDone();
}
function welcomeDone(){
  var s=getSettings();s.started=true;saveSettings(s);
  document.getElementById('welcome').hidden=true;document.body.classList.remove('greeting');showTab('today');
}
// Made-up data so the app can be explored. Only offered when nothing is logged.
function loadExample(){
  if(Object.keys(logs).length)return;
  var gaps=[29,34,26,31],d=addDays(tod(),-gaps.reduce(function(a,b){return a+b;},0)-23),flows=['light','heavy','medium','medium','light'];
  gaps.concat([24]).forEach(function(g,c){
    for(var i=0;i<g;i++){
      var ds=addDays(d,i),left=g-i,late=c<4&&left<=9,e={date:ds,_ex:true,symptoms:[],triggers:[],moods:[],customTags:[]};
      if(i<5)e.flow=flows[i];else if(c===1&&i===15)e.flow='spot';
      if((i*7+c)%4===0)e.symptoms.push('Hot flashes');if((i*5+c)%6===0)e.symptoms.push('Insomnia');if(late&&i%2)e.symptoms.push('Brain fog');
      e.moods.push(late?'Low':i%3?'Good':'Okay');
      if(c>1&&(i+c)%9){var b=late?2+(i%2):i<2?1:(i%5===0?1:0);e.pmdd={low:b,anx:Math.max(0,b-(i%2)),swing:late?2:0,angry:b,over:late?3-(i%2):0,impact:late?2:0};if(late&&left===3)e.pmdd.bad=1;}
      if(ds<=tod()&&!(c%2&&i===12))logs[ds]=e;
    }
    d=addDays(d,g);
  });
  delete logs[tod()];
  var s=getSettings();s.pmddOn=true;s.example=true;saveSettings(s);lsSet('ember-build2-logs',logs);
  updateTodayTab();renderHistory();toast('Made-up data added');
}
// Removes only made-up entries. Anything the user logged or edited stays.
function dropExample(){
  Object.keys(logs).forEach(function(d){if(logs[d]&&logs[d]._ex)delete logs[d];});
  lsSet('ember-build2-logs',logs);
  var s=getSettings();if(s.example){delete s.example;delete s.pmddOn;saveSettings(s);}
}
function clearExample(){
  if(!confirm('Clear the made-up data? Anything you logged yourself will be kept.'))return;
  dropExample();updateTodayTab();renderHistory();toast('Made-up data cleared');
}
function renderExampleBar(){
  var el=document.getElementById('example-bar');if(!el)return;
  el.innerHTML=getSettings().example?'<div class="ex">You\u2019re looking at made-up data. <button onclick="clearExample()">Clear it</button></div>'
    :Object.keys(logs).length?'':'<div class="ex">New here? <button onclick="loadExample()">Try it with made-up data</button></div>';
}

// ═══════════════════════════════════════════════════════════════
// LEARN
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
// SETTINGS
// ═══════════════════════════════════════════════════════════════
var bodyShown={h:{},w:{}}; // what the form was filled with, so untouched values are kept exactly
function fieldNum(id){var v=parseFloat(document.getElementById(id).value);return isNaN(v)?null:v;}
function setField(id,v){document.getElementById(id).value=v==null?'':v;}
function rawHeight(u){
  if(u==='cm')return fieldNum('s-height');
  var f=fieldNum('s-height-ft'),i=fieldNum('s-height-in');
  return f===null&&i===null?null:(f||0)*30.48+(i||0)*2.54;
}
function rawWeight(u){
  if(u==='kg')return fieldNum('s-weight-kg');
  if(u==='lb'){var p=fieldNum('s-weight-lbs');return p===null?null:p*0.45359237;}
  var st=fieldNum('s-weight-st'),l=fieldNum('s-weight-lbs-part');
  return st===null&&l===null?null:((st||0)*14+(l||0))*0.45359237;
}
function formHeight(u){var v=rawHeight(u);return v===bodyShown.h.shown?bodyShown.h.value:v||null;}
function formWeight(u){var v=rawWeight(u);return v===bodyShown.w.shown?bodyShown.w.value:v||null;}
function showHeight(u,cm){
  cm=cm||null;var inches=cm?Math.round(cm/2.54):null;
  setField('s-height',cm?Math.round(cm):null);
  setField('s-height-ft',cm?Math.floor(inches/12):null);setField('s-height-in',cm?inches%12:null);
  ['cm','ft'].forEach(function(v){document.getElementById('h-btn-'+v).classList.toggle('active',v===u);});
  document.getElementById('h-cm-row').style.display=u==='cm'?'block':'none';
  document.getElementById('h-ft-row').style.display=u==='ft'?'flex':'none';
  bodyShown.h={value:cm,shown:rawHeight(u)};
}
function showWeight(u,kg){
  kg=kg||null;var lbs=kg?Math.round(kg/0.45359237):null;
  setField('s-weight-kg',kg?Math.round(kg*10)/10:null);setField('s-weight-lbs',lbs);
  setField('s-weight-st',kg?Math.floor(lbs/14):null);setField('s-weight-lbs-part',kg?lbs%14:null);
  ['kg','st','lb'].forEach(function(v){document.getElementById('w-btn-'+v).classList.toggle('active',v===u);});
  document.getElementById('w-kg-row').style.display=u==='kg'?'block':'none';
  document.getElementById('w-st-row').style.display=u==='st'?'flex':'none';
  document.getElementById('w-lb-row').style.display=u==='lb'?'block':'none';
  bodyShown.w={value:kg,shown:rawWeight(u)};
}
// Switching unit converts whatever is in the box
function setHeightUnit(u){var s=getSettings(),cm=formHeight(s.heightUnit||'cm');s.heightUnit=u;saveSettings(s);showHeight(u,cm);}
function setWeightUnit(u){var s=getSettings(),kg=formWeight(s.weightUnit||'kg');s.weightUnit=u;saveSettings(s);showWeight(u,kg);}

// renderSettings defined below

// ═══════════════════════════════════════════════════════════════
// BLOOD TEST RESULTS
// ═══════════════════════════════════════════════════════════════
function saveBloodResult() {
  var statusEl = document.getElementById('blood-save-status');
  var date = document.getElementById('blood-date').value;
  if(!date){statusEl.textContent='Please select the date of your test.';return;}

  var result = {
    date:   date,
    lab:    document.getElementById('blood-lab').value.trim(),
    fsh:    document.getElementById('blood-fsh').value,
    lh:     document.getElementById('blood-lh').value,
    e2:     document.getElementById('blood-e2').value,
    prog:   document.getElementById('blood-prog').value,
    testo:  document.getElementById('blood-testo').value,
    tsh:    document.getElementById('blood-tsh').value,
    vitd:   document.getElementById('blood-vitd').value,
    ferritin: document.getElementById('blood-ferritin').value,
    notes:  document.getElementById('blood-notes').value.trim()
  };

  // Check at least one value was entered
  var hasValues = ['fsh','lh','e2','prog','testo','tsh','vitd','ferritin'].some(function(k){return result[k]!=='';});
  if(!hasValues){statusEl.textContent='Please enter at least one test value.';return;}

  // Convert filled values to numbers, leave empty as null
  ['fsh','lh','e2','prog','testo','tsh','vitd','ferritin'].forEach(function(k){
    result[k] = result[k]!=='' ? Number(result[k]) : null;
  });

  var s = getSettings();
  s.bloodResults = s.bloodResults||[];
  s.bloodResults.push(result);
  s.bloodResults.sort(function(a,b){return a.date.localeCompare(b.date);});
  saveSettings(s);

  // Clear form
  ['blood-date','blood-lab','blood-fsh','blood-lh','blood-e2','blood-prog',
   'blood-testo','blood-tsh','blood-vitd','blood-ferritin','blood-notes'].forEach(function(id){
    document.getElementById(id).value='';
  });
  statusEl.innerHTML='<span style="color:var(--accent3)">&#10003; Result saved for '+fmtDate(date)+'</span>';
  setTimeout(function(){statusEl.textContent='';},3000);
  renderBloodHistory();
}

function deleteBloodResult(index) {
  if(!confirm('Delete this blood test result?')) return;
  var s=getSettings();
  s.bloodResults=s.bloodResults||[];
  s.bloodResults.splice(index,1);
  saveSettings(s);
  renderBloodHistory();
}


function saveProfile() {
  var s=getSettings(),dob=document.getElementById('s-dob').value;
  if(dob>tod()){toast('Date of birth can\u2019t be in the future');return;}
  s.name=document.getElementById('s-name').value.trim().replace(/\s+/g,' ');
  s.dob=dob;
  s.heightCm=formHeight(s.heightUnit||'cm');
  s.weightKg=formWeight(s.weightUnit||'kg');
  saveSettings(s);renderSettings();updateTodayTab();
  document.getElementById('profile-edit-form').style.display='none';
  if(document.activeElement)document.activeElement.blur();
  window.scrollTo(0,0);
  toast(s.name?'Saved. Hello, '+firstName(s)+'!':'Profile saved');
}

// Medications
// A medicine keeps its first dose, plus dated changes and an optional last day.
// Older entries without dates still work and are shown as "start date not recorded".
var MED_TYPES={patch:'Patch',gel:'Gel',spray:'Spray',pill:'Pill or tablet',pessary:'Pessary or vaginal cream',coil:'Hormonal coil',injection:'Injection',other:'Other'};
var MED_FREQ={daily:'Daily',twice:'Twice daily',alternate:'Alternate days',twiceweek:'Twice a week',weekly:'Weekly',cyclic:'Part of each month',asneeded:'As needed',fitted:'Fitted, stays in'};
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function medChanges(m){return (m.changes||[]).slice().sort(function(a,b){return a.date.localeCompare(b.date);});}
function medOn(m,ds){return (!m.start||m.start<=ds)&&(!m.stop||m.stop>=ds);}
function medAt(m,ds){
  var r={dose:m.dose,freq:m.freq};
  medChanges(m).forEach(function(c){if(c.date<=ds)r={dose:c.dose,freq:c.freq};});
  return r;
}
function medsOn(ds){return (getSettings().medications||[]).filter(function(m){return medOn(m,ds);});}
function doseText(d){return [d.dose&&d.dose!=='-'?esc(d.dose):'',MED_FREQ[d.freq]?MED_FREQ[d.freq].toLowerCase():esc(d.freq)].filter(Boolean).join(', ');}
function medOptions(o,sel){return Object.keys(o).map(function(k){return '<option value="'+k+'"'+(k===sel?' selected':'')+'>'+o[k]+'</option>';}).join('');}
function medEvents(m){
  var ev=[{date:m.start||'',text:'Started: '+doseText({dose:m.dose,freq:m.freq})}];
  medChanges(m).forEach(function(c){ev.push({date:c.date,text:'Changed to '+doseText(c),change:c.date});});
  if(m.stop)ev.push({date:m.stop,text:'Last day taken',stop:true});
  return ev;
}
function saveMeds(fn,msg){
  var s=getSettings();s.medications=s.medications||[];
  if(fn(s.medications)===false)return false;
  saveSettings(s);renderMedList();renderLogMeds();updateTodayTab();if(msg)toast(msg);return true;
}
function addMed() {
  var v=function(id){return document.getElementById(id).value.trim();};
  var name=v('med-name'),start=v('med-start');
  if(!name){toast('Please enter a medication name');return;}
  if(start>tod()){toast('Start date can\u2019t be in the future');return;}
  saveMeds(function(l){var m={name:name,type:v('med-type'),dose:v('med-dose')||'-',freq:v('med-freq')};if(start)m.start=start;l.push(m);},'Medication added');
  ['med-name','med-dose','med-start'].forEach(function(id){document.getElementById(id).value='';});
  document.querySelector('#med-section .madd').open=false;
}
function deleteMed(i) {
  var m=(getSettings().medications||[])[i];if(!m)return;
  if(!confirm('Delete '+m.name+' and its history? If you\u2019ve stopped taking it, use "I\u2019ve stopped" instead, so it stays in your record.'))return;
  saveMeds(function(l){l.splice(i,1);},'Medication deleted');
}
var medForm=null; // {i:index, kind:'change'|'stop'|'start'}
function openMedForm(i,kind){medForm=medForm&&medForm.i===i&&medForm.kind===kind?null:{i:i,kind:kind};renderMedList();}
function saveMedForm(){
  var i=medForm.i,kind=medForm.kind,date=document.getElementById('mf-date').value,m=getSettings().medications[i],ch=medChanges(m),last=ch.length?ch[ch.length-1].date:'';
  if(!date){toast('Please choose a date');return;}
  if(date>tod()){toast('Please choose today or an earlier date');return;}
  if(kind==='start'&&((ch.length&&date>ch[0].date)||(m.stop&&date>m.stop))){toast('That\u2019s after a later change');return;}
  if(kind==='change'&&((m.start&&date<m.start)||(m.stop&&date>m.stop))){toast('That\u2019s outside the dates you took it');return;}
  if(kind==='stop'&&((m.start&&date<m.start)||date<last)){toast('That\u2019s before an earlier date');return;}
  var dose=kind==='change'?document.getElementById('mf-dose').value.trim():'';
  if(kind==='change'&&!dose){toast('Please enter the new dose');return;}
  medForm=null;
  saveMeds(function(l){
    var x=l[i];
    if(kind==='start')x.start=date;
    else if(kind==='stop')x.stop=date;
    else {x.changes=(x.changes||[]).filter(function(c){return c.date!==date;});x.changes.push({date:date,dose:dose,freq:document.getElementById('mf-freq').value});}
  },'Saved');
}
function undoMedEvent(i,date){
  if(!confirm('Remove this line from the history?'))return;
  saveMeds(function(l){if(date==='stop')delete l[i].stop;else l[i].changes=(l[i].changes||[]).filter(function(c){return c.date!==date;});},'Removed');
}
function medFormHtml(m){
  var k=medForm.kind,now=medAt(m,tod());
  return '<div class="mf"><label for="mf-date">'+({start:'When did you start?',stop:'Last day you took it',change:'When did it change?'})[k]+'</label><input type="date" id="mf-date" max="'+tod()+'" value="'+(k==='start'?m.start||'':tod())+'">'
    +(k==='change'?'<label for="mf-dose">New dose</label><input type="text" id="mf-dose" placeholder="e.g. 50 micrograms"><label for="mf-freq">How often</label><select id="mf-freq">'+medOptions(MED_FREQ,now.freq)+'</select>':'')
    +'<button class="btn-primary" onclick="saveMedForm()">Save</button></div>';
}
function renderMedList() {
  var meds=getSettings().medications||[],el=document.getElementById('med-list');
  if(!meds.length){el.innerHTML='<p class="empty">Nothing added yet.</p>';return;}
  var card=function(m,i){
    var open=medForm&&medForm.i===i;
    return '<div class="mc'+(m.stop?' mc-off':'')+'"><div class="mc-top"><div><div class="mc-n">'+esc(m.name)+'</div><div class="mc-d">'+[MED_TYPES[m.type]&&m.type!=='other'?MED_TYPES[m.type]:'',doseText(medAt(m,m.stop||tod()))].filter(Boolean).join(' &middot; ')+'</div></div><button class="mc-x" aria-label="Delete '+esc(m.name)+'" onclick="deleteMed('+i+')">&#10005;</button></div>'
      +'<ol class="mt">'+medEvents(m).map(function(e){return '<li><span class="mt-d">'+(e.date?fmtDate(e.date):'Start date not recorded')+'</span><span>'+e.text+'</span>'+(e.change||e.stop?'<button class="mt-x" aria-label="Remove this line" onclick="undoMedEvent('+i+',\''+(e.stop?'stop':e.change)+'\')">Undo</button>':'')+'</li>';}).join('')+'</ol>'
      +'<div class="mc-b">'+(m.stop?'':'<button onclick="openMedForm('+i+',\'change\')">Dose changed</button><button onclick="openMedForm('+i+',\'stop\')">I\u2019ve stopped</button>')+'<button onclick="openMedForm('+i+',\'start\')">'+(m.start?'Edit start date':'Add start date')+'</button></div>'
      +(open?medFormHtml(m):'')+'</div>';
  };
  var on='',off='';
  meds.forEach(function(m,i){if(m.stop)off+=card(m,i);else on+=card(m,i);});
  el.innerHTML=on+(off?'<div class="mc-h">Stopped</div>'+off:'');
}
// All medicine dates in one list, oldest first, for the GP report
function medReport(){
  var meds=getSettings().medications||[];
  if(!meds.length)return '<div>None recorded</div>';
  var now=meds.filter(function(m){return medOn(m,tod());}),ev=[];
  meds.forEach(function(m){medEvents(m).forEach(function(e){if(e.date)ev.push({date:e.date,name:m.name,text:e.text});});});
  ev.sort(function(a,b){return a.date.localeCompare(b.date);});
  var undated=meds.filter(function(m){return !m.start;}).map(function(m){return esc(m.name);});
  return '<div><em>Taking now</em></div>'+(now.length?'<ul>'+now.map(function(m){return '<li>'+esc(m.name)+': '+[MED_TYPES[m.type]&&m.type!=='other'?MED_TYPES[m.type].toLowerCase():'',doseText(medAt(m,tod()))].filter(Boolean).join(', ')+'</li>';}).join('')+'</ul>':'<div>Nothing recorded</div>')
    +(ev.length?'<div><em>History</em></div><table class="rt">'+ev.map(function(e){return '<tr><td>'+fmtDate(e.date)+'</td><td><strong>'+esc(e.name)+'</strong><br>'+e.text+'</td></tr>';}).join('')+'</table>':'')
    +(undated.length?'<div>Start date not recorded: '+undated.join(', ')+'</div>':'');
}

// Peri score
function periInterp(s){var p=s/(PERI_SX.length*4);if(p===0)return 'No symptoms reported this month.';if(p<0.25)return 'Mild impact, symptoms present but manageable.';if(p<0.5)return 'Moderate impact, symptoms noticeably affecting daily life.';if(p<0.75)return 'Significant impact, consider speaking with your GP or a menopause specialist.';return 'Severe impact, please speak with your doctor about your symptoms.';}
function savePeriscore(){var s=getSettings();if(!s.periScores)s.periScores={};var t=tod(),entry={};PERI_SX.forEach(function(sx){var el=document.getElementById('pr-'+sx.k);entry[sx.k]=el?Number(el.value):0;});s.periScores[t]=entry;s.periScores._latest=t;saveSettings(s);toast('Check-in saved');renderScoreHist();updateScoreDonut();document.getElementById('peri-fold').open=false;}
// Notifications
function toggleNotif() {
  var enabled=document.getElementById('notif-toggle').checked;
  var s=getSettings();
  if(enabled){
    if(!('Notification' in window)){toast('Notifications not supported in this browser');document.getElementById('notif-toggle').checked=false;return;}
    Notification.requestPermission().then(function(perm){
      if(perm==='granted'){s.notifEnabled=true;saveSettings(s);document.getElementById('notif-status').textContent='Reminders are on. You\'ll get a nudge at 8pm if Inner Flame is open.';toast('Reminders enabled!');}
      else{s.notifEnabled=false;saveSettings(s);document.getElementById('notif-toggle').checked=false;document.getElementById('notif-status').textContent='Permission denied. Please enable notifications in your browser settings.';}
    });
  } else{s.notifEnabled=false;saveSettings(s);document.getElementById('notif-status').textContent='Reminders are off.';}
}

// ═══════════════════════════════════════════════════════════════
// HEALTH REPORT
// ═══════════════════════════════════════════════════════════════
function generateReport() {
  var s=getSettings(),now=new Date();
  var cutoff=new Date(now);cutoff.setMonth(cutoff.getMonth()-3);
  var all=Object.values(logs).filter(function(l){return new Date(l.date+'T12:00:00')>=cutoff;});
  var total=all.length;
  if(!total){toast('No data in the last 3 months');return;}
  var fDays=all.filter(isBleed).length;
  var sDays=all.filter(function(l){return l.flow==='spot';}).length;
  var sc={};all.forEach(function(l){(l.symptoms||[]).forEach(function(sx){sc[sx]=(sc[sx]||0)+1;});});
  var topSx=Object.entries(sc).sort(function(a,b){return b[1]-a[1];}).slice(0,5).map(function(e){return esc(lab(e[0]))+' ('+e[1]+' days)';}).join(', ')||'None logged';
  var wE=all.filter(function(l){return l.energy;}),wS=all.filter(function(l){return l.sleep;});
  var aE=wE.length?(wE.reduce(function(s,l){return s+Number(l.energy);},0)/wE.length).toFixed(1):'N/A';
  var aS=wS.length?(wS.reduce(function(s,l){return s+Number(l.sleep);},0)/wS.length).toFixed(1):'N/A';
  var repCycles=getCycleLengths(true).filter(function(c){return c.gap<100;});
  var avgCycleLen=repCycles.length?(repCycles.reduce(function(a,c){return a+c.gap;},0)/repCycles.length).toFixed(1):'N/A';
  var longestCycle=repCycles.length?Math.max.apply(null,repCycles.map(function(c){return c.gap;})):'N/A';
  var scores=s.periScores||{};
  var scoreKeys=Object.keys(scores).filter(function(k){return k!=='_latest';}).filter(function(k){return new Date(k+'T12:00:00')>=cutoff;}).sort();
  var scoreStr=scoreKeys.length?scoreKeys.map(function(k){var t=Object.values(scores[k]).reduce(function(a,b){return a+Number(b);},0);return fmtDate(k)+': '+t+'/'+(PERI_SX.length*4);}).join('<br>'):'None in this period';
  var dateLabel=now.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});

  var html='<div class="report-preview" id="report-body">'
    +'<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;flex-wrap:wrap;gap:8px;">'
    +'<div><h3 style="margin-bottom:2px">Cycle and symptom summary</h3>'
    +'<div style="font-size:0.74rem;color:var(--text-dim)">'+dateLabel+(s.name?' &middot; '+esc(s.name):'')+'</div></div>'
    +'<button class="line-btn" onclick="window.print()">Print or save as PDF</button>'
    +'</div><hr>'
    +'<strong>Last 3 months</strong><br>Days logged: '+total+' &middot; Period days: '+fDays+' &middot; Spotting days: '+sDays+'<hr>'
    +'<strong>Cycles</strong><br>Average: '+avgCycleLen+' days &middot; Longest gap: '+longestCycle+' days<hr>'
    +(pmddChart(4)?'<strong>Daily mood ratings by cycle</strong><br>'+pmddChart(4)+'<p class="hint">Ratings entered by the user: 0 not at all, 3 a lot.</p><hr>':'')
    +'<strong>Most logged symptoms</strong><br>'+topSx+'<hr>'
    +'<strong>Averages</strong><br>Energy: '+(wE.length?aE+'/5':'not logged')+' &middot; Sleep: '+(wS.length?aS+'/5':'not logged')+'<hr>'
    +'<strong>Monthly check-ins</strong> (higher means more affected)<br>'+scoreStr+'<hr>'
    +'<strong>HRT and medicines</strong>'+medReport()+'<hr>'
    +'<span style="font-size:0.72rem;color:var(--text-dim)">For personal reference and clinical discussion only. Not a medical diagnosis.</span>'
    +'<div class="made"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><clipPath id="markTop"><path d="M1.5 17.7L2.4 17.8L3.3 18.1L4.1 18.1L5.0 17.7L5.9 17.0L6.8 16.0L7.6 14.9L8.5 13.9L9.4 13.0L10.3 12.6L11.1 12.5L12.0 13.5L12.9 14.7L13.8 14.9L14.6 14.7L15.5 14.4L16.4 14.1L17.3 13.9L18.1 13.8L19.0 14.3L19.9 15.4L20.8 16.7L21.6 17.7L22.5 18.1V0H1.5Z"/></clipPath><g clip-path="url(#markTop)"><path transform="translate(-.6 -1)" fill="#C2502A" d="'+PAL_FLAME+'"/></g><path d="M1.5 20.0L2.4 20.1L3.3 20.4L4.1 20.4L5.0 20.0L5.9 19.3L6.8 18.3L7.6 17.2L8.5 16.2L9.4 15.3L10.3 14.9L11.1 14.8L12.0 15.8L12.9 17.0L13.8 17.2L14.6 17.0L15.5 16.7L16.4 16.4L17.3 16.2L18.1 16.1L19.0 16.6L19.9 17.7L20.8 19.0L21.6 20.0L22.5 20.4" fill="none" stroke="#4F8A8F" stroke-width="2.2" stroke-linecap="round"/></svg>Made with Inner Flame, from entries the user logged</div>'
    +'</div>';

  document.getElementById('report-preview').innerHTML=html;
  toast('Report ready');
}

// ═══════════════════════════════════════════════════════════════
// EXPORT / IMPORT DATA BACKUP
// ═══════════════════════════════════════════════════════════════
function exportData() {
  var s=getSettings(),real={},made=!!s.example;
  // Made-up entries never go into a backup
  Object.keys(logs).forEach(function(d){if(!logs[d]._ex)real[d]=logs[d];});
  if(made&&!Object.keys(real).length){toast('This is made-up data, so there\u2019s nothing to save');return;}
  delete s.example;delete s.lastBackup;if(made)delete s.pmddOn;
  var text=JSON.stringify({exportedAt:new Date().toISOString(),appVersion:'Inner Flame v1',logs:real,settings:s},null,2);
  var phone=window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.saveBackup;
  if(phone){
    // On the iPhone the Files screen opens, and only a finished save counts
    phone.postMessage({text:text,date:tod()}).then(function(ok){if(ok)backupSaved('Backup saved \u2713');else toast('Backup not saved');},function(){toast('Sorry, the backup couldn\u2019t be saved');});
    return;
  }
  // Opened from an iPhone Home Screen there are no downloads, so the share screen offers "Save to Files"
  var file=navigator.standalone&&window.File?new File([text],'inner-flame-backup-'+tod()+'.json',{type:'application/json'}):null;
  if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
    navigator.share({files:[file]}).then(function(){backupSaved('Backup saved \u2713');},function(){toast('Backup not saved');});
    return;
  }
  var a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type:'application/json'}));
  a.href=url;a.download='inner-flame-backup-'+tod()+'.json';
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  setTimeout(function(){URL.revokeObjectURL(url);},60000);
  backupSaved('Backup sent to your downloads');
}
function backupSaved(msg){var s=getSettings();s.lastBackup=tod();saveSettings(s);renderLastBackup();toast(msg);}
function renderLastBackup(){
  var d=getSettings().lastBackup,n=d?dayGap(d,tod()):0;
  document.getElementById('last-backup').textContent=!d?'No backup saved from this device yet.':'Last backup: '+(n<1?'today':n===1?'yesterday':plural(n,'day')+' ago')+'.';
}
function importData(event) {
  var file=event.target.files[0];
  if(!file)return;
  var reader=new FileReader();
  reader.onload=function(){openBackup(reader.result);};
  reader.onerror=function(){backupSays('That file couldn\u2019t be read. Nothing was changed.',true);};
  reader.readAsText(file);
  // Reset file input so same file can be re-selected
  event.target.value='';
}
function backupSays(msg,bad){
  var el=document.getElementById('import-status');el.textContent=msg;el.style.color=bad?'var(--ember)':'var(--text)';
  toast(bad?msg:'Backup opened \u2713');
}
function openBackup(text){
  var data,isObj=function(x){return !!x&&typeof x==='object'&&!Array.isArray(x);};
  try{data=JSON.parse(text);}catch(e){data=null;}
  if(!isObj(data)||!(isObj(data.logs)||isObj(data.settings)))return backupSays('That isn\u2019t an Inner Flame backup. Nothing was changed.',true);
  var before=localStorage.getItem('ember-build2-logs'),beforeSet=localStorage.getItem('ember-build2-settings');
  dropExample(); // never mix made-up entries with a real journal
  var added=0,kept=0,from=fixFlow(isObj(data.logs)?data.logs:{});
  // Days already logged here stay as they are. The backup fills in the rest.
  Object.keys(from).forEach(function(d){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!isObj(from[d])||from[d]._ex)return;
    if(!logs[d]||logs[d]._imp){logs[d]=from[d];added++;}else kept++;
  });
  var s=getSettings();
  if(isObj(data.settings)){delete data.settings.example;delete data.settings.lastBackup;Object.assign(s,data.settings);}
  if(!lsSet('ember-build2-logs',logs)||!lsSet('ember-build2-settings',s)){
    // No room: put everything back exactly as it was
    [['ember-build2-logs',before],['ember-build2-settings',beforeSet]].forEach(function(x){if(x[1]===null)localStorage.removeItem(x[0]);else localStorage.setItem(x[0],x[1]);});
    logs=JSON.parse(before||'{}');
    return backupSays('There isn\u2019t enough space to open that backup. Nothing was changed.',true);
  }
  applyTheme();renderCustomTagGrid();
  renderSettings();renderLearn();renderHistory();renderCal();updateTodayTab();
  if(!document.getElementById('welcome').hidden)welcomeDone();
  backupSays((added?plural(added,'day')+' added.':'Nothing new to add.')+(kept?' '+plural(kept,'day')+' you already had '+(kept===1?'was':'were')+' left as '+(kept===1?'it was.':'they were.'):''));
}

function clearAllData() {
  if(!confirm('This will permanently delete all your Inner Flame data — logs, settings, and custom tags. This cannot be undone.\n\nAre you sure?')) return;
  localStorage.removeItem('ember-build2-logs');
  localStorage.removeItem('ember-build2-settings');
  logs={};
  toast('All data cleared');
  // Reload the page for a completely fresh start
  setTimeout(function(){window.location.reload();},1000);
}

// ═══════════════════════════════════════════════════════════════
// GREETING STATS
// ═══════════════════════════════════════════════════════════════


// ═══════════════════════════════════════════════════════════════
// THEME TOGGLE
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════
;

function scheduleNotif(){
  // Daily reminder simulation — triggers once per day if tab is open at 8pm
  var now=new Date(),target=new Date();
  target.setHours(20,0,0,0);
  if(now>target)target.setDate(target.getDate()+1);
  var ms=target-now;
  setTimeout(function(){
    var s=getSettings();
    if(s.notifEnabled&&Notification.permission==='granted'){
      var logged=logs[tod()];
      if(!logged)new Notification('Inner Flame \uD83D\uDD25',{body:'Don\u2019t forget to log today. A few taps keeps your data accurate!'});
    }
    scheduleNotif();
  },ms);
}

// ═══════════════════════════════════════════════════════════════
// TAB NAVIGATION
// ═══════════════════════════════════════════════════════════════
// Three places. Everything else opens from Cycle or Record and has a way back at the top.
var TABS=['today','cycle','record','noticed','phases','past','journal','meds','bloods','checkins','gp','you','look','extras','data','learn'];
var PARENT={noticed:'cycle',phases:'cycle',past:'cycle',journal:'record',meds:'record',bloods:'record',checkins:'record',gp:'record',you:'record',look:'record',extras:'record',data:'record',learn:'record'};

function showTab(name) {
  var top=PARENT[name]||name;
  TABS.forEach(function(n){
    document.getElementById('panel-'+n).classList.toggle('active',n===name);
    var b=document.getElementById('nav-'+n);
    if(b){b.classList.toggle('active',n===top);if(n===top)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');}
  });
  window.scrollTo(0,0);
  ({
    today:function(){restOpen=flowOpen=false;updateTodayTab();},
    cycle:function(){calToday();renderPredict();},
    record:updateProfileHero,noticed:renderNoticed,phases:renderPhaseGuide,past:populateCalCycleFields,journal:renderHistory,
    meds:renderMedList,bloods:renderHealth,
    checkins:function(){renderHealth();renderPmddSet();renderPmddInsights();renderStageBox();},
    look:renderSettings,extras:renderSettings,data:function(){renderSettings();askLock({});},learn:renderLearn,
    you:function(){renderSettings();if(!getSettings().name)document.getElementById('profile-edit-form').style.display='block';}
  }[name]||function(){})();
  if(PARENT[name]){var h=document.querySelector('#panel-'+name+' h2');h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}
}


// ═══════════════════════════════════════════════════════════════
// LOG OVERLAY
// ═══════════════════════════════════════════════════════════════
function openLogOverlay(section,date) {
  date = date || tod();
  var overlay = document.getElementById('log-overlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  var now = new Date(date+'T12:00:00');
  var dn=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  var mn=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  document.getElementById('log-date-display').textContent =
    dn[now.getDay()]+' '+now.getDate()+' '+mn[now.getMonth()]+' '+now.getFullYear();
  renderCustomTagGrid();
  // Start from today's saved entry, so saving doesn't wipe quick taps
  resetLogForm();
  fillLogForm(date);
  document.getElementById('log-date').value = date;
  renderLogMeds();
  var had=logs[date]||{};document.getElementById('log-more').open=!!((had.triggers||[]).length||(had.customTags||[]).length||had.water||had.activity);
  document.getElementById('symptom-grid').classList.remove('all');
  syncPressed();overlay.scrollTop=0;
  // Scroll to section if specified
  if(section) {
    setTimeout(function() {
      var map = {
        flow:'flow-row', symptoms:'symptom-grid',
        energy:'energy-slider', notes:'log-notes'
      };
      var el = document.getElementById(map[section]||section);
      if(el) el.scrollIntoView({behavior:'smooth', block:'center'});
    }, 100);
  }
}

function syncPressed(){document.querySelectorAll('#log-overlay .chip,#log-overlay .mood-btn,#log-overlay .flow-chip').forEach(function(b){b.setAttribute('aria-pressed',/active|selected-/.test(b.className));});}
function closeLogOverlay() {
  document.getElementById('log-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function saveLog() {
  var date = document.getElementById('log-date').value;
  if(!date){ toast('Please select a date'); return; }
  commitLog(date);
  closeLogOverlay();
  updateTodayTab();
  updateGreetingStats();
  renderHistory();
  renderCal();renderPredict();
}

// ═══════════════════════════════════════════════════════════════
// TODAY TAB
// ═══════════════════════════════════════════════════════════════

function updateTodayTab() {
  var now = new Date();
  var today = tod();
  var log = logs[today] || {};

  // Greeting
  var hour = now.getHours();
  var s = getSettings();
  var name = firstName(s);
  var greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  if(name) greet += ', ' + name;
  var gEl = document.getElementById('greeting-msg');
  if(gEl) gEl.textContent = greet;

  renderQuick(log);
  var rp=document.getElementById('reply'),said=dayReply(log);
  if(rp.dataset.said!==said){rp.dataset.said=said;rp.innerHTML=said;}
  renderCatchUp();
  renderPmddCard();
  renderExampleBar();

  // Cycle ring
  updateCycleRing();


  // Restore today's mood quick-select
  document.querySelectorAll('.mood-quick-btn').forEach(function(b) {
    var on=hasFlame(log,b.dataset.mood);
    b.classList.toggle('active', on);b.setAttribute('aria-pressed',on);
  });
  document.getElementById('mood-quick-row').classList.toggle('picked',!!document.querySelector('.mood-quick-btn.active'));
}


function estimateText(r){
  if(r.status==='none')return 'Log a period to start your cycle record.';
  if(r.status==='few')return 'An estimate appears once you have logged three periods.';
  if(r.status==='varied')return 'Your recent cycles ran from '+r.lo+' to '+r.hi+' days, so a date would only be a guess. We won\u2019t make one up.';
  if(r.status==='past')return 'This cycle is longer than expected. Late and missed periods are common in perimenopause. If you could be pregnant, take a test.';
  return 'Next period may start between <strong>'+fmtShort(r.from)+' and '+fmtShort(r.to)+'</strong>.';
}
// Cycle wave. Phases are worked out backwards from the middle of the next-period estimate,
// because ovulation is usually 10 to 16 days before a period. The curve is an illustration
// of a typical cycle, not the person's hormone levels.
var PHASES=[
  {k:'period',n:'Period',t:'Period',d:'Hormone levels are low and the womb lining is coming away. Cramps and tiredness are common.',s:'Hormones are at their lowest. Cramps and tiredness are common.'},
  {k:'foll',n:'Follicular',t:'Follicular phase',d:'Oestrogen rises as your body gets an egg ready. Some people feel brighter around now.',s:'Oestrogen is rising. Some people feel brighter now.'},
  {k:'ov',n:'Ovulation',t:'Around ovulation',d:'An egg is usually released 10 to 16 days before your next period. In perimenopause, some cycles skip this.',s:'An egg is usually released around now, though some cycles skip it.'},
  {k:'lut',n:'Luteal',t:'Luteal phase',d:'Progesterone rises, then both hormones drop before your period. PMS and PMDD symptoms tend to show up here.',s:'Progesterone rises, then drops. Sleep and mood can go with it.'}
];
function cyclePhases(r){
  var day=r.status==='none'?0:dayGap(r.last,tod())+1,len=r.status==='ok'?Math.round((r.lo+r.hi)/2):28,run=0;
  if(day)for(var n=1;n<=day;n++){if(isBleed(logs[addDays(r.last,n-1)]))run=n;else if(n-run>1)break;}
  var today=logs[tod()],known=today&&today.flow&&!isBleed(today);
  var pl=!day?5:(day<=5&&day<=run+1&&!known?5:run); // still early in a period: assume five days
  var ov=Math.max(pl+1,len-15),ends=[pl,ov-1,ov+2,Math.max(len,ov+3,r.status==='ok'?day:0)],cur=-1;
  if(day&&day<=pl)cur=0;
  else if(r.status==='ok')cur=day<ov?1:day<=ov+2?2:3;
  return {day:day,ends:ends,cur:cur};
}
function waveSvg(p,sel){
  var W=345,H=92,base=86,total=p.ends[3],x=function(d){return d/total*W;};
  // height at the start, end of period, start and end of ovulation, mid luteal, end
  var pts=[[0,.2],[p.ends[0]*.6,.14],[p.ends[1]+.5,.95],[p.ends[2]+.8,.6],[(p.ends[2]+total)/2+.5,.76],[total,.14]];
  var y=function(d){
    for(var i=1;i<pts.length;i++)if(d<=pts[i][0]||i===pts.length-1){
      var a=pts[i-1],b=pts[i],t=Math.min(1,Math.max(0,(d-a[0])/((b[0]-a[0])||1)));
      return base-(a[1]+(b[1]-a[1])*(1-Math.cos(Math.PI*t))/2)*70;
    }
  };
  var line='',k;for(k=0;k<=120;k++){var d=total*k/120;line+=(k?'L':'M')+x(d).toFixed(1)+' '+y(d).toFixed(1);}
  var area=line+'L'+W+' '+H+'L0 '+H+'Z',from=0,stops='';
  p.ends.forEach(function(e,i){stops+='<stop offset="'+((from+e)/2/total).toFixed(3)+'" class="wv-'+PHASES[i].k+'"/>';from=e;});
  var s0=sel<0?0:x(sel?p.ends[sel-1]:0),s1=sel<0?W:x(p.ends[sel]);
  var out='<defs><linearGradient id="wvC" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="'+W+'" y2="0">'+stops+'</linearGradient>'
    +'<linearGradient id="wvF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient>'
    +'<radialGradient id="wvP" cx=".35" cy=".3" r=".8"><stop offset="0" class="wv-p1"/><stop offset="1" class="wv-p2"/></radialGradient>'
    +'<mask id="wvM"><rect width="'+W+'" height="'+H+'" fill="url(#wvF)"/></mask>'
    +'<clipPath id="wvS"><rect x="'+s0.toFixed(1)+'" y="0" width="'+(s1-s0).toFixed(1)+'" height="'+H+'"/></clipPath></defs>'
    +'<g mask="url(#wvM)"><path class="wv-back" d="'+area+'" transform="translate(-22 -9) scale(1.13 1.1)"/><path d="'+area+'" fill="url(#wvC)" opacity=".42"/><path d="'+area+'" fill="url(#wvC)" opacity=".8" clip-path="url(#wvS)"/></g>'
    // a soft shadow under the line, then the line, then a thin shine along its top
    +'<g class="wv-shade" transform="translate(0 3)"><path d="'+line+'" stroke-width="8"/><path d="'+line+'" stroke-width="5"/><path d="'+line+'" stroke-width="2.5"/></g>'
    +'<path d="'+line+'" fill="none" stroke="url(#wvC)" stroke-width="3.4" stroke-linecap="round"/><path class="wv-shine" d="'+line+'" transform="translate(0 -.8)"/>';
  if(p.cur>=0){
    var cx=Math.min(W-6,Math.max(6,x(p.day-.5))).toFixed(1),cy=y(p.day-.5).toFixed(1);
    out+='<line class="wv-now" x1="'+cx+'" y1="'+cy+'" x2="'+cx+'" y2="'+H+'"/><circle class="wv-halo" cx="'+cx+'" cy="'+cy+'" r="11"/><circle class="wv-drop" cx="'+cx+'" cy="'+(Number(cy)+1.6)+'" r="6.6"/><circle class="wv-dot" cx="'+cx+'" cy="'+cy+'" r="6"/>';
  }
  return '<svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'+out+'</svg>';
}
function updateCycleRing() {
  var r=nextRange(),p=cyclePhases(r),el=function(id){return document.getElementById(id);};
  el('wave-title').textContent=p.cur>=0?PHASES[p.cur].t:p.day?'Day '+p.day:'Your cycle';
  el('wave-day').textContent=p.cur>=0?'Day '+p.day:'';
  el('cycle-wave').innerHTML=waveSvg(p,p.cur);
  el('wave-text').textContent=p.cur>=0?PHASES[p.cur].s:estimateText(r);
}

// The symptoms this person logs most (last 90 days, today excluded so buttons don't move
// while tapping), topped up with common ones, plus anything else logged today.
var COMMON_SX=['Hot flashes','Night sweats','Brain fog','Insomnia','Joint pain'];
function quickSymptoms(log){
  var c={},from=addDays(tod(),-90);
  Object.keys(logs).forEach(function(d){if(d>=from&&d<tod())(logs[d].symptoms||[]).forEach(function(x){c[x]=(c[x]||0)+1;});});
  var list=Object.keys(c).filter(function(x){return c[x]>1;}).sort(function(a,b){return c[b]-c[a]||a.localeCompare(b);}).slice(0,5);
  COMMON_SX.forEach(function(x){if(list.length<5&&list.indexOf(x)<0)list.push(x);});
  (log.symptoms||[]).forEach(function(x){if(list.indexOf(x)<0)list.push(x);});
  return list;
}
var restOpen=false,flowOpen=false; // opened by hand, before anything is logged
function showRest(){restOpen=true;updateTodayTab();}
function showFlow(){flowOpen=!flowOpen;updateTodayTab();}
function renderQuick(log) {
  var FN={none:'No bleeding',spot:'Spotting',light:'Light bleeding',medium:'Medium bleeding',heavy:'Heavy bleeding'},el=function(id){return document.getElementById(id);};
  var open=restOpen||(log.moods||[]).length>0||(log.symptoms||[]).length>0||!!log.flow;
  el('day-rest').hidden=!open;
  el('quick-sx').innerHTML=quickSymptoms(log).map(function(x){var on=(log.symptoms||[]).indexOf(x)>-1;return '<button class="sx'+(on?' active':'')+'" aria-pressed="'+on+'" data-sx="'+esc(x)+'" onclick="quickSet(\'sx\',this.dataset.sx)">'+esc(lab(x))+'</button>';}).join('')
    +'<button class="sx'+(log.flow&&log.flow!=='none'?' active':'')+'" id="sx-flow" aria-expanded="'+flowOpen+'" onclick="showFlow()">'+(!log._approx&&FN[log.flow]||'Bleeding')+'</button><button class="sx" onclick="openLogOverlay(\'symptoms\')">More</button>';
  el('q-flow').hidden=!flowOpen;
  document.querySelectorAll('[data-flow].q-btn').forEach(function(b){var on=log.flow===b.dataset.flow&&!log._approx;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
  var more=el('day-else');more.textContent=open?'Sleep, energy and notes':'Something else';more.onclick=open?function(){openLogOverlay('energy');}:showRest;
}
function quickSet(kind,value) {
  var d=tod(), e=logs[d]||(logs[d]={date:d,symptoms:[],triggers:[],moods:[],customTags:[]});
  if(kind==='flow'){e.flow=e.flow===value&&!e._approx?null:value;delete e._approx;}
  else {
    var list=e.symptoms||(e.symptoms=[]), i=list.indexOf(value);
    if(i>-1) list.splice(i,1); else list.push(value);
  }
  lsSet('ember-build2-logs',logs);
  updateTodayTab(); updateGreetingStats(); renderHistory();
  toast('Saved');
}
// One flame at a time. Moods added in the full day log (Tearful, Irritable and so on) are left alone.
function quickMood(btn) {
  var mood=btn.dataset.mood,e=entryFor(tod()),had=hasFlame(e,mood),quick=FLAMES.concat(Object.keys(OLD_FLAME));
  e.moods=(e.moods||[]).filter(function(m){return quick.indexOf(m)<0;});
  if(had)restOpen=true;else e.moods.push(mood);
  lsSet('ember-build2-logs',logs);
  updateTodayTab();toast(had?'Removed':'Saved');
}

// ═══════════════════════════════════════════════════════════════
// GREETING STATS
// ═══════════════════════════════════════════════════════════════
function updateGreetingStats() {
  updateTodayTab();
}

// ═══════════════════════════════════════════════════════════════
// SCORE DONUT
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
// INSIGHTS — wrapper functions for new sub-panel IDs
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
// CYCLE SETTINGS FROM CYCLE TAB
// ═══════════════════════════════════════════════════════════════
function saveCycleSettingsFromCal() {
  var pl=parseInt(document.getElementById('cal-period-len').value)||null;
  var cl=parseInt(document.getElementById('cal-cycle-len').value)||null;
  if(pl&&(pl<1||pl>14)){toast('Period length must be 1\u201314 days');return;}
  if(cl&&(cl<15||cl>90)){toast('Cycle length must be 15\u201390 days');return;}
  var s=getSettings();s.periodLenDays=pl;s.cycleLenDays=cl;saveSettings(s);
  var conf=document.getElementById('cal-cycle-confirm');
  if(conf){conf.style.display='block';setTimeout(function(){conf.style.display='none';},2500);}
  renderCal();renderPredict();updateCycleRing();
}

function populateCalCycleFields() {
  var s=getSettings();
  var pl=document.getElementById('cal-period-len');
  var cl=document.getElementById('cal-cycle-len');
  if(pl&&s.periodLenDays) pl.value=s.periodLenDays;
  if(cl&&s.cycleLenDays)  cl.value=s.cycleLenDays;
}

// ═══════════════════════════════════════════════════════════════
// LOG PERIOD RANGE
// ═══════════════════════════════════════════════════════════════
function logPeriodRange() {
  var startVal=document.getElementById('period-start-date').value;
  var endVal=document.getElementById('period-end-date').value;
  var flow=document.getElementById('period-flow-select').value||'medium';
  var statusEl=document.getElementById('period-log-status');
  if(!startVal){statusEl.textContent='Please enter a start date.';return;}
  if(!endVal){statusEl.textContent='Please enter an end date.';return;}
  if(endVal>tod()){statusEl.textContent='That\u2019s in the future. Please check the dates.';return;}
  if(endVal<startVal){statusEl.textContent='End date must be on or after the start date.';return;}
  var days=Math.round((new Date(endVal+'T12:00:00')-new Date(startVal+'T12:00:00'))/86400000)+1;
  if(days>21){statusEl.textContent='Period range seems too long (max 21 days). Please check your dates.';return;}
  var current=new Date(startVal+'T12:00:00');
  var end=new Date(endVal+'T12:00:00');
  var count=0;
  while(current<=end){
    var ds=d2s(current);
    if(!logs[ds])logs[ds]={date:ds,symptoms:[],triggers:[],moods:[],customTags:[]};
    logs[ds].flow=flow;delete logs[ds]._approx;count++;
    current.setDate(current.getDate()+1);
  }
  lsSet('ember-build2-logs',logs);
  document.getElementById('period-start-date').value='';
  document.getElementById('period-end-date').value='';
  statusEl.innerHTML='<span style="color:var(--ember)">&#10003; Logged '+count+' day'+(count!==1?'s':'')+' from '+fmtDate(startVal)+' to '+fmtDate(endVal)+'</span>';
  setTimeout(function(){statusEl.textContent='';},4000);
  renderCal();renderHistory();renderPredict();updateCycleRing();updateTodayTab();
}

// ═══════════════════════════════════════════════════════════════
// PROFILE (YOU TAB)
// ═══════════════════════════════════════════════════════════════
function toggleSection(id) {
  var el=document.getElementById(id);
  if(!el) return;
  el.style.display=el.style.display==='none'?'block':'none';
}

function firstName(s){return (s.name||'').trim().split(/\s+/)[0];}
function ageFrom(dob){
  var b=dob.split('-').map(Number),n=new Date(),a=n.getFullYear()-b[0];
  return n.getMonth()+1<b[1]||(n.getMonth()+1===b[1]&&n.getDate()<b[2])?a-1:a;
}
function updateProfileHero() {
  var s=getSettings(),bmi=calcBMI(s);
  document.getElementById('profile-name-display').textContent=s.name||'Your profile';
  document.getElementById('me-name').textContent=s.name||'Add your name';
  ['profile-avatar','me-av'].forEach(function(id){
  var av=document.getElementById(id);
  if(s.name)av.textContent=Array.from(s.name)[0].toUpperCase();
  else av.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>';
  });
  document.getElementById('profile-sub-display').textContent=[s.dob?'Age '+ageFrom(s.dob):'',bmi?'BMI '+bmi:''].filter(Boolean).join(' \u00b7 ')||(s.name?'Tap Edit to add more':'Add your name and Today will greet you');
}
function openProfileForm(){showTab('you');document.getElementById('profile-edit-form').style.display='block';window.scrollTo(0,0);document.getElementById('s-name').focus();}

function calcBMI(s) {
  if(!s.heightCm||!s.weightKg) return null;
  var bmi=s.weightKg/((s.heightCm/100)*(s.heightCm/100));
  return bmi.toFixed(1);
}

// ═══════════════════════════════════════════════════════════════
// THEME
// ═══════════════════════════════════════════════════════════════

function renderBMI() {
  var s=getSettings();
  var el=document.getElementById('bmi-display');
  if(!el) return;
  if(!s.heightCm||!s.weightKg){el.style.display='none';return;}
  var bmi=(s.weightKg/((s.heightCm/100)*(s.heightCm/100))).toFixed(1);
  var cat=bmi<18.5?'Underweight':bmi<25?'Healthy weight':bmi<30?'Overweight':'Obese';
  el.style.display='block';
  el.innerHTML='<span class="bmi-val">'+bmi+'</span>BMI &mdash; '+cat;
}
// The rest of each palette is at the end of ember.css
var PALETTES=[
  {id:'plum',name:'Plum',mode:'dark',bg:'#271C2A',ember:'#E9A27A'},
  {id:'midnight',name:'Midnight',mode:'dark',bg:'#171D2B',ember:'#E8B96F'},
  {id:'forest',name:'Forest',mode:'dark',bg:'#17231F',ember:'#DE9F76'},
  {id:'peat',name:'Peat',mode:'dark',bg:'#221B18',ember:'#EC9F5C'},
  {id:'deepsea',name:'Deep Sea',mode:'dark',bg:'#12252B',ember:'#F0AE8A'},
  {id:'linen',name:'Linen',mode:'light',bg:'#F6F1EB',ember:'#9C3C14'},
  {id:'heather',name:'Heather',mode:'light',bg:'#F1EDF2',ember:'#8F4030'},
  {id:'mist',name:'Mist',mode:'light',bg:'#ECF0F5',ember:'#7D540F'},
  {id:'sage',name:'Sage',mode:'light',bg:'#EEF2EB',ember:'#90481F'},
  {id:'seaglass',name:'Sea Glass',mode:'light',bg:'#E9F2F2',ember:'#9E4229'}
],PAL_FLAME='M12.3 2c.8 4.300 6.200 6.400 6.200 12.300a6.500 6.700 0 0 1-13 0c0-2.700 1.300-4.500 2.600-5.700.2 1.500.9 2.500 1.800 2.900C9.700 8.300 10.600 4.700 12.300 2z';
// Dark and Light each remember their own colours
function palette(mode){
  var id=getSettings()[mode==='light'?'palLight':'palDark']||(mode==='light'?'linen':'plum');
  return PALETTES.filter(function(p){return p.id===id&&p.mode===mode;})[0]||PALETTES.filter(function(p){return p.id===(mode==='light'?'linen':'plum');})[0];
}
function applyTheme(){
  var light=getSettings().theme==='light',mode=light?'light':'dark',now=palette(mode);
  document.body.classList.toggle('light',light);document.body.dataset.pal=now.id;
  document.querySelector('meta[name=theme-color]').content=now.bg;
  [['dark',!light],['light',light]].forEach(function(t){var b=document.getElementById('theme-'+t[0]);b.classList.toggle('active',t[1]);b.setAttribute('aria-pressed',t[1]);});
  var el=document.getElementById('pals');
  if(el.dataset.mode!==mode){
    el.dataset.mode=mode;
    el.innerHTML=PALETTES.filter(function(p){return p.mode===mode;}).map(function(p){
      return '<button type="button" class="pal" id="pal-'+p.id+'" onclick="setPalette(\''+p.id+'\')"><i style="background:'+p.bg+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="'+p.ember+'" d="'+PAL_FLAME+'"/></svg></i>'+p.name+'</button>';
    }).join('');
  }
  Array.from(el.children).forEach(function(b){b.setAttribute('aria-pressed',b.id==='pal-'+now.id);});
  // On the iPhone, the strip behind the clock matches too
  var phone=window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.look;
  if(phone)phone.postMessage({bg:now.bg,light:light}).catch(function(){});
}
function setTheme(t){var s=getSettings();s.theme=t;saveSettings(s);applyTheme();}
function setPalette(id){
  var p=PALETTES.filter(function(x){return x.id===id;})[0];if(!p)return;
  var s=getSettings();s[p.mode==='light'?'palLight':'palDark']=id;saveSettings(s);applyTheme();
}

// ═══════════════════════════════════════════════════════════════
// renderSettings override — populate You tab
// ═══════════════════════════════════════════════════════════════
function renderSettings(){
  switchBloodTab('manual');
  renderSettingsTagGrid();
  renderBloodHistory();
  updateProfileHero();renderLastBackup();
  // Populate profile fields
  var s=getSettings();
  var sn=document.getElementById('s-name');if(sn)sn.value=s.name||'';
  var sd=document.getElementById('s-dob');if(sd)sd.value=s.dob||'';
  var hu=s.heightUnit||'cm',wu=s.weightUnit||'kg';
  showHeight(hu,s.heightCm);showWeight(wu,s.weightKg);
  renderBMI();
  // Cycle settings (s-period-len, s-cycle-len don't exist in new UI — skip)
  // Notif toggle
  var nt=document.getElementById('notif-toggle');
  if(nt)nt.checked=!!(s.notifEnabled);
  // Peri score form
  renderPeriForm();
  renderScoreHist();
  updateScoreDonut();
  // Meds
  renderMedList();
  renderLogMeds();
}

// renderPeriForm handled by original JS

// ═══════════════════════════════════════════════════════════════
// INSIGHTS — renderInsights wrapper
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
// PREDICTIONS — use panel-cycle containers
// ═══════════════════════════════════════════════════════════════

// saveCycleSettings (called from You tab — uses cal fields now)
function saveCycleSettings(){ saveCycleSettingsFromCal(); }

// ═══════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════
window.onload=function(){
  var now=new Date();
  applyTheme();
  document.getElementById('log-date').value=tod();
  var bdEl=document.getElementById('blood-date');if(bdEl)bdEl.value=tod();
  // Period date defaults
  var psd=document.getElementById('period-start-date');
  var ped=document.getElementById('period-end-date');
  if(psd&&!psd.value)psd.value=tod();
  if(ped&&!ped.value)ped.value=tod();
  calYear=now.getFullYear();calMonth=now.getMonth();
  // Build chip grids
  [['symptom-grid',SYMPTOMS,'chip',function(){return selSymptoms;}],['trigger-grid',TRIGGERS,'chip',function(){return selTriggers;}],['mood-grid',FLAMES.concat(['Tearful','Irritable','Anxious','Exhausted','Empowered','Brain fog']),'mood-btn',function(){return selMoods;}]].forEach(function(g){
    g[1].forEach(function(t){
      var c=document.createElement('button');c.type='button';c.className=g[2];c.textContent=lab(t);c.dataset.mood=t;
      c.onclick=function(){
        var s=g[3](),lit=hasFlame({moods:Object.keys(s)},t);
        // one flame at a time, the same as on Today
        if(g[2]==='mood-btn'&&FLAMES.indexOf(t)>-1)FLAMES.concat(Object.keys(OLD_FLAME)).forEach(function(f){delete s[f];});
        if(lit)delete s[t];else s[t]=true;
        Array.from(c.parentNode.children).forEach(function(b){if(b.dataset.mood)b.classList.toggle('active',hasFlame({moods:Object.keys(s)},b.dataset.mood));});
      };
      document.getElementById(g[0]).appendChild(c);
    });
  });
  // Show the common symptoms first. The rest open with one tap, and anything already chosen always shows.
  var sg=document.getElementById('symptom-grid');
  Array.from(sg.children).forEach(function(c,i){if(i>7)c.classList.add('later');});
  var mb=document.createElement('button');mb.type='button';mb.className='text-btn all-sx';mb.textContent='All symptoms';
  mb.onclick=function(){sg.classList.add('all');};sg.appendChild(mb);
  document.getElementById('log-overlay').addEventListener('click',syncPressed);
  buildWaterRow(0);
  renderCustomTagGrid();
  renderCal();
  renderHistory();
  // Today tab init
  updateTodayTab();
  var me=getSettings();
  if(!Object.keys(logs).length&&!me.started&&!me.name)welcome(1);
  // Check notification state
  var s=getSettings();
  if(s.notifEnabled&&'Notification' in window&&Notification.permission==='granted'){scheduleNotif();}
};

// ═══════════════════════════════════════════════════════════════
// PERI SCORE FORM RENDERER
// Dynamically builds the questionnaire from PERI_SX constant
// ═══════════════════════════════════════════════════════════════


// ═══════════════════════════════════════════════════════════════
// BLOOD TEST IMPORT — file, paste, and tab switching
// ═══════════════════════════════════════════════════════════════

var BLOOD_MARKERS = [
  {k:'fsh',    label:'FSH',           unit:'IU/L',    patterns:['fsh','follicle stimulating']},
  {k:'lh',     label:'LH',            unit:'IU/L',    patterns:['\\blh\\b','luteinising','luteinizing']},
  {k:'e2',     label:'Oestradiol',    unit:'pmol/L',  patterns:['oestradiol','estradiol','e2']},
  {k:'prog',   label:'Progesterone',  unit:'nmol/L',  patterns:['progesterone']},
  {k:'testo',  label:'Testosterone',  unit:'nmol/L',  patterns:['testosterone']},
  {k:'tsh',    label:'TSH',           unit:'mIU/L',   patterns:['\\btsh\\b','thyroid stimulating']},
  {k:'vitd',   label:'Vit D',         unit:'nmol/L',  patterns:['vitamin d','vit d','25-oh','25oh','vitd']},
  {k:'ferritin',label:'Ferritin',     unit:'ug/L',    patterns:['ferritin']}
];


function extractBloodValues(text) {
  var result = {};
  var lower = text.toLowerCase();
  BLOOD_MARKERS.forEach(function(m) {
    m.patterns.forEach(function(pat) {
      if(result[m.k]) return; // already found
      var re = new RegExp(pat + '[^\\d]{0,30}([\\d]+\\.?[\\d]*)', 'i');
      var match = lower.match(re);
      if(match) result[m.k] = parseFloat(match[1]);
    });
  });
  return result;
}

function renderBloodPreviewFields(containerId, values) {
  var el = document.getElementById(containerId);
  if(!el) return;
  var html = '<div class="form-row"><div><label>Date of test</label><input type="date" id="blood-imp-date" value="'+tod()+'"></div>'
    + '<div><label>Lab / source</label><input type="text" id="blood-imp-lab" placeholder="e.g. NHS, Medichecks"></div></div>'
    + '<div class="blood-marker-grid">';
  BLOOD_MARKERS.forEach(function(m) {
    var val = values[m.k] !== undefined ? values[m.k] : '';
    html += '<div><label>'+m.label+' ('+m.unit+')</label>'
      + '<input type="number" id="blood-imp-'+m.k+'" value="'+val+'" placeholder="—" step="0.1"></div>';
  });
  html += '</div><div><label>Notes</label><input type="text" id="blood-imp-notes" placeholder="e.g. fasting sample, cycle day 3"></div>';
  el.innerHTML = html;
}

function importBloodFile(event) {
  var file = event.target.files[0];
  var statusEl = document.getElementById('blood-import-status');
  if(!file) return;
  statusEl.textContent = 'Reading file...';
  var reader = new FileReader();
  reader.onload = function(e) {
    var text = e.target.result;
    var values = extractBloodValues(text);
    var found = Object.keys(values).length;
    if(!found) {
      statusEl.textContent = 'No recognisable values found. Try the Paste Text option and copy your results in manually.';
      return;
    }
    statusEl.innerHTML = '<span style="color:var(--sage)">&#10003; Found '+found+' value'+(found!==1?'s':'')+'. Check them below</span>';
    renderBloodPreviewFields('blood-preview-fields', values);
    document.getElementById('blood-import-preview').style.display = 'block';
    event.target.value = '';
  };
  reader.readAsText(file);
}

function parseBloodPaste() {
  var text = document.getElementById('blood-paste-text').value;
  var statusEl = document.getElementById('blood-paste-status');
  if(!text.trim()) { statusEl.textContent = 'Please paste your results text first.'; return; }
  var values = extractBloodValues(text);
  var found = Object.keys(values).length;
  if(!found) {
    statusEl.textContent = 'No values detected. Make sure your text includes marker names and numbers, e.g. "FSH 14.2".';
    return;
  }
  statusEl.innerHTML = '<span style="color:var(--sage)">&#10003; Found '+found+' value'+(found!==1?'s':'')+'. Check them below</span>';
  renderBloodPreviewFields('blood-paste-fields', values);
  document.getElementById('blood-paste-preview').style.display = 'block';
}

function collectImportedResult(prefix) {
  var date  = document.getElementById(prefix+'date') ? document.getElementById(prefix+'date').value : tod();
  var lab   = document.getElementById(prefix+'lab')  ? document.getElementById(prefix+'lab').value.trim() : '';
  var notes = document.getElementById(prefix+'notes')? document.getElementById(prefix+'notes').value.trim() : '';
  if(!date) { toast('Please select a test date'); return null; }
  var result = {date:date, lab:lab, notes:notes};
  var hasValues = false;
  BLOOD_MARKERS.forEach(function(m) {
    var el = document.getElementById(prefix+m.k);
    var val = el && el.value !== '' ? Number(el.value) : null;
    result[m.k] = val;
    if(val !== null) hasValues = true;
  });
  if(!hasValues) { toast('Please enter at least one value'); return null; }
  return result;
}

function saveBloodFromImport() {
  var result = collectImportedResult('blood-imp-');
  if(!result) return;
  persistBloodResult(result);
  document.getElementById('blood-import-preview').style.display = 'none';
  document.getElementById('blood-import-status').innerHTML = '<span style="color:var(--sage)">&#10003; Saved for '+fmtDate(result.date)+'</span>';
  setTimeout(function(){ document.getElementById('blood-import-status').textContent=''; }, 3000);
}

function saveBloodFromPaste() {
  var result = collectImportedResult('blood-imp-');
  if(!result) return;
  persistBloodResult(result);
  document.getElementById('blood-paste-preview').style.display = 'none';
  document.getElementById('blood-paste-text').value = '';
  document.getElementById('blood-paste-status').innerHTML = '<span style="color:var(--sage)">&#10003; Saved for '+fmtDate(result.date)+'</span>';
  setTimeout(function(){ document.getElementById('blood-paste-status').textContent=''; }, 3000);
}

function persistBloodResult(result) {
  var s = getSettings();
  s.bloodResults = s.bloodResults || [];
  s.bloodResults.push(result);
  s.bloodResults.sort(function(a,b){ return a.date.localeCompare(b.date); });
  saveSettings(s);
  renderBloodHistory();
  toast('Blood results saved ✓');
}


// ═══════════════════════════════════════════════════════════════
// HEALTH TAB
// ═══════════════════════════════════════════════════════════════
function renderHealth() {
  renderMedList();
  renderLogMeds();
  renderBloodHistory();
  renderPeriForm();
  renderScoreHist();
  updateScoreDonut();
  renderSettingsTagGrid(); // custom tags not in health but keep in sync
  // Sleep mode and notif toggle not on health tab — skip
  // Populate profile fields not needed here
  var s = getSettings();
  var nt = document.getElementById('notif-toggle');
  if(nt) nt.checked = !!(s.notifEnabled);
  // Blood date default
  var bdEl = document.getElementById('blood-date');
  if(bdEl && !bdEl.value) bdEl.value = tod();
  // Init blood tab
  switchBloodTab('manual');
}
// ── Face ID lock: iPhone app only. The phone keeps the setting, so opening a backup can never change it. ──
function askLock(msg){
  var phone=window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.lock;
  if(!phone)return;
  phone.postMessage(msg).then(function(r){
    var t=document.getElementById('lock-toggle'),by=r.kind==='your passcode'?'your passcode':r.kind+' or your passcode';
    document.getElementById('lock-row').hidden=false;
    t.checked=r.on;t.disabled=!r.can&&!r.on;
    document.getElementById('lock-n').textContent='Lock with '+r.kind;
    document.getElementById('lock-d').textContent=t.disabled?'Set a passcode on your iPhone first':'Asks for '+by+' each time you come back';
    if(typeof msg.on==='boolean')toast(r.on!==msg.on?'Nothing was changed':r.on?'Lock is on':'Lock is off');
  }).catch(function(){});
}
function setLock(on){askLock({on:on});}
applyTheme(); // before the first paint, so the chosen colours show straight away
