/* UK Salary Tools: salary and dividend calculator, 2026/27. Needs pay-v55.js. Rates from GOV.UK: dividends 10.75%, 35.75%, 39.35%, allowance £500; Corporation Tax 19%, 25% and 3/200 marginal relief; employer NI 15% above £5,000. One company, a 12-month period, no associated companies. */
(function(){
function ct(p){return p<=0?0:p<=50000?p*.19:p>=250000?p*.25:p*.25-(250000-p)*3/200}
/* Tax on pay n (Scottish rates if scot) with dividends v on top. Dividends always use the UK bands. */
window.divTax=function(n,v,scot){var t=n+v,pa=Math.max(0,12570-Math.max(0,Math.floor((t-100000)/2))),x=Math.max(0,n-pa),B=scot?[[3967,.19],[16956,.2],[31092,.21],[62430,.42],[125140,.45],[Infinity,.48]]:[[37700,.2],[125140,.4],[Infinity,.45]],lo=0,it=0;
B.forEach(function(b){if(x>lo){it+=(Math.min(x,b[0])-lo)*b[1];lo=b[0]}});
var d=Math.max(0,v-Math.max(0,pa-n)),pos=x,free=Math.min(500,d),dt=0;pos+=free;d-=free;
[[37700,.1075],[125140,.3575],[Infinity,.3935]].forEach(function(b){var q=Math.max(0,Math.min(d,b[0]-pos));dt+=q*b[1];d-=q;pos+=q});return{it:it,dt:dt,pa:pa}};
function eni(s,ea){return Math.max(0,Math.max(0,s-5000)*.15-(ea?10500:0))}
window.takeFromCompany=function(P,S,o){o=o||{};var e=eni(S,o.ea),tp=P-S-e;if(tp<-.005)return{loss:true};var c=Math.round(ct(tp)*100)/100,max=tp-c,D=o.div===undefined||o.div===''?max:Math.min(max,o.div),oth=o.other||0,ni=Math.max(0,Math.min(S,50270)-12570)*.08+Math.max(0,S-50270)*.02,a=divTax(S+oth,D,o.scot),z=divTax(oth,0,o.scot);
return{eni:e,profit:tp,ct:c,max:max,div:D,ni:ni,it:a.it-z.it,dt:a.dt,left:max-D,net:S+D-ni-(a.it-z.it)-a.dt}};
/* Highest salary the profit can pay once employer NI is counted */
window.allSalary=function(P,ea){if(P<=5000)return P;var g=(P+750+(ea?10500:0))/1.15;return eni(g,ea)>0?g:P};
var f=$id('sd');if(!f)return;
function run(){var P=num('prof'),S=num('sal'),o=$id('out'),op={ea:$id('ea').checked,other:num('oth'),scot:$id('reg').value==='scot'};if($id('take').value==='some')op.div=num('div');$id('dw').hidden=$id('take').value!=='some';
if(!P){o.innerHTML='<p class="note">Enter your company profit before your own salary.</p>';return}
var r=takeFromCompany(P,S,op);if(r.loss){o.innerHTML='<p class="note"><strong>The salary is too high for this profit.</strong> With employer National Insurance, the most this profit can pay is '+fmt(allSalary(P,op.ea))+'.</p>';return}
var L=[['Profit before your salary',P],['Your salary',-S],['Employer National Insurance',-r.eni],['Corporation Tax',-r.ct],['Dividend',r.div]].concat(r.left>.005?[['Left in the company',r.left]]:[],[['Income Tax on your salary',-r.it],['Your National Insurance',-r.ni],['Dividend tax',-r.dt],['Money in hand',r.net]]),
s=function(n){return(n<-.004?'−':'')+fmt(Math.abs(n))},A=allSalary(P,op.ea),q={ea:op.ea,other:op.other,scot:op.scot},rows=[['£5,000 salary + dividends',takeFromCompany(P,5000,q)],['£12,570 salary + dividends',takeFromCompany(P,12570,q)],['All salary',takeFromCompany(P,A,q)]];
if(S!==5000&&S!==12570)rows.splice(2,0,['Your salary + dividends',takeFromCompany(P,S,q)]);
o.innerHTML='<p class="result-label">Money in hand</p><p class="result-big">'+fmt(r.net)+'<span> / year</span></p><p class="result-sub">That is '+fmt(r.net/12)+' a month from a '+fmt(S,0)+' salary and '+fmt(r.div)+' of dividends. Dividend tax is '+fmt(r.dt)+'.</p><div class="table-wrap"><table class="result-table"><tbody>'+L.map(function(l,i){return'<tr'+(i===L.length-1?' class="tot"':'')+'><th scope="row">'+l[0]+'</th><td>'+s(l[1])+'</td></tr>'}).join('')+'</tbody></table></div><h3 class="section-title">Three ways to take it</h3><div class="table-wrap"><table class="result-table"><thead><tr><th>All profit paid out</th><th>In hand a year</th></tr></thead><tbody>'+rows.map(function(x){return'<tr><th scope="row">'+x[0]+'</th><td>'+(x[1].loss?'Profit too low':fmt(x[1].net))+'</td></tr>'}).join('')+'</tbody></table></div><p class="note">'+(op.other?'Tax is the extra you pay because of this company, on top of tax on your other income. ':'')+'No student loan or pension is included.</p>'}
f.addEventListener('input',run);f.addEventListener('change',run);f.addEventListener('submit',function(e){e.preventDefault();run()});run()})();
