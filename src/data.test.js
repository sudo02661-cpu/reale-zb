import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { ANY, AREAS, BUDGETS, DEALS, LOTS, TYPES, filterLots, landArea, money, price, sortLots } from './data.js'

const find = (f) => filterLots(LOTS, { ...ANY, ...f })
assert.equal(find({}).length, LOTS.length)
for (const deal of Object.keys(DEALS)) {
  const all = find({ deal })
  assert.ok(all.length >= 5, deal)
  assert.ok(find({ deal, cond: 'New' }).length && find({ deal, cond: 'Used' }).length, deal)
  // every listing falls in exactly one budget band
  assert.equal(Object.keys(BUDGETS[deal]).flatMap((budget) => find({ deal, budget })).length, all.length)
}
for (const area of AREAS) assert.ok(find({ area }).length, area)
for (const type of TYPES) assert.ok(find({ type }).length, type)
assert.ok(find({ beds: '4+ BHK' }).every((l) => l.beds >= 4))
assert.equal(find({ type: 'Plot', beds: '2 BHK' }).length, 0)
assert.ok(sortLots(LOTS, 'Lowest price')[0].pinned)
assert.equal(new Set(LOTS.map((l) => l.img)).size, LOTS.length)
for (const l of LOTS) {
  assert.ok(existsSync(new URL(`../public/img/${l.img}.webp`, import.meta.url)), l.img)
  assert.ok(l.near.length === 3 && (l.deal === 'Rent') === !!l.deposit && (l.cond === 'New') === (l.type === 'Plot' ? l.cond === 'New' : !l.age), l.id)
  assert.ok(l.deal !== 'Buy' || l.approval, l.id)
}
assert.equal(money(385e5), '₹3.85 crore')
assert.equal(money(46e5), '₹46 lakh')
assert.equal(price(LOTS[2]), '₹32,000 a month')
assert.equal(landArea(5400), '5,400 sq ft (2.25 grounds)')
console.log('ok')
