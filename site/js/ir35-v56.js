(function(){
var IDS=['rate','days','weeks','route','margin','costs','pen','reg','loan','vat','draw','amt'];
function calc(){
var weeks=Math.min(52,num('weeks')),income=num('rate')*Math.min(7,num('days'))*weeks,route=$id('route').value,umb=route==='umb',fee=route==='fee',small=route==='small';
$id('margin-f').hidden=!umb;var i=readShared({income:income,margin:num('margin')*weeks});
if(!income){$id('out').innerHTML='<p class="quick">Enter a day rate, days and weeks to see your result.</p>';return}
function inside(x){var j=payWith(i,{income:x});return umb?viaUmbrella(j):fee?viaFeePayer(j):viaSmall(j)}
var o=viaLtd(fee?payWith(i,{pen:0}):i),n=inside(income),d=o.net-n.net,kept=o.kept>1,days=income/num('rate');
function row(l,a,b,t){return'<tr'+(t?' class="total"':'')+'><th scope="row">'+l+'</th><td>'+a+'</td><td>'+b+'</td></tr>'}
var h=kept?'<p class="quick"><strong>Outside: '+fmt(o.net,0)+' plus '+fmt(o.kept,0)+' left in your company</strong><br>Inside: '+fmt(n.net,0)+' ('+fmt(n.net/12,0)+' a month), with nothing left to take later.</p><p>These totals are not like for like. You still pay personal tax on the money in your company when you take it out. Choose “All of it” to compare the same thing on both sides.</p>'
:'<p class="quick"><strong>'+fmt(Math.abs(d),0)+' a year '+(d>=0?'less':'more')+' inside IR35</strong><br>Outside you keep '+fmt(o.net,0)+' ('+fmt(o.net/12,0)+' a month). Inside you keep '+fmt(n.net,0)+' ('+fmt(n.net/12,0)+' a month).</p>';
if(!kept&&d>0){var need=incomeFor(o.net,function(x){return inside(x).net})/days;h+='<p>To match the outside figure, an inside contract would need to pay about <strong>'+fmt(need,0)+' a day</strong>, which is '+Math.round((need/num('rate')-1)*100)+'% more.</p>'}
h+='<div class="table-wrap"><table class="breakdown compact"><thead><tr><th scope="col">Per year</th><th scope="col">Outside IR35</th><th scope="col">Inside IR35</th></tr></thead><tbody>'
+row('Contract income',fmt(income,0),fmt(income,0))
+(o.vat?row('Flat rate VAT kept',fmt(o.vat,0),umb?'–':fmt(n.vat,0)):'')
+row('Business costs',neg(o.costs),umb?'–':neg(n.costs))
+(umb?row('Umbrella margin','–',neg(n.margin)):'')
+row('Employer NI'+(umb?' and levy':''),neg(o.eni),fee?'Paid by fee-payer':neg(n.eni+(n.levy||0)))
+(fee?'':row('Pension',neg(o.pen),neg(n.pen)))
+row('Corporation Tax',neg(o.ct),umb?'–':neg(n.ct))
+row('Income Tax and dividend tax',neg(o.tax),neg(n.tax))
+row('Employee NI',neg(o.ni),neg(n.ni))
+(i.loan!=='none'?row('Student loan',neg(o.loan),neg(n.loan)):'')
+(kept?row('Left in the company',neg(o.kept),'–'):'')
+row('Take-home a year',fmt(o.net,0),fmt(n.net,0),1)
+row('Take-home a month',fmt(o.net/12,0),fmt(n.net/12,0))+'</tbody></table></div>';
if(small)h+='<p>Your company would report a deemed employment payment of about <strong>'+fmt(n.deemed,0)+'</strong> on top of a '+fmt(n.gross-n.deemed,0)+' salary.</p>';
if(fee&&num('pen'))h+='<p class="muted">Pension is left out of this route, because the fee-payer taxes the whole fee before your company receives it.</p>';
$id('out').innerHTML=h+vatNote(income,i.vat)}
IDS.forEach(function(x){$id(x).addEventListener('input',calc)});calc()})();
