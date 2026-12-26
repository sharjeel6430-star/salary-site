(function(){
function calc(){
var weeks=Math.min(52,num('weeks')),income=num('rate')*Math.min(7,num('days'))*weeks,route=$id('route').value,umb=route==='umb';
$id('margin-f').hidden=!umb;
var i={income:income,costs:num('costs'),pen:num('pen'),margin:num('margin')*weeks,reg:$id('reg').value,loan:$id('loan').value};
if(!income){$id('out').innerHTML='<p class="quick">Enter a day rate, days and weeks to see your result.</p>';return}
function inside(x){var j=payWith(i,{income:x});return umb?viaUmbrella(j):viaFeePayer(j)}
var o=viaLtd(umb?i:payWith(i,{pen:0})),n=inside(income),d=o.net-n.net,days=income/num('rate'),need=incomeFor(o.net,function(x){return inside(x).net})/days;
function row(l,a,b,t){return'<tr'+(t?' class="total"':'')+'><th scope="row">'+l+'</th><td>'+a+'</td><td>'+b+'</td></tr>'}
var h='<p class="quick"><strong>'+fmt(Math.abs(d),0)+' a year '+(d>=0?'less':'more')+' inside IR35</strong><br>Outside you keep '+fmt(o.net,0)+' ('+fmt(o.net/12,0)+' a month). Inside you keep '+fmt(n.net,0)+' ('+fmt(n.net/12,0)+' a month).</p>';
if(d>0)h+='<p>To match the outside figure, an inside contract would need to pay about <strong>'+fmt(need,0)+' a day</strong>, which is '+Math.round((need/num('rate')-1)*100)+'% more.</p>';
h+='<div class="table-wrap"><table class="breakdown compact"><thead><tr><th scope="col">Per year</th><th scope="col">Outside IR35</th><th scope="col">Inside IR35</th></tr></thead><tbody>'
+row('Contract income',fmt(income,0),fmt(income,0))
+row('Business costs',neg(o.costs),umb?'–':neg(n.costs))
+(umb?row('Umbrella margin','–',neg(n.margin)):'')
+row('Employer NI'+(umb?' and levy':''),neg(o.eni),umb?neg(n.eni+n.levy):'Paid by fee-payer')
+(umb?row('Pension',neg(o.pen),neg(n.pen)):'')
+row('Corporation Tax',neg(o.ct),'–')
+row('Income Tax and dividend tax',neg(o.tax),neg(n.tax))
+row('Employee NI',neg(o.ni),neg(n.ni))
+(i.loan!=='none'?row('Student loan',neg(o.loan),neg(n.loan)):'')
+row('Take-home a year',fmt(o.net,0),fmt(n.net,0),1)
+row('Take-home a month',fmt(o.net/12,0),fmt(n.net/12,0))
+row('Kept from each £1',Math.round(o.net/income*100)+'p',Math.round(n.net/income*100)+'p')+'</tbody></table></div>';
if(!umb&&num('pen'))h+='<p class="muted">Pension is left out of this route, because the fee-payer taxes the whole fee before your company receives it.</p>';
$id('out').innerHTML=h}
['rate','days','weeks','route','margin','costs','pen','reg','loan'].forEach(function(x){$id(x).addEventListener('input',calc)});calc()})();
