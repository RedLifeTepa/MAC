import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dailyClose} from '../web/src/daily-close.js';

test('corte diario separa ventas y abonos, agrupa cajas y cajeros, y respeta la fecha local',()=>{
 const state={settings:{timezone:'America/Mexico_City'},shifts:[
  {id:'turno-1',registerId:'caja-1',cashierId:'ana',status:'closed',closedAt:'2026-10-25T02:40:00Z',closingCashCents:20000,differenceCents:0},
  {id:'turno-2',registerId:'caja-2',cashierId:'luis',status:'open',closedAt:null}
 ],sales:[
  {id:'venta-1',createdAt:'2026-10-25T02:00:00Z',status:'completed',registerId:'caja-1',cashierId:'ana',paymentMethod:'cash',totalSaleCents:10000,totalCostCents:6000,discountCents:1000},
  {id:'venta-2',createdAt:'2026-10-24T18:00:00Z',status:'completed',registerId:'caja-2',cashierId:'luis',paymentMethod:'card',totalSaleCents:20000,totalCostCents:10000,discountCents:0},
  {id:'anulada',createdAt:'2026-10-24T19:00:00Z',status:'voided',registerId:'caja-1',cashierId:'ana',paymentMethod:'cash',totalSaleCents:9000},
  {id:'mañana',createdAt:'2026-10-25T10:00:00Z',status:'completed',registerId:'caja-1',cashierId:'ana',paymentMethod:'cash',totalSaleCents:5000}
 ],layawayPayments:[
  {id:'anticipo',createdAt:'2026-10-24T20:00:00Z',shiftId:'turno-1',cashierId:'ana',paymentMethod:'cash',amountCents:3000},
  {id:'abono',createdAt:'2026-10-25T01:00:00Z',shiftId:'turno-2',cashierId:'luis',paymentMethod:'transfer',amountCents:4000}
 ],layaways:[{id:'apartado',createdAt:'2026-10-24T20:00:00Z',totalCents:50000}],cashMovements:[
  {createdAt:'2026-10-24T21:00:00Z',shiftId:'turno-1',type:'in',amountCents:2000},
  {createdAt:'2026-10-24T22:00:00Z',shiftId:'turno-1',type:'out',amountCents:500}
 ]};
 const report=dailyClose(state,'2026-10-24');
 assert.deepEqual([report.totals.salesCents,report.totals.layawayCents,report.totals.collectedCents],[30000,7000,37000]);
 assert.deepEqual(report.totals.methods,{cash:13000,card:20000,transfer:4000});
 assert.equal(report.totals.voidedCount,1);
 assert.equal(report.totals.layawayCount,1);
 assert.equal(report.totals.cashInCents-report.totals.cashOutCents,1500);
 assert.deepEqual(report.registerGroups.map(g=>[g.id,g.salesCents,g.layawayCents]),[['caja-1',10000,3000],['caja-2',20000,4000]]);
 assert.deepEqual(report.cashierGroups.map(g=>[g.id,g.saleCount,g.paymentCount]),[['ana',1,1],['luis',1,1]]);
 assert.equal(report.closedShifts.length,1);
 assert.equal(dailyClose(state,'2026-10-25').totals.salesCents,5000);
});
