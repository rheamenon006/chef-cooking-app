/* Pure conversion, parsing and recipe utilities. No network or API keys. */
(function(root){
const DENSITY={
 'all-purpose flour':120,'bread flour':120,'whole wheat flour':113,'cake flour':114,'flour':120,
 'granulated sugar':200,'white sugar':200,'brown sugar':213,'powdered sugar':113,'sugar':200,
 'water':240,'honey':340,'milk':245,'butter':227,'olive oil':216,'vegetable oil':218,
 'rolled oats':90,'rice':185,'cocoa powder':85,'chocolate chips':170
};
const fraction={'½':.5,'¼':.25,'¾':.75,'⅓':1/3,'⅔':2/3,'⅛':.125,'⅜':.375,'⅝':.625,'⅞':.875};
function number(s){s=String(s).trim();if(!s)return NaN;let a=0;for(const [k,v] of Object.entries(fraction)){if(s.includes(k)){a+=v;s=s.replace(k,' ');}}let m=s.match(/(\d+)\s+(\d+)\s*\/\s*(\d+)/);if(m)return a+ +m[1]+m[2]/m[3];m=s.match(/^(\d+)\s*\/\s*(\d+)$/);if(m)return a+m[1]/m[2];return a+(s.trim()?Number(s):0)}
const quant='(?:\\d+\\s+\\d+\\s*\\/\\s*\\d+|\\d+\\s*\\/\\s*\\d+|\\d+(?:\\.\\d+)?[½¼¾⅓⅔⅛⅜⅝⅞]?|[½¼¾⅓⅔⅛⅜⅝⅞])';
const units='cups?|tablespoons?|tbsp|teaspoons?|tsp|grams?|g|kilograms?|kg|millilit(?:er|re)s?|ml|lit(?:er|re)s?|l|ounces?|oz|pounds?|lb|cloves?|pinch(?:es)?';
function parseIngredient(s){s=s.trim().replace(/^[-•]\s*/,'');let m=s.match(new RegExp('^('+quant+')\\s*(?:('+units+')\\b\\s*)?(.*)$','i'));if(!m)return {qty:null,unit:'',name:s};return {qty:number(m[1]),unit:(m[2]||'').toLowerCase(),name:m[3].trim()||s}}
function fmt(n){return String(Math.round(n*100)/100)}
function scaled(i,f=1){return i.qty==null?i.name:[fmt(i.qty*f),i.unit,i.name].filter(Boolean).join(' ')}
function density(q){q=q.toLowerCase().replace(/\s+/g,' ');let key=Object.keys(DENSITY).sort((a,b)=>b.length-a.length).find(k=>new RegExp('\\b'+k+'\\b').test(q));return key?{key,grams:DENSITY[key]}:null}
function normalizeWords(s){return s.toLowerCase().replace(/\bone and a half\b/g,'1.5').replace(/\bhalf(?: a)?\b/g,'0.5').replace(/\b(?:a )?quarter\b/g,'0.25').replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|a)\b/g,w=>({one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,a:1})[w])}
function conversion(q){let s=normalizeWords(q),d=density(s);if(!/\bcups?\b/.test(s))return null;if(!d)return {answer:'Which ingredient? Cup-to-gram weights depend on the ingredient.',clarify:true};let m=s.match(new RegExp('('+quant+')\\s*cups?\\b','i'));let n=m?number(m[1]):1;if(!Number.isFinite(n)||n<=0)return {answer:'Please give a positive cup quantity.',clarify:true};let grams=Math.round(n*d.grams*10)/10;return {grams,key:d.key,cups:n,answer:'About '+fmt(grams)+' g of '+d.key+' for '+fmt(n)+' '+(n===1?'cup':'cups')+'. One US cup is about '+d.grams+' g. '+(d.key.includes('flour')?'Spoon and level the flour; scooping changes its weight.':'Weights vary by packing and ingredient. Measure by weight for consistency.')}}
function parseText(text){let lines=text.split(/\r?\n/).map(l=>l.trim()).filter(Boolean),title='Imported recipe',ingredients=[],steps=[],servings=4,mode='';for(let l of lines){if(/^ingredients\s*:?$/i.test(l)){mode='ingredients';continue}if(/^(?:steps|method|instructions|directions|preparation)\s*:?$/i.test(l)){mode='steps';continue}let s=l.match(/^(?:serves|servings|yield)\s*:?\s*(\d+)/i);if(s){servings=+s[1];continue}if(!mode&&title==='Imported recipe'&&!/^[-•\d]/.test(l)){title=l;continue}if(mode==='steps'||/^\d+[.)]\s/.test(l)){mode='steps';steps.push(l.replace(/^\d+[.)]\s*/,''));}else if(mode==='ingredients'||new RegExp('^[-•]?\\s*'+quant).test(l)){ingredients.push(l.replace(/^[-•]\s*/,''));}else if(ingredients.length){steps.push(l);mode='steps';}else if(!mode){title=l;}}return {name:title,servings:Math.max(1,servings),ingredients,steps}}
function remaining(t,now=Date.now()){return Math.max(0,t.end?Math.ceil((t.end-now)/1000):t.remaining||0)}
function formatTime(n){n=Math.max(0,Math.ceil(n));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function matches(name,q){const words=name.toLowerCase().replace(/[^a-z ]/g,'').split(/\s+/).filter(w=>w.length>2&&!['ripe','melted','softened','small','grated','minced','taste','chopped','purpose','all'].includes(w));return words.some(w=>q.toLowerCase().includes(w.replace(/s$/,'')))}
const api={DENSITY,number,parseIngredient,scaled,fmt,density,normalizeWords,conversion,parseText,remaining,formatTime,matches};if(typeof module!=='undefined')module.exports=api;else root.ChefEngine=api;
})(typeof window!=='undefined'?window:globalThis);
