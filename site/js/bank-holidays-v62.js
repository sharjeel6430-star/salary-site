/* UK Salary Tools: next bank holiday. Dates from GOV.UK, checked 1 January 2027. Reads the tables on the page. */
(function(){
var n=document.getElementById('nation'),o=document.getElementById('next');if(!n||!o)return;
var D=[].map.call(document.querySelectorAll('tr[data-date]'),function(r){return{d:r.getAttribute('data-date'),in:r.getAttribute('data-in').split(' '),name:r.getAttribute('data-name')}});
function run(){
var p={};new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
var t=p.year+'-'+p.month+'-'+p.day,l=D.filter(function(x){return x.in.indexOf(n.value)>-1&&x.d>=t});
if(!l.length){o.innerHTML='<p class="note">See GOV.UK for later dates.</p>';return}
var a=l[0],days=Math.round((Date.parse(a.d)-Date.parse(t))/864e5),f=function(x){return new Date(x+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).replace(',','')};
o.innerHTML='<p class="result-label">Next bank holiday</p><p class="result-big">'+(days===0?'Today':days+'<span> day'+(days===1?'':'s')+' to go</span>')+'</p><p class="result-sub">'+a.name+' on '+f(a.d)+'.'+(l[1]?' After that: '+l[1].name+' on '+f(l[1].d)+'.':'')+'</p>'}
n.addEventListener('change',run);run();
})();
