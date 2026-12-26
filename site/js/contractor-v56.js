/* UK Salary Tools contractor engine, 2026/27. Needs pay-v51.js. Rates: GOV.UK employer rates 2026/27, Corporation Tax rates, dividend rates 10.75/35.75/39.35%. */
(function(w){
var RUK=[[37700,.2],[125140,.4],[Infinity,.45]],SC=[[3967,.19],[16956,.2],[31092,.21],[62430,.42],[125140,.45],[Infinity,.48]];
var DIV=[[37700,.1075],[125140,.3575],[Infinity,.3935]],LOAN={plan1:26900,plan2:29385,plan4:33795,plan5:25000};
function bands(from,to,t){var tax=0,lo=0;t.forEach(function(b){var a=Math.max(from,lo),z=Math.min(to,b[0]);if(z>a)tax+=(z-a)*b[1];lo=b[0]});return tax}
function allowance(inc){return Math.max(0,12570-Math.max(0,Math.floor((inc-100000)/2)))}
w.corpTax=function(p){return p<=0?0:p<=50000?p*.19:p>=250000?p*.25:p*.25-(250000-p)*3/200};
/* gross pay an umbrella can afford once employer NI, the 0.5% levy and a pension payment come out of the money it receives */
function grossFrom(pot){return pot<=5025?Math.max(0,pot/1.005):(pot+750)/1.155}
/* i: income a year, costs, pen (gross pension a year), margin (umbrella fee a year), reg ruk|scot, loan */
w.viaLtd=function(i){
var avail=Math.max(0,i.income-(i.costs||0)),sal=avail>=13705.5?12570:avail<=5000?avail:(avail+750)/1.15,eni=Math.max(0,sal-5000)*.15;
var pen=Math.min(i.pen||0,Math.max(0,avail-sal-eni)),profit=Math.max(0,avail-sal-eni-pen),ct=corpTax(profit),div=profit-ct;
var pa=allowance(sal+div),ts=Math.max(0,sal-pa),td=Math.max(0,div-Math.max(0,pa-sal)),it=bands(0,ts,i.reg==='scot'?SC:RUK),dt=bands(ts+Math.min(500,td),ts+td,DIV);
var base=sal+(div>2000?div:0),loan=LOAN[i.loan]?Math.max(0,base-LOAN[i.loan])*.09:0;
return{income:i.income,costs:Math.min(i.costs||0,i.income),pen:pen,sal:sal,eni:eni,profit:profit,ct:ct,div:div,tax:it+dt,it:it,dt:dt,ni:0,loan:loan,net:sal+div-it-dt-loan}};
w.viaUmbrella=function(i){
var m=Math.min(i.margin||0,i.income),pen=Math.min(i.pen||0,Math.max(0,i.income-m)),g=grossFrom(i.income-m-pen),p=calcPay({gross:g,reg:i.reg,loan:i.loan});
return{income:i.income,margin:m,pen:pen,gross:g,eni:Math.max(0,g-5000)*.15,levy:g*.005,tax:p.tax,ni:p.ni,loan:p.loan,net:p.net}};
/* deemed payment by the fee-payer: tax and employee NI off the whole fee, employer NI and levy paid on top by the fee-payer */
w.viaFeePayer=function(i){var p=calcPay({gross:i.income,reg:i.reg,loan:i.loan}),c=Math.min(i.costs||0,p.net);
return{income:i.income,gross:i.income,costs:c,pen:0,tax:p.tax,ni:p.ni,loan:p.loan,net:p.net-c}};
w.viaSole=function(i){
var profit=Math.max(0,i.income-(i.costs||0)),pen=Math.min(i.pen||0,profit),t=calcPay({gross:profit-pen,reg:i.reg,noni:true}).tax;
var ni=Math.max(0,Math.min(profit,50270)-12570)*.06+Math.max(0,profit-50270)*.02,loan=LOAN[i.loan]?Math.max(0,profit-pen-LOAN[i.loan])*.09:0;
return{income:i.income,costs:Math.min(i.costs||0,i.income),pen:pen,profit:profit,tax:t,ni:ni,loan:loan,net:profit-pen-t-ni-loan}};
/* income a year at which fn(income) gives the target take-home */
w.incomeFor=function(target,fn){if(!(target>0))return 0;var a=0,b=5e6,c,k;for(k=0;k<70;k++){c=(a+b)/2;fn(c)<target?a=c:b=c}return b};
w.neg=function(n){return n>.004?'-'+fmt(n,0):fmt(0,0)};
})(window);
