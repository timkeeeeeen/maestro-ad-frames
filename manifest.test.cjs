const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const prepare = require('./manifest.cjs')

function setup(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'frame-test-'))
  t.after(() => fs.rmSync(dir, {recursive:true,force:true}))
  const src=path.join(dir,'input.json'), dest=path.join(dir,'kit')
  const data={id:'1112223334445556667',editorType:['figma'],name:'Local',ui:'index.html',networkAccess:{allowedDomains:['*']}}
  fs.writeFileSync(src,JSON.stringify(data))
  return {src,dest,data}
}
test('keeps the exact string ID, copies compiled code and omits UI, source metadata and network access', t=>{
  const {src,dest,data}=setup(t)
  prepare(src,dest)
  const m=JSON.parse(fs.readFileSync(path.join(dest,'manifest.json')))
  assert.equal(m.id,data.id)
  assert.equal(m.name,'Maestro Ad Frames')
  assert.equal(m.ui,undefined)
  assert.equal(m.documentAccess,'dynamic-page')
  assert.deepEqual(m.editorType,['figma'])
  assert.deepEqual(m.networkAccess.allowedDomains,['none'])
  assert.deepEqual(fs.readFileSync(path.join(dest,m.main)),fs.readFileSync('docs/code.js'))
  assert.equal(fs.readFileSync(src,'utf8'),JSON.stringify(data))
})
test('refuses to overwrite an existing plugin',t=>{
  const {src,dest}=setup(t)
  fs.mkdirSync(dest);fs.writeFileSync(path.join(dest,'code.js'),'keep')
  assert.throws(()=>prepare(src,dest),{code:'EEXIST'})
  assert.equal(fs.readFileSync(path.join(dest,'code.js'),'utf8'),'keep')
})
for(const bad of [{id:123},{id:'1e9'},{id:'../../123'},{id:''},{editorType:['figjam']},{editorType:'figma'}]){
  test('rejects incompatible manifest '+JSON.stringify(bad),t=>{
    const {src,dest,data}=setup(t)
    fs.writeFileSync(src,JSON.stringify({...data,...bad}))
    assert.throws(()=>prepare(src,dest))
    assert(!fs.existsSync(dest))
  })
}
