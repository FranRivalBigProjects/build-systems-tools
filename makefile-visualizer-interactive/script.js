const res=document.getElementById('res');
function run(){
let txt=(document.getElementById('input').value||'').toLowerCase();
let val=document.getElementById('value').value;
let out='Analysis:\n';

if(txt.includes('cmake')) out+='- CMake project detected\n';
if(txt.includes('make')) out+='- Makefile build flow\n';
if(txt.includes('ninja')) out+='- Ninja fast build system\n';
if(txt.includes('target')) out+='- Target dependency graph\n';

if(val){
  out+='- Metric: '+val+'\n';
}

out+='- Analyze build dependencies, time, and optimization\n';

res.innerText=out;
}