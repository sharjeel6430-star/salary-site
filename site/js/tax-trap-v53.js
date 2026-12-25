(function(){
function calc(){var reg=$id('reg').value,total=num('sal')+num('bon'),pen=Math.min(num('pen'),total),adj=total-pen;
function net(g){return calcPay({gross:g,reg:reg}).net}
var lost=Math.min(12570,Math.max(0,Math.floor((adj-100000)/2))),h;
if(adj<=100000)h='<p class="quick"><strong>You are not in the trap</strong><br>Adjusted pay '+fmt(adj,0)+'. You keep the full £12,570 Personal Allowance.</p>';
else{var over=adj-100000,kept=net(adj)-net(100000);
h='<p class="quick"><strong>'+fmt(lost,0)+' of allowance lost</strong><br>Of '+fmt(over,0)+' above £100,000 you keep '+fmt(kept,0)+' ('+Math.round((1-kept/over)*100)+'% goes in tax and National Insurance).</p><p>To get back to £100,000, pay <strong>'+fmt(over,0)+'</strong> more into your pension. It would cut take-home pay by <strong>'+fmt(kept,0)+'</strong> a year ('+fmt(kept/12)+' a month).</p>'+(adj>125140?'<p>Above £125,140 the allowance is fully gone, so the share lost on the pay above that point is lower than inside the trap.</p>':'')+'<p>If you have young children, check childcare eligibility: the £100,000 limit applies to each parent.</p>'}
$id('out').innerHTML=h}
['sal','bon','pen','reg'].forEach(function(i){$id(i).addEventListener('input',calc)});calc()})();
