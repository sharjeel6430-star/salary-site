(function(){
var PL={plan1:[26900,.09,25,4.1],plan2:[29385,.09,30,null],plan4:[33795,.09,30,4.1],plan5:[25000,.09,40,4.1],pg:[21000,.06,30,6]};
function rate(plan,inc){if(PL[plan][3]!==null)return PL[plan][3];return Math.min(6,4.1+3*Math.max(0,Math.min(1,(inc-29385)/(52885-29385))))}
function sim(o,over){var p=PL[o.plan],bal=o.bal,inc=o.inc,paid=0,interest=0,rows=[],left=Math.max(0,p[2]-o.gone),y=0,months=0;
while(y<left&&bal>0.005){var r=(o.int===null?rate(o.plan,inc):o.int)/100,py=0,iy=0,due=Math.max(0,inc-p[0])*p[1]/12+over;
for(var m=0;m<12&&bal>0.005;m++){var i=bal*r/12;bal+=i;iy+=i;var k=Math.min(due,bal);bal-=k;py+=k;months++}
paid+=py;interest+=iy;y++;rows.push([y,inc,py,iy,bal]);inc*=1+o.rise/100}
return{paid:paid,interest:interest,off:bal>0.005?bal:0,months:months,rows:rows,left:left}}
function val(id){return Math.max(0,parseFloat(String($id(id).value).replace(/[£,%\s]/g,''))||0)}
function when(m){var y=Math.floor(m/12),r=m%12;return y+' year'+(y===1?'':'s')+(r?' '+r+' month'+(r===1?'':'s'):'')}
function calc(){var o={inc:val('sal')+val('bon'),plan:$id('plan').value,bal:val('bal'),int:$id('int').value.trim()===''?null:val('int'),gone:val('gone'),rise:val('rise')},over=val('over'),p=PL[o.plan];
var mo=Math.max(0,o.inc-p[0])*p[1]/12,h='<p class="quick"><strong>'+fmt(mo)+' a month</strong><br>'+fmt(mo*12)+' a year · threshold '+fmt(p[0],0)+' · '+(p[1]*100)+'% above it</p>';
if(o.bal>0){var s=sim(o,over);
h+='<p>'+(s.off?'After '+when(s.months)+' about <strong>'+fmt(s.off,0)+'</strong> is written off.':'You clear the loan in about <strong>'+when(s.months)+'</strong>.')+' Total paid '+fmt(s.paid,0)+', interest added '+fmt(s.interest,0)+'.</p>';
if(over>0){var b=sim(o,0),d=s.paid-b.paid;h+='<p>With the extra '+fmt(over,0)+' a month you pay <strong>'+fmt(Math.abs(d),0)+(d>0?' more':' less')+'</strong> in total than without it.</p>'}
h+='<details><summary>Year by year forecast</summary><div class="table-wrap"><table class="breakdown compact"><thead><tr><th scope="col">Year</th><th scope="col">Pay</th><th scope="col">Paid</th><th scope="col">Interest</th><th scope="col">Balance</th></tr></thead><tbody>'+s.rows.map(function(r){return'<tr><th scope="row">'+r[0]+'</th><td>'+fmt(r[1],0)+'</td><td>'+fmt(r[2],0)+'</td><td>'+fmt(r[3],0)+'</td><td>'+fmt(r[4],0)+'</td></tr>'}).join('')+'</tbody></table></div></details>'}
$id('out').innerHTML=h}
['sal','bon','plan','bal','int','gone','rise','over'].forEach(function(i){$id(i).addEventListener('input',calc)});calc()})();
