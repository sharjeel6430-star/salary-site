/* UK Salary Tools pay engine. Rates: GOV.UK employers' rates 2025/26 and 2026/27; Budget Oct 2026, DfE and gov.scot announcements for 2027/28. */
(function(w){
var RUK=[[37700,.2],[125140,.4],[Infinity,.45]];
function sc(a,b){return[[a,.19],[b,.2],[31092,.21],[62430,.42],[125140,.45],[Infinity,.48]]}
var Y={'2025/26':{sc:sc(2827,14921),loan:{plan1:26065,plan2:28470,plan4:32745,plan5:Infinity}},
'2026/27':{sc:sc(3967,16956),loan:{plan1:26900,plan2:29385,plan4:33795,plan5:25000}},
'2027/28':{sc:sc(4106,17547),loan:{plan1:28005,plan2:29385,plan4:33795,plan5:26025}}};
function readCode(c,reg){c=String(c||'').toUpperCase().replace(/\s/g,'').replace(/(W1|M1|X)$/,'');var s=reg==='scot';if(c.charAt(0)==='S'){s=true;c=c.slice(1)}else if(c.charAt(0)==='C')c=c.slice(1);
var f=s?{BR:.2,D0:.21,D1:.42,D2:.45,D3:.48}:{BR:.2,D0:.4,D1:.45};if(c==='NT')return{s:s,flat:0};if(f[c]!==undefined)return{s:s,flat:f[c]};
var m;if(m=c.match(/^K(\d+)$/))return{s:s,allow:-m[1]*10};if(m=c.match(/^(\d+)[LMNT]?$/))return{s:s,allow:m[1]*10,std:+m[1]===1257};return{s:s,allow:12570,std:true,bad:c!==''}}
/* i: gross (all pay), extra (part of gross that is bonus or overtime), year, reg, code, pen %, ptype sacrifice|netpay|ras, loan, pg, noni */
w.calcPay=function(i){var y=Y[i.year||'2026/27'],g=i.gross||0,base=g-(i.extra||0),gp=base*Math.min(100,i.pen||0)/100,ras=i.ptype==='ras',pen=ras?gp*.8:gp,t=readCode(i.code===undefined?'1257L':i.code,i.reg);
var pay=ras?g:g-gp,n=i.ptype==='sacrifice'||!i.ptype?g-gp:g,tax=0,allow=0,bands=[];
if(t.flat!==undefined){tax=pay*t.flat;bands.push(['All your pay',t.flat,pay,tax])}else{allow=t.allow;if(t.std&&pay>100000)allow=Math.max(0,allow-Math.floor((pay-100000)/2));var x=Math.max(0,pay-allow),lo=0,nm=t.s?['Starter rate','Basic rate','Intermediate rate','Higher rate','Advanced rate','Top rate']:['Basic rate','Higher rate','Additional rate'];if(allow>0)bands.push(['Tax-free allowance',0,Math.min(Math.max(0,pay),allow),0]);(t.s?y.sc:RUK).forEach(function(b,k){if(x>lo){var q=Math.min(x,b[0])-lo;tax+=q*b[1];bands.push([nm[k],b[1],q,q*b[1]])}lo=b[0]})}
var ni=i.noni?0:Math.max(0,Math.min(n,50270)-12570)*.08+Math.max(0,n-50270)*.02,th=y.loan[i.loan],loan=(th?Math.max(0,n-th)*.09:0)+(i.pg?Math.max(0,n-21000)*.06:0),eni=Math.max(0,n-5000)*.15;
return{gross:g,pen:pen,tax:tax,ni:ni,loan:loan,net:g-pen-tax-ni-loan,eni:eni,allow:allow,bad:t.bad,scot:t.s,bands:bands}};
w.payWith=function(i,o){var r={},k;for(k in i)r[k]=i[k];for(k in o)r[k]=o[k];return r};
w.salaryFor=function(net,i){if(!(net>0))return 0;var a=0,b=5e6,c;for(var k=0;k<70;k++){c=(a+b)/2;w.calcPay(w.payWith(i,{gross:c,extra:0})).net<net?a=c:b=c}return b};
w.fmt=function(n,d){d=d===undefined?2:d;return'£'+n.toLocaleString('en-GB',{minimumFractionDigits:d,maximumFractionDigits:d})};
w.$id=function(x){return document.getElementById(x)};
w.num=function(x){var v=parseFloat(String($id(x).value).replace(/[£,\s]/g,''));return isFinite(v)&&v>0?v:0};
})(window);
