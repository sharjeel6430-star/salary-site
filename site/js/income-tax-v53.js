(function(){
function calc(){var g=num('inc'),reg=$id('reg').value,pen=Math.min(num('pen'),g),ga=num('ga')*1.25,s=g-pen;
var adj=s-ga,pa=Math.max(0,12570-Math.max(0,Math.floor((adj-100000)/2)));
var x=Math.max(0,s-pa),B=reg==='scot'?[['Starter',3967,.19],['Basic',16956,.2],['Intermediate',31092,.21],['Higher',62430,.42],['Advanced',125140,.45],['Top',Infinity,.48]]:[['Basic',37700,.2],['Higher',125140,.4],['Additional',Infinity,.45]];
var lo=0,tax=0,rows='';B.forEach(function(b,i){var hi=b[1];if(ga&&hi!==Infinity&&(reg!=='scot'||i>=1))hi+=ga;var a=Math.max(0,Math.min(x,hi)-lo),t=a*b[2];tax+=t;if(a>0)rows+='<tr><th scope="row">'+b[0]+' '+Math.round(b[2]*100)+'%</th><td>'+fmt(a)+'</td><td>'+fmt(t)+'</td></tr>';lo=hi});
$id('out').innerHTML='<p class="quick"><strong>'+fmt(tax)+' a year</strong><br>'+fmt(tax/12)+' a month · '+fmt(tax/52)+' a week · '+(g?(tax/g*100).toFixed(1):'0.0')+'% of salary<br>Personal Allowance '+fmt(pa)+'</p>'+(rows?'<div class="table-wrap"><table class="breakdown compact"><thead><tr><th scope="col">Band</th><th scope="col">Amount taxed</th><th scope="col">Tax</th></tr></thead><tbody>'+rows+'</tbody></table></div>':'<p>No Income Tax is due.</p>')}
['inc','reg','pen','ga'].forEach(function(i){$id(i).addEventListener('input',calc)});calc()})();
