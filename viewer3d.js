// Sketch N Print generic 3D product preview. Art by Dogmeat. Existing product images only.
const PRODUCTS={"snp-ao-shadow-sentinel-tee": {"name": "Shadow Sentinel \u2014 All-Over Print Tee", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/designs/mockup-shadow-sentinel-tee-placed.jpg", "type": "apparel"}, "snp-ao-shadow-sentinel-hoodie": {"name": "Shadow Sentinel \u2014 All-Over Print Hoodie", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/designs/mockup-shadow-sentinel-hoodie-placed.jpg", "type": "apparel"}, "snp-ao-eternal-embrace-tee": {"name": "Eternal Embrace \u2014 All-Over Print Tee", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/designs/mockup-eternal-embrace-tee-placed.jpg", "type": "apparel"}, "snp-ao-eternal-embrace-hoodie": {"name": "Eternal Embrace \u2014 All-Over Print Hoodie", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/designs/mockup-eternal-embrace-hoodie-placed.jpg", "type": "apparel"}, "snp-ao-moon-call-tee": {"name": "Moon Call \u2014 All-Over Print Tee", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/designs/mockup-moon-call-tee.jpg", "type": "apparel"}, "snp-ao-moon-call-hoodie": {"name": "Moon Call \u2014 All-Over Print Hoodie", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/designs/mockup-moon-call-hoodie.jpg", "type": "apparel"}, "snp-moon-call-mug": {"name": "Moon Call \u2014 Wolf Mug 15 oz", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/moon-call-mug-wrap-v2.jpg", "type": "cylinder"}, "snp-moon-call-tote": {"name": "Moon Call \u2014 All-Over Print Tote Bag", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/moon-call-square-v1.jpg", "type": "box"}, "snp-moon-call-pillow": {"name": "Moon Call \u2014 All-Over Print Pillow 18x18", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/moon-call-square-v1.jpg", "type": "box"}, "snp-shadow-sentinel-mug": {"name": "Shadow Sentinel \u2014 Mug 15 oz", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/shadow-sentinel-mug-wrap-v2.jpg", "type": "cylinder"}, "snp-shadow-sentinel-tote": {"name": "Shadow Sentinel \u2014 All-Over Print Tote Bag", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/shadow-sentinel-square-v1.jpg", "type": "box"}, "snp-shadow-sentinel-pillow": {"name": "Shadow Sentinel \u2014 All-Over Print Pillow 18x18", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/shadow-sentinel-square-v1.jpg", "type": "box"}, "snp-photo-rose-dress": {"name": "Rose Garden \u2014 All-Over Print Skater Dress", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-rose-dress-web-v1.jpg", "type": "apparel"}, "snp-photo-fog-ridge-poster": {"name": "Blue Fog Ridge \u2014 Photo Poster 8x10", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-fog-ridge-web-v1.jpg", "type": "box"}, "snp-photo-fog-ridge-card": {"name": "Blue Fog Ridge \u2014 Photo Greeting Card 5x7", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-fog-ridge-web-v1.jpg", "type": "box"}, "snp-photo-fog-ridge-magnet": {"name": "Blue Fog Ridge \u2014 Photo Magnet 4x4", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-fog-ridge-web-v1.jpg", "type": "box"}, "snp-photo-oak-sunset-poster": {"name": "Oak at Sunset \u2014 Photo Poster 8x10", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-oak-sunset-web-v1.jpg", "type": "box"}, "snp-photo-oak-sunset-card": {"name": "Oak at Sunset \u2014 Photo Greeting Card 5x7", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-oak-sunset-web-v1.jpg", "type": "box"}, "snp-photo-oak-sunset-magnet": {"name": "Oak at Sunset \u2014 Photo Magnet 4x4", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-oak-sunset-web-v1.jpg", "type": "box"}, "snp-photo-oak-sky-poster": {"name": "Oak and Evening Sky \u2014 Photo Poster 8x10", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-oak-sky-web-v1.jpg", "type": "box"}, "snp-photo-oak-sky-card": {"name": "Oak and Evening Sky \u2014 Photo Greeting Card 5x7", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-oak-sky-web-v1.jpg", "type": "box"}, "snp-photo-oak-sky-magnet": {"name": "Oak and Evening Sky \u2014 Photo Magnet 4x4", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-oak-sky-web-v1.jpg", "type": "box"}, "snp-photo-oak-field-poster": {"name": "Under the Oak \u2014 Photo Poster 8x10", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-oak-field-web-v1.jpg", "type": "box"}, "snp-photo-oak-field-card": {"name": "Under the Oak \u2014 Photo Greeting Card 5x7", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-oak-field-web-v1.jpg", "type": "box"}, "snp-photo-oak-field-magnet": {"name": "Under the Oak \u2014 Photo Magnet 4x4", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-oak-field-web-v1.jpg", "type": "box"}, "snp-photo-yellow-rose-poster": {"name": "Yellow Rose \u2014 Photo Poster 8x10", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-yellow-rose-web-v1.jpg", "type": "box"}, "snp-photo-yellow-rose-card": {"name": "Yellow Rose \u2014 Photo Greeting Card 5x7", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-yellow-rose-web-v1.jpg", "type": "box"}, "snp-photo-yellow-rose-magnet": {"name": "Yellow Rose \u2014 Photo Magnet 4x4", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-yellow-rose-web-v1.jpg", "type": "box"}, "snp-photo-red-rose-dew-poster": {"name": "Red Rose with Dew \u2014 Photo Poster 8x10", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-red-rose-dew-web-v1.jpg", "type": "box"}, "snp-photo-red-rose-dew-card": {"name": "Red Rose with Dew \u2014 Photo Greeting Card 5x7", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-red-rose-dew-web-v1.jpg", "type": "box"}, "snp-photo-red-rose-dew-magnet": {"name": "Red Rose with Dew \u2014 Photo Magnet 4x4", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-red-rose-dew-web-v1.jpg", "type": "box"}, "snp-photo-crimson-rose-poster": {"name": "Crimson Rose \u2014 Photo Poster 8x10", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-crimson-rose-web-v1.jpg", "type": "box"}, "snp-photo-crimson-rose-card": {"name": "Crimson Rose \u2014 Photo Greeting Card 5x7", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-crimson-rose-web-v1.jpg", "type": "box"}, "snp-photo-crimson-rose-magnet": {"name": "Crimson Rose \u2014 Photo Magnet 4x4", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-crimson-rose-web-v1.jpg", "type": "box"}, "snp-photo-scarlet-rose-poster": {"name": "Scarlet Rose \u2014 Photo Poster 8x10", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-scarlet-rose-web-v1.jpg", "type": "box"}, "snp-photo-scarlet-rose-card": {"name": "Scarlet Rose \u2014 Photo Greeting Card 5x7", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-scarlet-rose-web-v1.jpg", "type": "box"}, "snp-photo-scarlet-rose-magnet": {"name": "Scarlet Rose \u2014 Photo Magnet 4x4", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-scarlet-rose-web-v1.jpg", "type": "box"}, "snp-photo-golden-rose-poster": {"name": "Golden Rose \u2014 Photo Poster 8x10", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-golden-rose-web-v1.jpg", "type": "box"}, "snp-photo-golden-rose-card": {"name": "Golden Rose \u2014 Photo Greeting Card 5x7", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-golden-rose-web-v1.jpg", "type": "box"}, "snp-photo-golden-rose-magnet": {"name": "Golden Rose \u2014 Photo Magnet 4x4", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/print-files/snp-photo-golden-rose-web-v1.jpg", "type": "box"}, "snp-ao-celestial-fairy-tee": {"name": "Celestial Fairy \u2014 All-Over Print Tee", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/designs/mockup-celestial-fairy-tee-placed.jpg", "type": "apparel"}, "snp-ao-celestial-fairy-hoodie": {"name": "Celestial Fairy \u2014 All-Over Print Hoodie", "img": "https://raw.githubusercontent.com/Blueskytechnician/snp-server/main/designs/mockup-celestial-fairy-hoodie-placed.jpg", "type": "apparel"}};
const slug=new URLSearchParams(location.search).get('product')||'';
const P=PRODUCTS[slug]||Object.values(PRODUCTS)[0];
document.title=P.name+' — 3D Preview | Sketch N Print';
document.getElementById('title').textContent=P.name;
const canvas=document.getElementById('gl'),status=document.getElementById('status');
const gl=canvas.getContext('webgl');
if(!gl){status.textContent='WebGL not available on this device.';}
else{
const vs=`attribute vec3 pos;attribute vec2 uv;attribute vec3 nrm;attribute float plain;uniform mat4 mvp;uniform mat4 model;varying vec2 vUv;varying vec3 vN;varying float vP;void main(){vUv=uv;vN=mat3(model)*nrm;vP=plain;gl_Position=mvp*vec4(pos,1.0);}`;
const fs=`precision mediump float;uniform sampler2D tex;varying vec2 vUv;varying vec3 vN;varying float vP;void main(){vec3 L=normalize(vec3(.4,.6,.8));float d=.55+.45*max(dot(normalize(vN),L),0.0);vec4 c=vP>.5?vec4(.93,.93,.95,1.0):texture2D(tex,vUv);gl_FragColor=vec4(c.rgb*d,c.a);}`;
function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;}
const prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,vs));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);gl.useProgram(prog);
// geometry
let verts=[];let boundX=1.0,boundY=1.1;
function quad(a,b,c,d,n){ // two tris, uv full
 const u=[[0,1],[1,1],[1,0],[0,1],[1,0],[0,0]];[a,b,c,a,c,d].forEach((p,i)=>verts.push(...p,...u[i],...n,0));}
if(P.type==='cylinder'){
 const N=48,R=.85,H=1.05;
 for(let i=0;i<N;i++){const a1=i/N*6.283,a2=(i+1)/N*6.283;
  const p=(a,y)=>[R*Math.sin(a),y,R*Math.cos(a)],n=a=>[Math.sin(a),0,Math.cos(a)];
  const u1=i/N,u2=(i+1)/N;
  [[p(a1,H),u1,1,n(a1)],[p(a2,H),u2,1,n(a2)],[p(a2,-H),u2,0,n(a2)],[p(a1,H),u1,1,n(a1)],[p(a2,-H),u2,0,n(a2)],[p(a1,-H),u1,0,n(a1)]].forEach(v=>verts.push(...v[0],v[1],v[2],...v[3],0));}
 boundX=1.30;boundY=1.08; // mug radius+handle sweep / half-height
 // mug handle: torus loop opposite the main artwork (seam side, a=0/+z)
 const Rm=.40,Rc=R+.24,rt=.085,NT=28,NS=12;
 const hp=(t,ph)=>{const cy=Rm*Math.sin(t),cz=Rc+Rm*Math.cos(t);
   const ny=Math.sin(t),nz=Math.cos(t);
   return [[rt*Math.sin(ph),cy+rt*Math.cos(ph)*ny,cz+rt*Math.cos(ph)*nz],
           [Math.sin(ph),Math.cos(ph)*ny,Math.cos(ph)*nz]];};
 for(let i=0;i<NT;i++)for(let j=0;j<NS;j++){
  const t1=i/NT*6.283,t2=(i+1)/NT*6.283,p1=j/NS*6.283,p2=(j+1)/NS*6.283;
  [hp(t1,p1),hp(t2,p1),hp(t2,p2),hp(t1,p1),hp(t2,p2),hp(t1,p2)].forEach(v=>verts.push(...v[0],0,0,...v[1],1));}
}else{
 const w=P.type==='apparel'?1.0:.95,h=P.type==='apparel'?1.15:1.05,d=P.type==='apparel'?.16:.07;boundX=Math.hypot(w,d)+.03;boundY=Math.hypot(h,d)+.03;
 quad([-w,h,d],[w,h,d],[w,-h,d],[-w,-h,d],[0,0,1]);           // front
 quad([w,h,-d],[-w,h,-d],[-w,-h,-d],[w,-h,-d],[0,0,-1]);     // back
 quad([w,h,d],[w,h,-d],[w,-h,-d],[w,-h,d],[1,0,0]);
 quad([-w,h,-d],[-w,h,d],[-w,-h,d],[-w,-h,-d],[-1,0,0]);
 quad([-w,h,-d],[w,h,-d],[w,h,d],[-w,h,d],[0,1,0]);
 quad([-w,-h,d],[w,-h,d],[w,-h,-d],[-w,-h,-d],[0,-1,0]);
}
const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
const stride=9*4;
[['pos',3,0],['uv',2,12],['nrm',3,20],['plain',1,32]].forEach(([n,s,o])=>{const l=gl.getAttribLocation(prog,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,stride,o);});
const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([40,40,60,255]));
const img=new Image();img.crossOrigin='anonymous';
img.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);status.textContent='Drag to spin · scroll or pinch to zoom';};
img.onerror=()=>{status.textContent='Preview image failed to load.';};
img.src=P.img;
// cylinder: ry=PI puts wrap centre (main artwork, u=.5) front, handle peeking at side; others slight angle
let rx=.18,ry=P.type==='cylinder'?Math.PI-.55:-.4,zoom=1,drag=null,auto=true;
canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];auto=false;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!drag)return;ry+=(e.clientX-drag[0])*.012;rx+=(e.clientY-drag[1])*.012;rx=Math.max(-1.4,Math.min(1.4,rx));drag=[e.clientX,e.clientY];});
canvas.addEventListener('pointerup',()=>drag=null);
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.55,Math.min(1.9,zoom+e.deltaY*.0012));},{passive:false});
let pinch=0;canvas.addEventListener('touchmove',e=>{if(e.touches.length===2){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);if(pinch)zoom=Math.max(.55,Math.min(1.9,zoom-(d-pinch)*.003));pinch=d;}},{passive:true});
canvas.addEventListener('touchend',()=>pinch=0);
document.getElementById('spin').onclick=()=>auto=!auto;
function fitDist(a,usable){const t=Math.tan(.45);
 // fit product extents in both axes within canvas area above panel;
 // +depth term so nearest corner (perspective) does not crop while spinning
 return Math.max(boundY/(t*usable),boundX/(t*a))*1.08+.35;}
function mat(){const a=canvas.width/canvas.height,f=1/Math.tan(.45),n=.1,fa=60;
 const panel=document.getElementById('panel');
 const pFrac=Math.min(.38,(panel?panel.offsetHeight:0)/Math.max(innerHeight,1));
 const usable=Math.max(.55,1-pFrac);
 const dist=fitDist(a,usable)*zoom;
 const yOff=pFrac*Math.tan(.45)*dist; // centre product in area above panel
 const persp=[f/a,0,0,0,0,f,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0];
 const cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry);
 const model=[cy,0,-sy,0,sx*sy,cx,sx*cy,0,cx*sy,-sx,cx*cy,0,0,yOff,-dist,1];
 // mvp = persp * model (column-major)
 const m=new Array(16).fill(0);
 for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)m[c*4+r]+=persp[k*4+r]*model[c*4+k];
 return{m,model};}
function frame(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;gl.viewport(0,0,canvas.width,canvas.height);
 if(auto&&!drag)ry+=.008;
 gl.clearColor(.07,.07,.11,1);gl.enable(gl.DEPTH_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const{m,model}=mat();gl.uniformMatrix4fv(gl.getUniformLocation(prog,'mvp'),false,m);gl.uniformMatrix4fv(gl.getUniformLocation(prog,'model'),false,model);
 gl.drawArrays(gl.TRIANGLES,0,verts.length/9);requestAnimationFrame(frame);}
frame();
}
