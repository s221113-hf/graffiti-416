// Check the scope of the pendant-vertex claim on the path 1--2--3--4.
import assert from 'node:assert/strict'
const vertices = [1, 2, 3, 4]
const adjacent = (u,v) => Math.abs(u-v) === 1
const candidates = []
for (let mask = 0; mask < 16; mask++) {
  const S = vertices.filter((_,i) => mask & (1<<i))
  const N = vertices.filter(v => S.some(u => adjacent(u,v)))
  if (N.some(v => S.includes(v))) continue
  candidates.push({S, N, difference: S.length - N.length})
}
const best = Math.max(...candidates.map(c => c.difference))
const critical = candidates.filter(c => c.difference === best)
const size = Math.max(...critical.map(c => c.S.length))
const maximum = critical.filter(c => c.S.length === size)
assert.equal(best, 0)
assert.equal(size, 2)
assert.deepEqual(maximum.map(c => c.S), [[1,3], [1,4], [2,4]])
assert.deepEqual(maximum.at(-1).N, [1,3])
console.log(maximum)
