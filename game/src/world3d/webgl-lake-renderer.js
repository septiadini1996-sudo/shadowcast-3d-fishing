const VERT = `attribute vec2 a;varying vec2 v;
void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
const FRAG = `
precision highp float;varying vec2 v;
uniform float uTime,uHour,uLight,uGust,uLean,uRain,uMist,uCover,uHue,uGhost,uSway,uSplash;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.55;for(int i=0;i<3;i++){s+=a*noise(p);p=p*2.03+vec2(17.3,9.1);a*=.52;}return s;}
float ridge(float x,float seed){return .635+sin(x*2.7+seed)*.07+sin(x*6.1+seed*1.7)*.038+sin(x*13.7+seed*2.3)*.016;}
float pineLayer(vec2 p,float base,float scale,float seed,float gap){
float x=p.x*scale+seed,id=floor(x),f=fract(x)-.5;
float h=(.03+hash(vec2(id,seed))*.052)*(58./scale);
float lean=(hash(vec2(id,seed+4.))-.5)*.1,y=p.y-base;
float trunk=step(abs(f-lean*y*4.),.025)*step(0.,y)*step(y,h*.42);
float t=clamp((y/h-.16)/.84,0.,1.);
float w=mix(.86,.045,pow(t,.78))*(.88+.12*sin(y*260.+id*9.));
w*=.9+hash(vec2(id,seed+8.))*.2;
float crown=step(abs(f-lean*t),w)*step(h*.16,y)*step(y,h);
crown*=.86+.14*sin(f*54.+y*190.+id*5.);
return max(trunk,crown)*smoothstep(gap,gap+.1,abs(p.x-.5));}
vec3 skyColor(vec3 d,vec3 sun,float dusk){float h=clamp(d.y*1.65+.18,0.,1.);
vec3 zen=mix(vec3(.22,.42,.60),vec3(.24,.25,.48),dusk),mid=mix(vec3(.58,.72,.72),vec3(.62,.42,.50),dusk),hor=mix(vec3(1.,.82,.56),vec3(1.,.68,.40),dusk);
vec3 col=mix(mix(hor,mid,smoothstep(0.,.42,h)),zen,smoothstep(.38,1.,h));
float s=max(dot(normalize(d),sun),0.);
col+=vec3(1.,.55,.22)*pow(s,5.)*.28*uLight+vec3(1.,.72,.36)*pow(s,42.)*.55*uLight+vec3(1.,.92,.72)*smoothstep(.9993,.9998,s)*1.4;
vec2 cp=vec2(d.x/max(d.y+.22,.08),d.y*3.);
float cloud=smoothstep(.52,.82,fbm(cp*vec2(1.4,3.2)+vec2(uTime*.008+uLean*.4,0.)))*smoothstep(.02,.22,d.y);
return mix(col,vec3(1.,.78,.58),cloud*(.24+uLight*.2));}
vec3 shoreColor(vec2 p,vec3 sun,float dusk,float reflected){
vec3 d=normalize(vec3((p.x-.5)*1.6,(p.y-.606)*1.05,1.));
vec3 col=skyColor(d,sun,dusk);
float farR=ridge(p.x,1.7),nearR=ridge(p.x,4.9)-.035;
vec3 farC=mix(vec3(.36,.44,.50),vec3(.40,.32,.44),dusk);
vec3 nearC=mix(vec3(.20,.31,.34),vec3(.24,.23,.34),dusk);
col=mix(col,farC,smoothstep(farR+.004,farR-.004,p.y));
col=mix(col,nearC,smoothstep(nearR+.004,nearR-.004,p.y));
float haze=smoothstep(.72,.585,p.y)*(.30+uMist*.38);
col=mix(col,vec3(.98,.76,.52),haze*.42);
vec3 pineFar=vec3(.18,.30,.22),pineNear=vec3(.055,.13,.085);
float pFar=pineLayer(p,.578,95.,13.,.05);
float pMid=pineLayer(p,.572,58.,29.,.10);
float pNear=pineLayer(p,.565,34.,47.,.19);
float tone=.88+noise(p*vec2(90.,18.))*.24;
if(reflected<.5)col=mix(col,pineFar*tone,pFar*(.48+uCover*.25));
col=mix(col,pineNear*1.35*tone,pMid*(.72+uCover*.2));
col=mix(col,pineNear*tone,pNear*(.88+uCover*.12));
float rim=max(pNear,pMid*.72)*smoothstep(.42,.96,p.x)*uLight;
col+=vec3(1.,.58,.28)*rim*.16;
float shore=smoothstep(.590,.578,p.y)*smoothstep(.548,.572,p.y);
col=mix(col,vec3(.10,.20,.13),shore*.72);
if(reflected>.5){col=mix(col,vec3(.16,.38,.48),.30);
col=mix(col,vec3(.98,.72,.44),.13);}
return col;}
float waveHeight(vec2 p){float t=uTime*(.55+uGust*.8);
return sin(p.x*1.35+p.y*2.1+t)*.035+sin(p.x*-2.4+p.y*3.7-t*1.25)*.022+sin(p.x*5.2-p.y*6.4+t*1.7)*.010;}
vec3 waterNormal(vec2 p){float e=.055,h=waveHeight(p);
float hx=waveHeight(p+vec2(e,0.)),hz=waveHeight(p+vec2(0.,e));
float k=.038*(.72+uGust*1.1)/e;return normalize(vec3((h-hx)*k,1.,(h-hz)*k));}
float segDist(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;
return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));}
void main(){
vec2 p=v;float dusk=clamp((uHour-13.)/5.,0.,1.);
float sunX=(120.+(uHour-7.)*62.)/1024.;
float sunY=1.-(232.-sin((uHour-7.)/11.*3.14159)*122.)/640.;
vec3 sun=normalize(vec3((sunX-.5)*1.6,(sunY-.606)*1.05,1.));
vec3 ro=vec3(uSway,2.15,0.);
vec3 rd=normalize(vec3((p.x-.5)*1.6,(p.y-.606)*1.05,1.));
vec3 col;
if(rd.y>=-.012){col=shoreColor(p,sun,dusk,0.);}
else{
float dist=-ro.y/rd.y;vec3 hit=ro+rd*dist;vec2 wp=hit.xz;
vec3 n=waterNormal(wp),viewDir=normalize(ro-hit);
float fres=mix(.18,.92,pow(1.-max(dot(viewDir,n),0.),3.));
vec3 refl=reflect(rd,n);refl.y=abs(refl.y);
vec2 rp=vec2(.5+refl.x/max(refl.z,.001)/1.6,
.606+refl.y/max(refl.z,.001)/1.05);
rp.x+=(noise(wp*1.7+uTime*.08)-.5)*.035;
rp.y+=(noise(wp*2.3-uTime*.06)-.5)*.018;
vec3 reflected=shoreColor(clamp(rp,vec2(0),vec2(1)),sun,dusk,1.);
vec3 deep=mix(vec3(.012,.16,.22),vec3(.018,.12,.21),dusk);
vec3 shallow=mix(vec3(.08,.36,.38),vec3(.16,.28,.36),dusk);
float dm=clamp(1.-exp(-dist*.055),0.,1.);
vec3 body=mix(deep,shallow,dm*.62);
body=mix(body,vec3(.98,.68,.38),smoothstep(45.,110.,dist)*.20);
col=mix(body,reflected,fres*(.88+uLight*.10));
vec3 halfDir=normalize(sun+viewDir);
float spec=pow(max(dot(n,halfDir),0.),180.);
float road=exp(-pow((hit.x-(sunX-.5)*dist*1.15-uLean*dist*.08)
/(2.+dist*.16),2.));
col+=vec3(1.,.62,.28)*spec*(.75+road*1.45)*uLight;
float phase=wp.y*7.5-uTime*(.7+uGust)+noise(wp*1.3)*2.2;
float ripple=smoothstep(.96,1.,sin(phase)*.5+.5);
ripple*=smoothstep(90.,18.,dist)*(.055+uGust*.10);
col+=vec3(.75,.88,.86)*ripple;
float ringD=length((wp-vec2(2.16,16.15))*vec2(.55,1.));
float ringBand=smoothstep(.16,.02,abs(ringD-(0.5+uSplash*2.6)));
float lureD=length((wp-vec2(-.4,10.1))*vec2(.7,1.));
float lureBand=smoothstep(.13,.02,abs(lureD-(0.35+uSplash*1.7)));
col+=vec3(.82,.94,.92)*(ringBand*.16+lureBand*.10)*(1.-uSplash);
float shadow=smoothstep(.72,.08,segDist(wp,vec2(-.4,10.1),vec2(2.16,16.15)))*.20;
col*=1.-shadow;
vec2 gp=(wp-vec2(2.45,15.2))/vec2(2.7,.62);
float ghost=smoothstep(1.,.72,length(gp));
vec2 tp=(wp-vec2(-.15,15.2))/vec2(.75,.78);
ghost=max(ghost,smoothstep(1.,.65,length(tp))*step(wp.x,.55)*.72)*uGhost;
col=mix(col,vec3(.015,.07,.09),ghost*.42);
float fog=1.-exp(-dist*(.010+uMist*.018));
col=mix(col,vec3(.96,.72,.48),fog*(.34+uMist*.34));
col*=1.-smoothstep(.34,0.,p.y)*.34;
}
float vig=smoothstep(.92,.28,distance(p,vec2(.5,.48)));
col*=mix(.78,1.04,vig);col=pow(col,vec3(.92));
gl_FragColor=vec4(col,1.);}`;
export const WEBGL_LAKE = { vertex:VERT, fragment:FRAG,
  features:['water-plane','moving-normals','sky-reflection','mountain-reflection',
    'pine-reflection','sun-road','fog','ghost-fish','canvas-fallback'] };
export function chooseLakeRenderer(hasWebGL, forcedOff){
  return Boolean(hasWebGL && !forcedOff);
}
function compile(gl, type, source){
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source); gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
    throw new Error(gl.getShaderInfoLog(shader) || 'shader compile failed');
  return shader;
}
export function createLakeRenderer(canvas, onLost){
  const forcedOff = new URLSearchParams(location.search).get('webgl') === '0';
  let gl = null;
  try {
    gl = canvas.getContext('webgl', { alpha:false, antialias:true, depth:false,
      stencil:false, preserveDrawingBuffer:true, powerPreference:'high-performance' })
      || canvas.getContext('experimental-webgl');
  } catch (error) { gl = null; }
  const api = { active:false, frames:0, context:gl ? 'webgl' : 'none',
    error:'', draw(){ return false; }, resize(){} };
  if (!chooseLakeRenderer(Boolean(gl), forcedOff)){
    api.error = forcedOff ? 'forced-off' : 'webgl-unavailable';
    return api;
  }
  try {
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw new Error(gl.getProgramInfoLog(program) || 'program link failed');
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const names = ['uTime','uHour','uLight','uGust','uLean','uRain',
      'uMist','uCover','uHue','uGhost','uSway','uSplash'];
    const u = names.map(name => gl.getUniformLocation(program, name));
    const attrib = gl.getAttribLocation(program, 'a');
    api.resize = () => {
      const width = 768, height = 480;
      if (canvas.width !== width || canvas.height !== height){
        canvas.width = width; canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    api.draw = (state, moment) => {
      if (!api.active) return false;
      api.resize(); gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(attrib);
      gl.vertexAttribPointer(attrib, 2, gl.FLOAT, false, 0, 0);
      const w = state.weather || {};
      const values = [state.time || 0,
        state.hour + (state.minute || 0) / 60, w.light ?? .82,
        w.gust ?? .08, w.lean || 0, w.rain || 0, w.mist || 0,
        state.spot?.cover ?? .45, state.spot?.hue ?? 120,
        moment === 'fight' && state.pending ? 1 : .22,
        Math.sin((state.time || 0) * .6) * .035,
        Math.min(Math.max(((state.time || 0)
          - (moment === 'fight' ? state.fightAt : state.castAt)) % 2.8, 0) / 2.8, 1)];
      values.forEach((value, i) => gl.uniform1f(u[i], value));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      api.frames += 1; return true;
    };
    canvas.addEventListener('webglcontextlost', event => {
      event.preventDefault(); api.active = false; api.error = 'context-lost';
      if (onLost) onLost();
    });
    api.active = true; api.resize(); return api;
  } catch (error) {
    api.active = false;
    api.error = String(error?.message || error);
    return api;
  }
}
