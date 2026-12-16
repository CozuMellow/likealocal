const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {execFileSync}=require('node:child_process');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'guia-install-'));
const root=path.join(__dirname,'..');
function build(channel,origin){
 const dest=path.join(temp,channel);
 execFileSync('python3',[path.join(root,'tools/version.py'),channel,dest]);
 const read=name=>fs.readFileSync(path.join(dest,name));
 const html=read('index.html').toString(),sw=read('sw.js').toString(),m=JSON.parse(read('manifest.webmanifest'));
 const beta=channel==='beta';
 assert.equal(m.display,'standalone');
 assert.equal(m.short_name.includes('Beta'),beta);
 assert.equal(html.includes('Instalar beta'),beta);
 assert(html.includes('crossorigin="use-credentials"'));
 assert(html.includes('beforeinstallprompt')&&html.includes('appinstalled')&&html.includes('installGuide'));
 assert.equal(new URL(m.scope,origin).href,origin);
 assert.equal(new URL(m.start_url,origin).href,origin);
 for(const size of [192,512]){
  const item=m.icons.find(i=>i.sizes===size+'x'+size&&i.purpose==='any');
  assert.equal(item.src,(beta?'beta-':'icon-')+size+'.png');
  const data=read(item.src);
  assert.equal(data.readUInt32BE(16),size);
  assert.equal(data.readUInt32BE(20),size);
  assert(sw.includes(item.src));
 }
 const apple=html.match(/rel="apple-touch-icon" href="([^"]+)"/)[1];
 assert.equal(read(apple).readUInt32BE(16),180);
 assert.equal(apple.startsWith('beta-'),beta);
 return new URL(m.id,new URL(m.start_url,origin)).href;
}
try{
 assert.notEqual(build('beta','https://beta.example.org/'),build('produccion','https://example.org/likealocal/'));
 console.log('OK beta and production manifests, icons and installer');
}finally{fs.rmSync(temp,{recursive:true,force:true})}
