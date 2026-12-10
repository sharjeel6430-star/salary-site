// Pages Function middleware for uksalarytools.co.uk (Cloudflare Pages).
// If a salary, take-home or hourly URL is not pre-built, 301 it to the nearest
// pre-built page, so no thin extra pages are created. Generated from lib/site.ts,
// lib/hourly.ts and lib/reverse.ts (MONTHLY_TARGETS). Keep the lists in sync.
const SALARY = [10000,11000,12000,13000,14000,15000,15500,16000,16500,17000,17500,18000,18500,19000,19500,20000,20500,21000,21500,22000,22500,23000,23500,24000,24500,25000,25500,26000,26500,27000,27500,28000,28500,29000,29500,30000,30500,31000,31500,32000,32500,33000,33500,34000,34500,35000,35500,36000,36500,37000,37500,38000,38500,39000,39500,40000,40500,41000,41500,42000,42500,43000,43500,44000,44500,45000,45500,46000,46500,47000,47500,48000,48500,49000,49500,50000,50500,51000,51500,52000,52500,53000,53500,54000,54500,55000,55500,56000,56500,57000,57500,58000,58500,59000,59500,60000,61000,62000,63000,64000,65000,66000,67000,68000,69000,70000,71000,72000,73000,74000,75000,76000,77000,78000,79000,80000,81000,82000,83000,84000,85000,86000,87000,88000,89000,90000,91000,92000,93000,94000,95000,96000,97000,98000,99000,100000,101000,102000,103000,104000,105000,106000,107000,108000,109000,110000,111000,112000,113000,114000,115000,116000,117000,118000,119000,120000,121000,122000,123000,124000,125000,126000,127000,128000,129000,130000,131000,132000,133000,134000,135000,136000,137000,138000,139000,140000,141000,142000,143000,144000,145000,146000,147000,148000,149000,150000,160000,175000,180000,200000,250000,300000,400000,500000];
const HOURLY = [8.0,10.0,10.85,11.0,11.5,12.0,12.5,12.71,13.0,13.21,13.5,14.0,14.5,15.0,15.5,16.0,16.5,17.0,17.5,18.0,18.5,19.0,19.5,20.0,20.5,21.0,21.5,22.0,22.5,23.0,23.5,24.0,24.5,25.0,25.5,26.0,26.5,27.0,27.5,28.0,28.5,29.0,29.5,30.0,31.0,32.0,33.0,35.0,40.0,45.0,50.0,60.0,75.0,100.0];
const MONTHLY = [1200,1300,1400,1500,1600,1700,1750,1800,1900,2000,2100,2200,2250,2300,2400,2500,2600,2700,2750,2800,2900,3000,3250,3500,3750,4000,4250,4500,4750,5000,5250,5500,5750,6000,7000,8000,10000];

function nearest(list, n) {
  let best = list[0];
  for (const x of list) if (Math.abs(x - n) < Math.abs(best - n)) best = x;
  return best;
}

// Same format as lib/hourly.ts hourlySlug: 12.71 -> "12-71-an-hour", 15 -> "15-an-hour".
function hourlySlug(r) {
  return (Number.isInteger(r) ? String(r) : r.toFixed(2).replace(".", "-")) + "-an-hour";
}

export async function onRequest(context) {
  const res = await context.next();
  if (res.status !== 404) return res;

  const url = new URL(context.request.url);
  const p = url.pathname.replace(/\/$/, "");
  let target = null;
  let m;

  if ((m = /^\/salary\/(\d{4,7})-after-tax$/.exec(p))) {
    const n = Number(m[1]);
    if (n >= 1000 && n <= 1000000) target = `/salary/${nearest(SALARY, n)}-after-tax`;
  } else if ((m = /^\/take-home\/(\d{3,6})-a-month$/.exec(p))) {
    const n = Number(m[1]);
    if (n >= 500 && n <= 50000) target = `/take-home/${nearest(MONTHLY, n)}-a-month`;
  } else if ((m = /^\/hourly\/(\d{1,3})(?:-(\d{2}))?-an-hour$/.exec(p))) {
    const r = Number(`${m[1]}.${m[2] ?? "00"}`);
    if (r >= 5 && r <= 500) target = `/hourly/${hourlySlug(nearest(HOURLY, r))}`;
  }

  if (!target || target === p) return res;
  return Response.redirect(new URL(target + url.search, url.origin).toString(), 301);
}
