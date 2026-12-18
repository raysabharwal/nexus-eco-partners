import {readFileSync,readdirSync,mkdirSync,writeFileSync,existsSync,copyFileSync} from 'node:fs';
import {extname} from 'node:path';
const mime={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',svg:'image/svg+xml',ttf:'font/ttf',jpg:'image/jpeg',png:'image/png',txt:'text/plain'};
const files={};
for(const name of ['index.html','styles.css','colors.css','script.js','nexus.svg',...readdirSync('assets').map(n=>'assets/'+n)]) {
  const type=mime[extname(name).slice(1)];
  if(type) files['/'+name]=[type,readFileSync(name,'base64')];
}
mkdirSync('dist/server',{recursive:true});
writeFileSync('dist/server/index.js',readFileSync('worker.mjs','utf8')+'\nconst files='+JSON.stringify(files)+';\n');
if(existsSync('.openai/hosting.json')){
  mkdirSync('dist/.openai',{recursive:true});
  copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
}
