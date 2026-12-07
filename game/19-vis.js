// رسومات الأسئلة المصورة: أعلام، قمصان، خرائط (SVG مدمج، بدون صور خارجية)
function starPts(cx,cy,r,n=5,rot=-90,ratio=.382){let p=[];for(let i=0;i<n*2;i++){const a=(rot+i*180/n)*Math.PI/180,rr=i%2?r*ratio:r;p.push((cx+rr*Math.cos(a)).toFixed(1)+','+(cy+rr*Math.sin(a)).toFixed(1))}return p.join(' ')}
const R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const crescent=(cx,cy,r,col,bg,off=r*.28,dir=1)=>C(cx,cy,r,col)+C(cx+off*dir,cy,r*.8,bg);
const FLAGS={
jordan:()=>R(0,0,90,20,'#000')+R(0,20,90,20,'#fff')+R(0,40,90,20,'#007a3d')+`<polygon points="0,0 45,30 0,60" fill="#ce1126"/><polygon points="${starPts(14,30,6,7,-90,.45)}" fill="#fff"/>`,
palestine:()=>R(0,0,90,20,'#000')+R(0,20,90,20,'#fff')+R(0,40,90,20,'#007a3d')+`<polygon points="0,0 45,30 0,60" fill="#ce1126"/>`,
japan:()=>R(0,0,90,60,'#fff')+C(45,30,18,'#bc002d'),
france:()=>R(0,0,30,60,'#0055a4')+R(30,0,30,60,'#fff')+R(60,0,30,60,'#ef4135'),
italy:()=>R(0,0,30,60,'#009246')+R(30,0,30,60,'#fff')+R(60,0,30,60,'#ce2b37'),
germany:()=>R(0,0,90,20,'#000')+R(0,20,90,20,'#dd0000')+R(0,40,90,20,'#ffce00'),
sweden:()=>R(0,0,90,60,'#006aa7')+R(24,0,11,60,'#fecc00')+R(0,25,90,11,'#fecc00'),
turkey:()=>R(0,0,90,60,'#e30a17')+crescent(34,30,15,'#fff','#e30a17',4)+`<polygon points="${starPts(52,30,7,5,0)}" fill="#fff"/>`,
morocco:()=>R(0,0,90,60,'#c1272d')+`<polygon points="${[0,2,4,1,3].map(i=>{const a=(-90+i*72)*Math.PI/180;return (45+14*Math.cos(a)).toFixed(1)+','+(31+14*Math.sin(a)).toFixed(1)}).join(' ')}" fill="none" stroke="#006233" stroke-width="2.4"/>`,
algeria:()=>R(0,0,45,60,'#006233')+R(45,0,45,60,'#fff')+crescent(45,30,15,'#d21034','#fff',-3.5,-1).replace('#fff"/>','#fff"/>')+`<polygon points="${starPts(47,30,6.5,5,-70)}" fill="#d21034"/>`,
tunisia:()=>R(0,0,90,60,'#e70013')+C(45,30,16,'#fff')+crescent(45,30,12,'#e70013','#fff',0)+C(46.5,30,9.5,'#fff').replace('fill="#fff"','fill="#fff"')+`<polygon points="${starPts(46,30,6,5,-90)}" fill="#e70013"/>`,
switzerland:()=>R(0,0,90,60,'#d52b1e')+R(38,12,14,36,'#fff')+R(27,23,36,14,'#fff'),
brazil:()=>R(0,0,90,60,'#009739')+`<polygon points="45,6 83,30 45,54 7,30" fill="#fedd00"/>`+C(45,30,14,'#012169')+`<path d="M32 27q13-4 26 4" stroke="#fff" stroke-width="2" fill="none"/>`,
qatar:()=>{let p='0,0 25,0';for(let i=0;i<9;i++){const y=i*60/9;p+=` 25,${y.toFixed(1)} 34,${(y+30/9).toFixed(1)} 25,${((i+1)*60/9).toFixed(1)}`}return R(0,0,90,60,'#8a1538')+`<polygon points="0,0 25,0 ${Array.from({length:9},(_,i)=>`25,${(i*60/9).toFixed(1)} 34,${(i*60/9+30/9).toFixed(1)}`).join(' ')} 25,60 0,60" fill="#fff"/>`},
kuwait:()=>R(0,0,90,20,'#007a3d')+R(0,20,90,20,'#fff')+R(0,40,90,20,'#ce1126')+`<polygon points="0,0 24,20 24,40 0,60" fill="#000"/>`,
uae:()=>R(22,0,68,20,'#00732f')+R(22,20,68,20,'#fff')+R(22,40,68,20,'#000')+R(0,0,22,60,'#ff0000'),
oman:()=>R(0,0,90,20,'#fff')+R(0,20,90,20,'#db161b')+R(0,40,90,20,'#008000')+R(0,0,24,60,'#db161b'),
spain:()=>R(0,0,90,60,'#aa151b')+R(0,15,90,30,'#f1bf00')
};
function flagSVG(k){return `<svg viewBox="0 0 90 60" class="vis flag">${FLAGS[k]()}<rect x=".5" y=".5" width="89" height="59" fill="none" stroke="#ffffff55"/></svg>`}
// قميص: main لون القميص، alt اللون الثاني، pat: solid|v|h|sleeves
function kitSVG(main,alt,pat,trim){
 let body=`<path d="M30 8L8 20l8 22 12-5v52h44V37l12 5 8-22L70 8c-3 7-9 10-20 10S33 15 30 8z" fill="${main}"/>`;
 let clip=`<clipPath id="kc"><path d="M30 8L8 20l8 22 12-5v52h44V37l12 5 8-22L70 8c-3 7-9 10-20 10S33 15 30 8z"/></clipPath>`;
 let extra='';
 if(pat==='v'){for(let x=28;x<75;x+=16)extra+=`<rect x="${x}" y="0" width="8" height="100" fill="${alt}"/>`;extra=`<g clip-path="url(#kc)">${extra}</g>`}
 if(pat==='sleeves'){extra=`<g clip-path="url(#kc)"><rect x="0" y="0" width="28" height="100" fill="${alt}"/><rect x="72" y="0" width="28" height="100" fill="${alt}"/></g>`}
 const collar=`<path d="M30 8c3 7 9 10 20 10S67 15 70 8" fill="none" stroke="${trim||alt}" stroke-width="3"/>`;
 return `<svg viewBox="0 0 100 100" class="vis kit"><defs>${clip}</defs>${body}${extra}${collar}<path d="M30 8L8 20l8 22 12-5M70 8l22 12-8 22-12-5" fill="none" stroke="${trim||'#0003'}" stroke-width="2"/></svg>`}
function mapSVG(k){const m=MAPS[k];return `<svg viewBox="${m.vb}" class="vis map"><path d="${m.d}" fill="#ffd93d" stroke="#ff8a00" stroke-width="1.2" stroke-linejoin="round"/></svg>`}
function visHTML(spec){const [t,...a]=spec.split('|');if(t==='flag')return flagSVG(a[0]);if(t==='kit')return kitSVG(a[0],a[1],a[2],a[3]);if(t==='map')return mapSVG(a[0]);return''}
