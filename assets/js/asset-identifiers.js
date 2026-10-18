/* Locally hosted market identifiers. Flags identify currencies/regions; they are not index-provider logos. */
(()=>{'use strict';
const root='public/asset-icons/';
const currencies={EUR:'eu',USD:'us',GBP:'gb',JPY:'jp',AUD:'au',NZD:'nz',CAD:'ca',CHF:'ch',INR:'in'};
const brands={Bitcoin:'bitcoin',BTC:'bitcoin',Ethereum:'ethereum',ETH:'ethereum',Solana:'solana',SOL:'solana',XRP:'xrp',Apple:'apple',AAPL:'apple',Microsoft:'microsoft',MSFT:'microsoft',NVIDIA:'nvidia',NVDA:'nvidia',Amazon:'amazon',AMZN:'amazon',Tesla:'tesla',TSLA:'tesla',Alphabet:'google',GOOGL:'google'};
const regions={'S&P 500':'us',SPX500:'us',US500:'us','Nasdaq-100':'us',NAS100:'us','Dow Jones':'us',US30:'us',DAX:'de',DAX40:'de',GER40:'de','FTSE 100':'gb',FTSE100:'gb',UK100:'gb','Nikkei 225':'jp',JPN225:'jp'};
const materials={Gold:'Au',XAU:'Au','XAU/USD':'Au',Silver:'Ag',XAG:'Ag','XAG/USD':'Ag','WTI crude':'OIL',WTI:'OIL',USOIL:'OIL','Brent crude':'OIL',Brent:'OIL',UKOIL:'OIL','Natural gas':'GAS',NATGAS:'GAS'};
const names={'Euro':'EUR','US dollar':'USD','British pound':'GBP','Japanese yen':'JPY','Australian dollar':'AUD','New Zealand dollar':'NZD','Canadian dollar':'CAD','Swiss franc':'CHF'};
function img(file,flag=false){const i=document.createElement('img');i.src=root+file+'.svg';i.alt='';i.width=24;i.height=24;i.decoding='async';i.className=flag?'asset-flag':'asset-brand';return i;}
function badge(label){const key=label.trim();const span=document.createElement('span');span.className='asset-identifier';span.setAttribute('aria-hidden','true');let code=key.replace('/','');
 if(code.length===6&&currencies[code.slice(0,3)]&&currencies[code.slice(3)]){span.classList.add('asset-pair');span.append(img('flag-'+currencies[code.slice(0,3)],true),img('flag-'+currencies[code.slice(3)],true));}
 else if(brands[key]||brands[key.split('/')[0]])span.append(img(brands[key]||brands[key.split('/')[0]]));
 else if(regions[key])span.append(img('flag-'+regions[key],true));
 else if(currencies[key]||names[key])span.append(img('flag-'+currencies[names[key]||key],true));
 else if(materials[key]){span.classList.add('asset-material');span.textContent=materials[key];}
 else return null;return span;}
function decorate(){
 document.querySelectorAll('.fx-pair,.cr-asset,.eq-company,.mk-grid article').forEach(card=>{const h=card.querySelector('h3');if(!h)return;const icon=badge(h.textContent);if(!icon)return;const marker=card.querySelector('.fx-pair-symbol,.cr-token,.eq-monogram,.mk-symbol');if(marker){marker.replaceWith(icon);card.dataset.assetDecorated='true';}});
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(n){if(!n.nodeValue.trim()||n.parentElement.closest('script,style,svg,textarea,input,select,option,button,nav,footer,.asset-identifier,.asset-label,.spike-sym-icon,[data-asset-decorated],.inner-hero-media,.modal-backdrop'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT;}});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 const keys=[...Object.keys(brands),...Object.keys(regions),...Object.keys(materials),...Object.keys(names),...Object.keys(currencies)].sort((a,b)=>b.length-a.length).map(s=>Array.from(s,c=>'.*+?^${}()|[]'.includes(c)?String.fromCharCode(92)+c:c).join(''));
 const pattern=new RegExp('(?<![A-Za-z0-9])(?:[A-Z]{3}/[A-Z]{3}|'+keys.join('|')+')(?![A-Za-z0-9])','g');
 nodes.forEach(node=>{const text=node.nodeValue;const matches=[...text.matchAll(pattern)];if(!matches.length)return;const fragment=document.createDocumentFragment();let offset=0;for(const m of matches){const icon=badge(m[0]);if(!icon)continue;fragment.append(document.createTextNode(text.slice(offset,m.index)));const label=document.createElement('span');label.className='asset-label';label.append(icon,document.createTextNode(m[0]));fragment.append(label);offset=m.index+m[0].length;}if(offset){fragment.append(document.createTextNode(text.slice(offset)));node.replaceWith(fragment);}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',decorate,{once:true});else decorate();
})();
