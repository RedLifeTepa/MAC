import {businessDate} from './domain.js';

const methods=()=>({cash:0,card:0,transfer:0});
const sum=(rows,key)=>rows.reduce((total,row)=>total+(row[key]||0),0);

export function dailyClose(state,day){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||Number.isNaN(Date.parse(`${day}T12:00:00Z`)))throw Error('Selecciona una fecha válida.');
 const zone=state.settings.timezone;
 const onDay=value=>Boolean(value)&&businessDate(value,zone)===day;
 const shiftById=new Map(state.shifts.map(shift=>[shift.id,shift]));
 const sales=state.sales.filter(sale=>onDay(sale.createdAt)&&sale.status==='completed').sort((a,b)=>String(a.createdAt).localeCompare(String(b.createdAt)));
 const voided=state.sales.filter(sale=>onDay(sale.createdAt)&&sale.status==='voided');
 const payments=state.layawayPayments.filter(payment=>onDay(payment.createdAt)).sort((a,b)=>String(a.createdAt).localeCompare(String(b.createdAt)));
 const movements=state.cashMovements.filter(move=>onDay(move.createdAt)).sort((a,b)=>String(a.createdAt).localeCompare(String(b.createdAt)));
 const layaways=state.layaways.filter(layaway=>onDay(layaway.createdAt));
 const closedShifts=state.shifts.filter(shift=>shift.status==='closed'&&onDay(shift.closedAt)).sort((a,b)=>String(a.closedAt).localeCompare(String(b.closedAt)));
 const totals={salesCents:sum(sales,'totalSaleCents'),discountCents:sum(sales,'discountCents'),costCents:sum(sales,'totalCostCents'),layawayCents:sum(payments,'amountCents'),cashInCents:sum(movements.filter(x=>x.type==='in'),'amountCents'),cashOutCents:sum(movements.filter(x=>x.type==='out'),'amountCents'),methods:methods(),saleCount:sales.length,paymentCount:payments.length,voidedCount:voided.length,layawayCount:layaways.length};
 const registerGroups=new Map(),cashierGroups=new Map();
 function add(map,id,kind,amount,method){
  if(!map.has(id))map.set(id,{id,salesCents:0,layawayCents:0,saleCount:0,paymentCount:0,methods:methods()});
  const group=map.get(id);group[kind==='sale'?'salesCents':'layawayCents']+=amount;group[kind==='sale'?'saleCount':'paymentCount']++;
  if(method in group.methods)group.methods[method]+=amount;
 }
 for(const sale of sales){
  if(sale.paymentMethod in totals.methods)totals.methods[sale.paymentMethod]+=sale.totalSaleCents;
  add(registerGroups,sale.registerId,'sale',sale.totalSaleCents,sale.paymentMethod);
  add(cashierGroups,sale.cashierId,'sale',sale.totalSaleCents,sale.paymentMethod);
 }
 for(const payment of payments){
  const registerId=shiftById.get(payment.shiftId)?.registerId||'sin-caja';
  if(payment.paymentMethod in totals.methods)totals.methods[payment.paymentMethod]+=payment.amountCents;
  add(registerGroups,registerId,'payment',payment.amountCents,payment.paymentMethod);
  add(cashierGroups,payment.cashierId,'payment',payment.amountCents,payment.paymentMethod);
 }
 totals.collectedCents=totals.salesCents+totals.layawayCents;
 return {day,zone,totals,sales,voided,payments,movements,layaways,closedShifts,registerGroups:[...registerGroups.values()].sort((a,b)=>a.id.localeCompare(b.id)),cashierGroups:[...cashierGroups.values()].sort((a,b)=>a.id.localeCompare(b.id)),shiftById};
}
