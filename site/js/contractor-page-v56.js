(function(){
function calc(){
var weeks=Math.min(52,num('weeks')),hourly=$id('per').value==='hour';$id('hours-f').hidden=!hourly;
var perDay=num('rate')*(hourly?Math.min(24,num('hours')):1),days=Math.min(7,num('days'))*weeks,income=perDay*days;
if(!income){$id('out').innerHTML='<p class="quick">Enter your rate, days and weeks to see your result.</p>';return}
var i=readShared({income:income,margin:num('margin')*weeks});
var l=viaLtd(i),u=viaUmbrella(i),s=viaSole(i),kept=l.kept>1,r=[['Limited company',l],['Umbrella',u],['Sole trader',s]];
function eq(x){return salaryFor(x.net,{reg:i.reg,loan:i.loan})}
function row(t,f,c){return'<tr'+(c?' class="total"':'')+'><th scope="row">'+t+'</th>'+r.map(function(x){return'<td>'+f(x[1])+'</td>'}).join('')+'</tr>'}
var h='<p class="quick"><strong>'+fmt(l.net/12,0)+' a month</strong><br>through a limited company outside IR35, or '+fmt(u.net/12,0)+' a month through an umbrella company, from '+fmt(income,0)+' a year of contract income.</p>'
+'<p>To take home the same as an employee you would need a salary of about <strong>'+fmt(Math.round(eq(l)/100)*100,0)+'</strong> (limited company) or <strong>'+fmt(Math.round(eq(u)/100)*100,0)+'</strong> (umbrella).</p>'
+(kept?'<p>You also leave <strong>'+fmt(l.kept,0)+'</strong> in your company after Corporation Tax. You pay personal tax on it only when you take it out.</p>':'')
+'<div class="table-wrap"><table class="breakdown compact"><thead><tr><th scope="col">Per year</th>'+r.map(function(x){return'<th scope="col">'+x[0]+'</th>'}).join('')+'</tr></thead><tbody>'
+row('Contract income',function(x){return fmt(x.income,0)})
+(l.vat?row('Flat rate VAT kept',function(x){return x===u?'–':fmt(x.vat,0)}):'')
+row('Business costs',function(x){return x===u?'–':neg(x.costs)})
+row('Umbrella margin',function(x){return x===u?neg(x.margin):'–'})
+row('Employer NI and levy',function(x){return x===s?'–':neg(x.eni+(x.levy||0))})
+row('Pension',function(x){return neg(x.pen)})
+row('Corporation Tax',function(x){return x===l?neg(x.ct):'–'})
+row('Income Tax and dividend tax',function(x){return neg(x.tax)})
+row('National Insurance',function(x){return neg(x.ni)})
+(i.loan!=='none'?row('Student loan',function(x){return neg(x.loan)}):'')
+(kept?row('Left in the company',function(x){return x===l?neg(x.kept):'–'}):'')
+row('Take-home a year',function(x){return fmt(x.net,0)},1)
+row('Take-home a month',function(x){return fmt(x.net/12,0)})
+row('Take-home a day worked',function(x){return fmt(x.net/days,0)})+'</tbody></table></div>';
$id('out').innerHTML=h+vatNote(income,i.vat)}
['rate','per','hours','days','weeks','margin','costs','pen','reg','loan','vat','draw','amt'].forEach(function(x){$id(x).addEventListener('input',calc)});calc()})();
