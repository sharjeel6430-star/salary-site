/* UK Salary Tools: Tax-Free Childcare calculator. Rules and 2026/27 minimum earnings from GOV.UK, checked 1 January 2027. Needs pay-v55.js. */
(function(){
var MIN={'21':2643.68,'18':2256.8,'u18':1664};
/* bill: one child's childcare cost a month; returns monthly and yearly figures with the 3-month cap */
window.taxFreeChildcare=function(bill,disabled){
var cap=disabled?1000:500,q=bill*3,top=Math.min(q*.2,cap);
return{top:top/3,pay:bill-top/3,year:top*4,capped:q*.2>cap+.004,cap:cap}};
var f=$id('tfc');if(!f)return;
function run(){
var k=+$id('kids').value,d=Math.min(k,+$id('dis').value),b=num('bill')/(+$id('per').value),out='',no=[];
$id('p2').hidden=!$id('cpl').checked;
if(!b){$id('out').innerHTML='<p class="note">Enter your childcare bill to see the result.</p>';return}
var a=taxFreeChildcare(b,false),x=taxFreeChildcare(b,true),n=k-d,top=a.top*n+x.top*d,tot=b*k;
function parent(i,who){var e=num('e'+i)/4,age=$id('a'+i).value,lv=$id('s'+i).value;
if(num('e'+i)>100000)no.push(who+(who==='You'?' expect':' expects')+' more than £100,000. If that is adjusted net income, you cannot claim. Pension payments and Gift Aid can lower it.');
else if(lv==='work'&&e<MIN[age]-.005)no.push(who+(who==='You'?' expect':' expects')+' about '+fmt(e)+' over 3 months. The minimum is '+fmt(MIN[age])+'.')}
parent(1,'You');if($id('cpl').checked)parent(2,'Your partner');
if($id('uc').checked)no.push('You cannot use Tax-Free Childcare with Universal Credit or childcare vouchers. Compare them before you change anything.');
out+='<p class="result-label">Government top-up</p><p class="result-big">'+fmt(top)+'<span> / month</span></p><p class="result-sub">You pay '+fmt(tot-top)+' of a '+fmt(tot)+' monthly bill. Over a year the top-up is '+fmt(top*12)+'.</p>';
out+='<div class="table-wrap"><table class="result-table pay"><thead><tr><th></th><th>Month</th><th>3 months</th><th>Year</th></tr></thead><tbody>'+[['Childcare bill',tot],['You pay in',tot-top],['Government adds',top]].map(function(r,i){return'<tr'+(i===2?' class="tot"':'')+'><th scope="row">'+r[0]+'</th><td>'+fmt(r[1])+'</td><td>'+fmt(r[1]*3)+'</td><td>'+fmt(r[1]*12)+'</td></tr>'}).join('')+'</tbody></table></div>';
if((n&&a.capped)||(d&&x.capped))out+='<p class="note">You have reached the limit of '+(n&&a.capped?'£500':'')+(n&&a.capped&&d&&x.capped?' (£1,000 for a disabled child)':d&&x.capped&&!(n&&a.capped)?'£1,000':'')+' per child every 3 months, so the top-up is less than 20% of your bill.</p>';
out+=no.length?'<p class="note"><strong>You may not qualify.</strong> '+no.join(' ')+'</p>':'<p class="note"><strong>You look eligible</strong> on earnings. HMRC makes the decision when you apply.</p>';
$id('out').innerHTML=out}
f.addEventListener('input',run);f.addEventListener('change',run);f.addEventListener('submit',function(e){e.preventDefault();run()});run();
})();
