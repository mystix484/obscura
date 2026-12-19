import {DatabaseSync} from 'node:sqlite'
import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'
import {defaults,count} from './lib/reveal.ts'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_abnormal_shriek.sql','utf8'))
globalThis.env={DB:{prepare(sql){
 const stmt=db.prepare(sql)
 let a=[]
 return {bind(...v){a=v;return this},first(){return stmt.get(...a)},run(){return {meta:stmt.run(...a)}},all(){return {results:stmt.all(...a)}}}
},batch(q){return q.map(s=>s.all())}}}
const src=stripTypeScriptTypes(readFileSync('app/api/route.ts','utf8')).replace(/import .*cloudflare:workers.*$/m,'').replace('../../lib/reveal',new URL('./lib/reveal.ts',import.meta.url)).replace('../../lib/claim',new URL('./lib/claim.ts',import.meta.url))
const {POST}=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'))
const id=crypto.randomUUID()
async function api(action,params={},owner=false){
 const r=await POST(new Request('https://example.org/api',{method:'POST',headers:{'content-type':'application/json',...(owner?{'oai-authenticated-user-id':'owner'}:{})},body:JSON.stringify({action,id,...params})}))
 return r.json()
}
assert.equal((await api('private')).error,'Owner only')
db.exec("update project set owner='owner'")
const config={...defaults,mint:'1'.repeat(32),answer:2}
let cap=10000
globalThis.fetch=async url=>Response.json(url.includes('solana.com')?{result:{value:{data:{program:'spl-token',parsed:{type:'mint',info:{isInitialized:true}}}}}}:[{baseToken:{address:config.mint},marketCap:cap}])
const d=await api('start',{round:0,config,art:'abcdef'.repeat(16384)},true)
assert.equal(d.art?.length,count(cap)*6)
assert.equal(d.config.answer,undefined)
assert.equal(d.answer,null)
assert.equal((await api('private',{},true)).art.length,98304)
cap=2000;db.exec('update project set checked=0')
assert.equal((await api('vote',{choice:0,round:1})).high,10000)
const changed=await api('vote',{choice:2,round:1})
assert.equal(changed.votes.length,1)
assert.equal(changed.votes[0].choice,2)
assert.ok(changed.events.length)
cap=20000;db.exec('update project set checked=0')
const complete=await api('vote',{choice:1,round:1})
assert.equal(complete.votes[0].choice,2)
assert.equal(complete.answer,2)
console.log('Server checks passed with SQLite and simulated external responses')
