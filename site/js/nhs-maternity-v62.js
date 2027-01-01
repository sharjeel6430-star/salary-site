/* UK Salary Tools: NHS maternity pay calculator. SMP 2026/27 from GOV.UK; occupational pay from the NHS handbook, section 15. Needs pay-v55.js. */
(function(){
var SMP={'2026/27':194.32,'2027/28':201.11},LEL=129;
function r2(x){return Math.round(x*100)/100}
/* w: weekly pay, year, svc: full|smp */
window.nhsMaternity=function(w,year,svc){
var ok=w>=LEL,six=ok?r2(w*.9):0,std=ok?Math.min(SMP[year],six):0,full=svc==='full',p=[];
if(full){p.push(['Weeks 1 to 8','Full pay',8,r2(w)]);p.push(['Weeks 9 to 26',ok?'Half pay plus SMP':'Half pay',18,r2(Math.min(w,w/2+std))]);p.push(['Weeks 27 to 39',ok?'SMP only':'No SMP',13,std])}
else{p.push(['Weeks 1 to 6','90% of pay',6,six]);p.push(['Weeks 7 to 39','Standard SMP',33,std])}
p.push(['Weeks 40 to 52','Unpaid',13,0]);
var tot=r2(p.reduce(function(s,x){return s+x[2]*x[3]},0)),smp=r2(six*6+std*33);
return{rows:p,total:tot,smp:smp,repay:full?r2(Math.max(0,tot-smp)):0,ok:ok,std:std}};
var f=$id('mat');if(!f)return;
function run(){
var b=$id('band').value,own=b==='own';$id('own').hidden=!own;
var yr=own?num('sal')*+$id('per').value:+b,ft=num('fth')||37.5,h=Math.min(ft,num('hrs')||ft),pay=own?yr:yr*h/ft;[].forEach.call(document.querySelectorAll('.hw'),function(x){x.hidden=own});
if(!pay){$id('out').innerHTML='<p class="note">Enter your pay to see the result.</p>';return}
var y=$id('year').value,s=$id('svc').value,m=nhsMaternity(pay/52,y,s),o='';
o+='<p class="result-label">Your maternity pay before tax ('+y+')</p><p class="result-big">'+fmt(m.total)+'<span> / 39 weeks</span></p>';
o+='<p class="result-sub">Your normal pay is '+fmt(pay/52)+' a week. Spread evenly over 12 months, this is about '+fmt(m.total/12)+' a month before tax.</p>';
o+='<div class="table-wrap"><table class="result-table pay"><thead><tr><th>Weeks</th><th>A week</th><th>Total</th></tr></thead><tbody>'+m.rows.map(function(x){return'<tr><th scope="row">'+x[0]+'<br><small>'+x[1]+'</small></th><td>'+fmt(x[3])+'</td><td>'+fmt(x[2]*x[3])+'</td></tr>'}).join('')+'<tr class="tot"><th scope="row">All 52 weeks</th><td></td><td>'+fmt(m.total)+'</td></tr></tbody></table></div>';
if(s==='full')o+='<p class="note">If you do not go back to NHS work, you may have to repay up to '+fmt(m.repay)+' before tax. You keep the SMP part, '+fmt(m.smp)+'.</p>';
if(!m.ok)o+='<p class="note">You earn less than £129 a week, so you do not get SMP. You may be able to claim Maternity Allowance, which is not included here.</p>';
if(y==='2027/28')o+='<p class="note">The £201.11 SMP rate for April 2027 is proposed. NHS pay here is still the 2026/27 scale.</p>';
$id('out').innerHTML=o}
f.addEventListener('input',run);f.addEventListener('change',run);f.addEventListener('submit',function(e){e.preventDefault();run()});run();
})();
