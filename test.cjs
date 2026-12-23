const assert = require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const src=fs.readFileSync(process.argv[2]||'code.js','utf8')
function makeMock(failure=''){
  const log=[]
  let id=0
  const node = type=>({
    id:String(++id),
    type,children:[],data:{},x:0,y:0,width:100,height:100,
    appendChild(child){
      if(type==='FRAME' && failure==='attach'+child.type)throw Error(failure)
      if(child.parent)child.parent.children=child.parent.children.filter(n=>n!==child)
      child.parent=this
      this.children.push(child)
    },
    resize(width,height){Object.assign(this,{width,height})},
    getPluginData(key){return this.data[key]||''},
    setPluginData(key,v){this.data[key]=v},
    remove(){this.parent.children=this.parent.children.filter(n=>n!==this);this.removed=true},
    set characters(words){this.words=words;this.width=Math.max(...words.split('\n').map(l=>l.length))*this.fontSize*.56}
  })
  const page=node('PAGE')
  let active=page
  const make=type=>{let n=node(type);active.appendChild(n);return n}
  const before=make('FRAME')
  before.name='Existing';before.x=75
  page.selection=[before]
  let count=0
  return {page,get currentPage(){return active},createText:()=>make('TEXT'),createFrame:()=>make('FRAME'),
    loadFontAsync:async f=>{assert.equal(f.family,'Inter');assert.equal(f.style,'Bold');if(failure==='font')throw Error('font')
      if(failure==='switch')active=node('PAGE')
      if(failure==='race')make('FRAME').setPluginData('maestroLinkedInAdKit','1')
    },
    createNodeFromSvg(svg){
      if(++count===2&&failure==='SVG')throw Error('SVG')
      assert(!svg.includes('<text'));assert(svg.includes('Journey'));assert(svg.includes('<path'))
      const n=make('SVG');n.svg=svg;return n
    },viewport:{scrollAndZoomIntoView:()=>{if(failure==="zoom")throw Error("zoom")}},log,closePlugin:msg=>log.push(msg)}
}
async function run(){
  const figma=makeMock()
  await vm.runInNewContext(src,{figma})
  const page=figma.currentPage
  const [old,...newNodes]=page.children
  assert.equal(old.name,'Existing')
  assert.equal(newNodes.length,4)
  assert.equal(page.selection.length,3)
  const sizes=[[1200,628],[1200,1200],[720,900]]
  for(const [i,n]of page.selection.entries()){
    assert.deepEqual([n.width,n.height],sizes[i])
    assert(n.x>old.x+old.width)
    assert.equal(n.exportSettings[0].format,'PNG')
    const [art,brand,headline,cta]=n.children
    assert.equal(art.type,'SVG')
    assert.equal(brand.words,'Maestro')
    assert.equal(headline.words.replace(/\n/g,' '),'Which ads booked sales meetings?')
    assert.equal(cta.words,'See the campaign report  →')
    assert([brand,headline,cta].every(x=>x.type==='TEXT'))
  }
  const links=newNodes[3].children.filter(n=>n.hyperlink).map(n=>n.hyperlink.value)
  assert.deepEqual(links,['https://maestrogtm.com/linkedin-ad-mockup/','https://timkeeeeeen.github.io/maestro-ad-copy-check/'])
  await vm.runInNewContext(src,{figma})
  assert.equal(page.children.length,5)
  assert.match(figma.log[1],/already has/)
  for(const failure of ['font','SVG']){
    const f=makeMock(failure)
    await vm.runInNewContext(src,{figma:f})
    assert.equal(f.currentPage.children.length,1)
    assert.equal(f.currentPage.children[0].name,'Existing')
    assert.match(f.log[0],/Import failed/)
  }
  const regression={}
  for(const failure of ['switch','race','attachTEXT','attachSVG','zoom']){
    const f=makeMock(failure)
    await vm.runInNewContext(src,{figma:f})
    const expected=failure==='race'?2:1
    const status=failure==='race'?/already has/:failure==='switch'?/Page changed/:/Import failed/
    const pass=f.page.children.length===expected && f.page.selection.length===1 &&
        f.page.selection[0]===f.page.children[0] && status.test(f.log[0]) &&
        (failure!=='switch'||f.currentPage.children.length===0) &&
        (failure!=='race'||f.page.children[1].getPluginData('maestroLinkedInAdKit')==='1')
    regression[failure]={pass,originalPageNodes:f.page.children.length,currentPageNodes:f.currentPage.children.length,selected:f.page.selection.length}
  }
  if(Object.values(regression).some(r=>!r.pass))process.exitCode=1
  console.log(JSON.stringify({regression,host:'local mocked plugin API',sizes,textLayers:9,links,repeatImport:'blocked on same page',failureTests:['missing font','second SVG import error'],nativeFigmaTest:false},null,2))
}
run().catch(e=>{console.error(e);process.exitCode=1})
