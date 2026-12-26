/* UK Salary Tools contractor engine, 2026/27. Needs pay-v51.js. Rates: GOV.UK employer rates 2026/27, Corporation Tax rates, dividend rates 10.75/35.75/39.35%. */
(function(w){
var RUK=[[37700,.2],[125140,.4],[Infinity,.45]],SC=[[3967,.19],[16956,.2],[31092,.21],[62430,.42],[125140,.45],[Infinity,.48]];
var DIV=[[37700,.1075],[125140,.3575],[Infinity,.3935]],LOAN={plan1:26900,plan2:29385,plan4:33795,plan5:25000};
function bands(from,to,t){var tax=0,lo=0;t.forEach(function(b){var a=Math.max(from,lo),z=Math.min(to,b[0]);if(z>a)tax+=(z-a)*b[1];lo=b[0]});return tax}
function allowance(inc){return Math.max(0,12570-Math.max(0,Math.floor((inc-100000)/2)))}
w.corpTax=function(p){return p<=0?0:p<=50000?p*.19:p>=250000?p*.25:p*.25-(250000-p)*3/200};
/* gross pay an umbrella can afford once employer NI, the 0.5% levy and a pension payment come out of the money it receives */
function grossFrom(pot){return pot<=5025?Math.max(0,pot/1.005):(pot+750)/1.155}
/* tax on employment income e plus dividends d for one person */
function person(e,d,reg){var pa=allowance(e+d),ts=Math.max(0,e-pa),td=Math.max(0,d-Math.max(0,pa-e));
return{it:bands(0,ts,reg==='scot'?SC:RUK),dt:bands(ts+Math.min(500,td),ts+td,DIV)}}
function ownLoan(e,d,l){return LOAN[l]?Math.max(0,e+(d>2000?d:0)-LOAN[l])*.09:0}
function empNI(g){return Math.max(0,Math.min(g,50270)-12570)*.08+Math.max(0,g-50270)*.02}
function erNI(g){return Math.max(0,g-5000)*.15}
/* VAT kept on the Flat Rate Scheme: 20% charged less the flat rate on the VAT-inclusive total */
w.vatKept=function(inc,v){return v==='flat'?inc*(.2-.165*1.2):v==='flat1'?inc*(.2-.155*1.2):0};
function salaryFrom(avail){return avail>=13705.5?12570:avail<=5000?Math.max(0,avail):(avail+750)/1.15}
/* i: income a year, costs, pen (gross pension a year), margin (umbrella fee a year), reg ruk|scot, loan, vat no|std|flat|flat1, draw all|basic|none|number (dividends taken) */
w.viaLtd=function(i){
var vk=vatKept(i.income,i.vat),avail=Math.max(0,i.income+vk-(i.costs||0)),sal=salaryFrom(avail),eni=erNI(sal);
var pen=Math.min(i.pen||0,Math.max(0,avail-sal-eni)),profit=Math.max(0,avail-sal-eni-pen),ct=corpTax(profit),after=profit-ct,dr=i.draw;
var want=dr==='basic'?Math.max(0,50270-sal):dr==='none'?0:typeof dr==='number'?dr:Infinity,div=Math.min(after,want),t=person(sal,div,i.reg),loan=ownLoan(sal,div,i.loan);
return{income:i.income,vat:vk,costs:Math.min(i.costs||0,i.income+vk),pen:pen,sal:sal,eni:eni,profit:profit,ct:ct,div:div,kept:after-div,tax:t.it+t.dt,it:t.it,dt:t.dt,ni:0,loan:loan,net:sal+div-t.it-t.dt-loan}};
/* employee pay e taxed through PAYE, plus r left in the worker's own company (negative when costs are higher) */
function withCompany(e,r,i){var ct=corpTax(r),d=Math.max(0,r)-ct,t=person(e,d,i.reg),ni=empNI(e),loan=ownLoan(e,d,i.loan);
return{ct:ct,tax:t.it+t.dt,ni:ni,loan:loan,net:e+d+Math.min(0,r)-t.it-t.dt-ni-loan}}
/* small client: deemed employment payment, ITEPA 2003 s54. 5% allowance, pension, employer NI and salary come off, then employer NI on the payment itself */
w.deemedPot=function(o){return o.received*.95+(o.direct||0)-(o.expenses||0)-(o.capital||0)-(o.pension||0)-(o.employerNI||0)-(o.salary||0)};
w.viaSmall=function(i){
var vk=vatKept(i.income,i.vat),costs=i.costs||0,sal=salaryFrom(Math.max(0,i.income+vk-costs)),eni=erNI(sal),pen=Math.min(i.pen||0,Math.max(0,i.income+vk-costs-sal-eni));
var pot=deemedPot({received:i.income,pension:pen,employerNI:eni,salary:sal}),room=Math.max(0,5000-sal),dp=pot<=0?0:pot<=room?pot:room+(pot-room)/1.15;
var e=sal+dp,ne=erNI(e),r=i.income+vk-costs-pen-e-ne,x=withCompany(e,r,i);
return{income:i.income,vat:vk,costs:costs,pen:pen,gross:e,deemed:dp,eni:ne,ct:x.ct,tax:x.tax,ni:x.ni,loan:x.loan,net:x.net}};
w.viaUmbrella=function(i){
var m=Math.min(i.margin||0,i.income),pen=Math.min(i.pen||0,Math.max(0,i.income-m)),g=grossFrom(i.income-m-pen),p=calcPay({gross:g,reg:i.reg,loan:i.loan});
return{income:i.income,margin:m,pen:pen,gross:g,eni:Math.max(0,g-5000)*.15,levy:g*.005,tax:p.tax,ni:p.ni,loan:p.loan,net:p.net}};
/* medium or large client: the fee-payer taxes the whole fee and pays employer NI and levy on top */
w.viaFeePayer=function(i){var vk=vatKept(i.income,i.vat),c=i.costs||0,x=withCompany(i.income,vk-c,i);
return{income:i.income,vat:vk,gross:i.income,costs:c,pen:0,ct:x.ct,tax:x.tax,ni:x.ni,loan:x.loan,net:x.net}};
w.viaSole=function(i){
var vk=vatKept(i.income,i.vat),profit=Math.max(0,i.income+vk-(i.costs||0)),pen=Math.min(i.pen||0,profit),t=calcPay({gross:profit-pen,reg:i.reg,noni:true}).tax;
var ni=Math.max(0,Math.min(profit,50270)-12570)*.06+Math.max(0,profit-50270)*.02,loan=LOAN[i.loan]?Math.max(0,profit-pen-LOAN[i.loan])*.09:0;
return{income:i.income,vat:vk,costs:Math.min(i.costs||0,i.income+vk),pen:pen,profit:profit,tax:t,ni:ni,loan:loan,net:profit-pen-t-ni-loan}};
/* income a year at which fn(income) gives the target take-home */
w.incomeFor=function(target,fn){if(!(target>0))return 0;var a=0,b=5e6,c,k;for(k=0;k<70;k++){c=(a+b)/2;fn(c)<target?a=c:b=c}return b};
/* shared page helpers */
w.readShared=function(o){$id('amt-f').hidden=$id('draw').value!=='amt';o.vat=$id('vat').value;o.draw=$id('draw').value==='amt'?num('amt'):$id('draw').value;o.costs=num('costs');o.pen=num('pen');o.reg=$id('reg').value;o.loan=$id('loan').value;return o};
w.vatNote=function(inc,v){var h='';
if(v==='no'&&inc>90000)h='Your income is above the £90,000 VAT registration limit. A company or sole trader must register, then charge VAT on top of the rate. Pick a VAT option under More options.';
if(v==='std')h='You would add '+fmt(inc*.2,0)+' of VAT to your invoices and pass it to HMRC, less the VAT on your costs. It does not change your take-home pay.';
if(v==='flat'||v==='flat1')h=inc>150000?'You cannot join the Flat Rate Scheme when you expect more than £150,000 a year before VAT.':'You would charge '+fmt(inc*.2,0)+' of VAT, pay HMRC '+fmt(inc*.2-vatKept(inc,v),0)+' and keep '+fmt(vatKept(inc,v),0)+', which is added to your business income here.';
return h?'<p class="note"><strong>VAT:</strong> '+h+'</p>':''};
w.neg=function(n){return n>.004?'-'+fmt(n,0):fmt(0,0)};
})(window);
