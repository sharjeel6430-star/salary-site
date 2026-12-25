(function(){var PTS=[[10,25288],[20,28857.4],[25,30599.6],[30,32392.8],[40,36397.5],[50,40911.2],[60,46367],[70,52646.8],[75,56842.2],[80,62500],[90,82679.7]];
function calc(){var s=num('sal')*+$id('per').value,msg,p=null,lo=PTS[0][1],hi=PTS[PTS.length-1][1],h='';
if(!s){$id('out').innerHTML='<p>Enter your pay.</p>';return}
if(s<lo)msg='<strong>Below the 10th percentile</strong><br>ONS publishes no lower point in this table.';
else if(s>hi)msg='<strong>Top 10%</strong><br>Above the 90th percentile ('+fmt(hi,0)+').';
else{for(var i=0;i<PTS.length-1;i++)if(s>=PTS[i][1]&&s<=PTS[i+1][1]){p=PTS[i][0]+(s-PTS[i][1])/(PTS[i+1][1]-PTS[i][1])*(PTS[i+1][0]-PTS[i][0]);break}
msg='<strong>About the '+Math.round(p)+'th percentile</strong><br>You earn more than roughly '+Math.round(p)+'% of full-time employees.'}
var d=s-40911.2,a=calcPay({gross:s});
h='<p class="quick">'+msg+'</p><div style="height:14px;border-radius:7px;background:#e3e7ef;overflow:hidden" aria-hidden="true"><div style="height:100%;background:#C8102E;width:'+(s<lo?5:s>hi?95:p)+'%"></div></div><p>'+fmt(Math.abs(d),0)+(d<0?' below':' above')+' the median · take home '+fmt(a.net/12)+' a month</p>';
for(var j=0;j<PTS.length;j++)if(PTS[j][1]>s+1){var t=calcPay({gross:PTS[j][1]});h+='<p>Next step: the '+PTS[j][0]+'th percentile starts at '+fmt(PTS[j][1],0)+', which is '+fmt((t.net-a.net)/12)+' more take-home a month.</p>';break}
$id('out').innerHTML=h}
['sal','per'].forEach(function(i){$id(i).addEventListener('input',calc)});calc()})();
