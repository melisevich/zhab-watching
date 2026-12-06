import {validate} from './regions.js';
import {SPECIES} from './species.js';
export const RATE=48000, WIN=RATE*3;
let model,labels,T,loading;
export const hasModel=async()=>{try{return (await (await fetch('model/model.json',{cache:'no-cache'})).json()).ready}catch{return false}};
export const loadModel=()=>loading??=(async()=>{
 const cfg=await (await fetch('model/model.json')).json();
 const L=await import('./vendor/litert.js'); T=L.Tensor;
 await L.loadLiteRt(new URL('vendor/',location.href).href);
 [model,labels]=await Promise.all([L.loadAndCompile(new URL(cfg.file,location.href).href,{accelerator:'wasm'}),fetch(cfg.labels).then(r=>{if(!r.ok)throw Error('labels');return r.text()}).then(t=>t.trim().split(/\r?\n/).map(l=>l.split('_')[0].trim()))]);
 const n=model.getOutputDetails()[0].shape.at(-1);
 if(n!==labels.length){model=null;throw Error(`Виходів ${n}, підписів ${labels.length}`)}
})().catch(e=>{loading=null;throw e});
// Вікно 3 с -> [{id, score}]. За README AnuraSearch v3 бал майже не відрізняє правильні виявлення від хибних
// (AUROC 0.582), тому його не показуємо й за ним не сортуємо: рахуємо повторення.
export async function classify(win){
 const x=new T(win,[1,WIN]);let r;
 try{r=await model.run(x);const o=await r[0].data();
  return labels.map((id,i)=>({id,score:1/(1+Math.exp(-o[i]))})).filter(d=>SPECIES[d.id]&&d.score>=.5)}
 finally{x.delete?.();r?.forEach(t=>t.delete?.())}
}
export class Tally{constructor(){this.m=new Map()}
 add(ds){for(const d of ds){const e=this.m.get(d.id)||{id:d.id,hits:0,best:0};e.hits++;e.best=Math.max(e.best,d.score);this.m.set(d.id,e)}}
 top(ob){return validate([...this.m.values()].sort((a,b)=>b.hits-a.hits).map(e=>({id:e.id,sure:e.hits>=3})),ob).slice(0,3)}}
export async function resample(x,from,to=RATE){if(from===to)return x;
 const c=new OfflineAudioContext(1,Math.round(x.length*to/from),to),b=c.createBuffer(1,x.length,from);b.copyToChannel(x,0);
 const s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start();return (await c.startRendering()).getChannelData(0)}
export async function decode(file){const c=new OfflineAudioContext(1,1,RATE),b=await c.decodeAudioData(await file.arrayBuffer());
 const o=new Float32Array(b.length);for(let k=0;k<b.numberOfChannels;k++){const d=b.getChannelData(k);for(let i=0;i<o.length;i++)o[i]+=d[i]/b.numberOfChannels}
 return resample(o,b.sampleRate)}
export class Mic{
 async start(){
  if(!navigator.mediaDevices?.getUserMedia)throw new DOMException('','NotSupportedError');
  // Телефонна обробка голосу «з'їдає» жаб, тому вимикаємо її.
  this.ctx=new AudioContext();this.ctx.resume();
  try{this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:1}});
  this.rate=this.ctx.sampleRate;this.chunks=[];this.len=0;
  const url=URL.createObjectURL(new Blob([`registerProcessor('tap',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const c=i[0][0];if(c){for(const v of c){this.b[this.n++]=v;if(this.n===2048){this.port.postMessage(this.b.slice());this.n=0}}}return true}})`],{type:'text/javascript'}));
  await this.ctx.audioWorklet.addModule(url);URL.revokeObjectURL(url);
  const src=this.ctx.createMediaStreamSource(this.stream);this.an=this.ctx.createAnalyser();this.an.fftSize=1024;this.an.smoothingTimeConstant=.3;
  const node=new AudioWorkletNode(this.ctx,'tap');node.port.onmessage=e=>{this.chunks.push(e.data);this.len+=2048};
  src.connect(this.an);src.connect(node);node.connect(this.ctx.destination);
  }catch(e){this.stop();throw e}}
 all(){const o=new Float32Array(this.len);let p=0;for(const c of this.chunks){o.set(c,p);p+=c.length}return o}
 async window(){const n=Math.ceil(this.rate*3);if(this.len<n)return null;
  const o=new Float32Array(n);let p=n;for(let i=this.chunks.length-1;i>=0&&p>0;i--){const c=this.chunks[i],k=Math.min(p,c.length);o.set(c.subarray(c.length-k),p-k);p-=k}
  const r=await resample(o,this.rate),w=new Float32Array(WIN);w.set(r.subarray(0,WIN));return w}
 stop(){this.stream?.getTracks().forEach(t=>t.stop());if(this.ctx?.state!=='closed')this.ctx?.close()}
}
export function wav(x,rate){const b=new ArrayBuffer(44+x.length*2),v=new DataView(b),s=(o,t)=>[...t].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
 s(0,'RIFF');v.setUint32(4,36+x.length*2,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,x.length*2,true);
 for(let i=0;i<x.length;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,x[i]))*32767,true);return new Blob([b],{type:'audio/wav'})}
