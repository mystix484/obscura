import {strict as assert} from 'node:assert'
import {count,order,defaults,steps} from './lib/reveal.ts'
assert.equal(new Set(order).size,16384)
defaults.levels.forEach((v,i)=>assert.equal(count(v),Math.floor(16384*steps[i]/100)))
assert.equal(count(8750),3686)
let high=0,n=0
for(const v of [1500,5000,7000,5500,16000,3000,21000]){
 high=Math.max(high,v)
 assert.ok(count(high)>=n)
 n=count(high)
}
assert.equal(n,16384)
console.log('Reveal checks passed')
