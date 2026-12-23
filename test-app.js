// DOM-stub integration tests: exercise app state and event handlers without a browser.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const elements=new Map(),handlers={},store=new Map();
function element(id){if(!elements.has(id))elements.set(id,{id,value:'',innerHTML:'',textContent:'',classList:{add(){},remove(){},toggle(){}},style:{setProperty(){}},focus(){}});return elements.get(id)}
const doc={querySelector:s=>element(s),addEventListener:(type,f)=>handlers[type]=f,body:element('body'),visibilityState:'visible'};
const context={console,document:doc,window:null,localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},navigator:{},setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,confirm:()=>true,Date,URL,Math,JSON,AbortSignal};context.window=context;context.addEventListener=()=>{};context.scrollTo=()=>{};vm.createContext(context);
for(let file of ['recipes.js','engine.js','app.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context);
const run=s=>vm.runInContext(s,context);
function click(action,attrs={}){return handlers.click({target:{closest:s=>s==='[data-action]'?{dataset:{action,...attrs}}:null},preventDefault(){}})}
function val(id,v){element('#'+id).value=v}
function submit(id){handlers.submit({preventDefault(){},target:{id}})}
(async()=>{
assert.match(element('#view').innerHTML,/The kitchen that listens/);
await click('guest');assert.match(element('#view').innerHTML,/What are we cooking/);
val('home-search','banana');submit('search-form');assert.match(element('#view').innerHTML,/Banana bread/);
run("state.selected='banana';state.servings=4;go('detail')");await click('serve-up');assert.equal(run('state.servings'),5);
await click('prepare');assert.match(element('#view').innerHTML,/Got everything/);await click('missing');assert.equal(run('data.shopping.length'),7);
await click('start');await click('next');assert.equal(run('data.session.step'),1);assert.match(element('#view').innerHTML,/Mash the ripe bananas/);
await click('voice');val('question','How many grams is 2 cups of flour?');submit('ask-form');assert.match(element('#view').innerHTML,/About 240 g/);
val('question','What happens after I mash the bananas?');submit('ask-form');assert.match(element('#view').innerHTML,/Next: Stir in melted butter/);
await click('voice-close');assert.equal(run('state.page'),'cook');await click('toggle-noisy');assert.equal(run('data.settings.noisy'),true);
run("go('import')");val('recipe-text','Audit pancakes\nServes 2\nIngredients:\n2 cups flour\n1 cup milk\nSteps:\n1. Mix flour and milk.\n2. Cook in a pan.');await click('parse');assert.match(element('#view').innerHTML,/Audit pancakes/);
val('draft-name','Audit pancakes');val('draft-servings','2');val('draft-time','15');val('draft-ingredients','2 cups flour\n1 cup milk');val('draft-steps','Mix flour and milk.\nCook in a pan.');await click('save-import');assert.equal(run('data.imported.length'),1);assert.match(element('#view').innerHTML,/Audit pancakes/);
run("go('saved')");assert.match(element('#view').innerHTML,/Audit pancakes/);
run("go('timer')");val('timer-name','Pasta');val('timer-zone','Left burner');val('timer-min','0');val('timer-sec','5');submit('timer-form');val('timer-name','Oven');val('timer-zone','Oven');val('timer-min','1');val('timer-sec','0');submit('timer-form');assert.equal(run('data.timers.length'),2);
run('data.timers[0].end=Date.now()-10;tick()');assert.equal(run('data.timers[0].done'),true);assert.match(element('#timer-list').innerHTML,/Acknowledge timer/);
await click('pause-timer',{id:run('data.timers[1].id')});assert.equal(run('data.timers[1].end'),0);
run("go('pantry')");val('pantry-item','flour, milk');submit('pantry-form');assert.equal(run('data.pantry.length'),2);
run("go('measure')");run("state.measureCups=2");assert.match(run('measureResult()'),/240 g/);
assert.equal(JSON.parse(store.get('chef-v2')).imported.length,1);assert.equal(JSON.parse(store.get('chef-v2')).session.step,1);
for(const page of ['home','discover','detail','prep','cook','welcome','permissions','personalize','profile','settings','import','review','importError','saved','activity','pantry','shopping','measure','rescue','timer','voice']){run('go('+JSON.stringify(page)+')');assert.ok(element('#view').innerHTML.length>50,page)}
console.log('PASS: app state integration, conversion, context Q&A, recipe import, persistence, timer completion/pause, pantry, shopping, and all 21 page render functions');
})().catch(e=>{console.error(e);process.exitCode=1});
