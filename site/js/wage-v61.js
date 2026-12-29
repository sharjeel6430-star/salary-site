/* UK Salary Tools: weekly, monthly and hourly wage calculators. Needs pay-v55.js. */
(function(){
var V=$id('wage').getAttribute('data-view'),el=function(x){return $id(x)},A=Math.abs;
function val(x,d){return el(x)?num(x):d}
function td(v){return'<td>'+(v<-.004?'−':'')+fmt(A(v))+'</td>'}
function table(head,rows,cls){return'<div class="table-wrap"><table class="result-table '+cls+'"><thead><tr>'+head.map(function(h){return'<th>'+h+'</th>'}).join('')+'</tr></thead><tbody>'+rows.map(function(r,i){return'<tr'+(i===rows.length-1?' class="tot"':'')+'><th scope="row">'+r[0]+'</th>'+r[1].map(td).join('')+'</tr>'}).join('')+'</tbody></table></div>'}
function bar(r){var p=[['Take home',r.net,'take'],['Income Tax',r.tax,'tax'],['NI',r.ni,'ni'],['Pension',r.pen,'pension'],['Student loan',r.loan,'loan']].filter(function(x){return x[1]>0});return'<div class="pbar" aria-hidden="true">'+p.map(function(x){return'<i style="width:'+x[1]/r.gross*100+'%;background:var(--seg-'+x[2]+')"></i>'}).join('')+'</div><p class="pkey">'+p.map(function(x){return'<span><i style="background:var(--seg-'+x[2]+')"></i>'+x[0]+' '+Math.round(x[1]/r.gross*100)+'%</span>'}).join('')+'</p>'}
function big(l,v,u,s){return'<p class="result-label">'+l+'</p><p class="result-big">'+v+'<span> '+u+'</span></p><p class="result-sub">'+s+'</p>'}
function note(t){return'<p class="note">'+t+'</p>'}
function run(){
var h=num('hrs')||37.5,W=Math.min(52,val('wks',52)||52),p=el('per').value,a=num('sal'),base=p==='h'?a*h*W:p==='w'?a*W:p==='d'?a*5*W:a*+p,oh=val('oth',0),hr=base/W/h,ot=oh?hr*+el('otr').value*oh*W:0,g=base+ot;
if(!g){el('out').innerHTML=note('Enter your pay to see the result.');return}
var r=calcPay({gross:g,extra:ot,year:el('year').value,reg:el('reg').value,code:el('code').value,pen:num('pen'),ptype:el('ptype').value,loan:el('loan').value,pg:el('pg').checked,noni:el('noni').checked}),y=' ('+el('year').value+')',H=W*(h+oh),n=[];
var o=V==='week'?big('Your weekly take home pay'+y,fmt(r.net/52),'/ week','From '+fmt(g/52)+' a week before tax. That is '+fmt(r.net/12)+' a month or '+fmt(r.net)+' a year after tax.')
:V==='month'?big('Your monthly take home pay'+y,fmt(r.net/12),'/ month','From '+fmt(g/12)+' a month before tax. That is '+fmt(r.net/52)+' a week or '+fmt(r.net)+' a year after tax.')
:big('Your take home pay'+y,fmt(r.net/12),'/ month','You earn '+fmt(g)+' a year before tax. After tax that is '+fmt(r.net/H)+' an hour or '+fmt(r.net/52)+' a week.');
var C={week:[['Week',52],['Month',12],['Year',1]],month:[['Month',12],['Year',1],['Week',52]],hour:[['Year',1],['Month',12],['Week',52]]}[V],L=(ot?[['Basic pay',base],['Overtime',ot]]:[]).concat([['Gross pay',g],['Income Tax',-r.tax],['National Insurance',-r.ni]],r.pen?[['Pension',-r.pen]]:[],r.loan?[['Student loan',-r.loan]]:[],[['Take home pay',r.net]]);
o+=bar(r)+table([''].concat(C.map(function(c){return c[0]})),L.map(function(l){return[l[0],C.map(function(c){return l[1]/c[1]})]}),'pay')+table(['','Day','Hour'],[['Gross pay',[g/W/5,g/H]],['Taken off',[(r.net-g)/W/5,(r.net-g)/H]],['Take home pay',[r.net/W/5,r.net/H]]],'pay dayhour');
if(W<52)n.push('The week column spreads your pay over 52 weeks. You are paid for '+W+'.');
if(ot){var b=calcPay({gross:base,year:el('year').value,reg:el('reg').value,code:el('code').value,pen:num('pen'),ptype:el('ptype').value,loan:el('loan').value,pg:el('pg').checked,noni:el('noni').checked});n.push('Your overtime adds '+fmt((r.net-b.net)/52)+' a week after tax.')}
if(r.bad)n.push('We could not read that tax code, so this uses 1257L.');
n.push('A day is one of 5 working days a week. An hour is based on '+h+' hours a week'+(oh?' plus '+oh+' overtime hours':'')+'.');
el('out').innerHTML=o+note(n.join(' '))}
var f=el('wage');f.addEventListener('input',run);f.addEventListener('change',run);f.addEventListener('submit',function(e){e.preventDefault();run()});run();
})();
