export const vertexShader = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`;

export const fragmentShader = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime, uAspect, uLow, uFit, uZoom, uPixelSize;
uniform vec2 uMouse;
const float RS = 0.1;
const float TILT = 0.28;

float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ if(float(i) >= 4.-uLow*2.) break; v+=a*noise(p); p*=2.1; a*=.5; } return v; }

vec3 stars(vec2 p){
  vec3 c = vec3(0.);
  for(int l=0;l<3;l++){
    float s = 40.+float(l)*45.;
    vec2 q = p*s + uMouse*float(l+1)*1.5 + float(l)*17.;
    vec2 id = floor(q), g = fract(q)-.5;
    float h = hash(id+float(l));
    float d = length(g-(vec2(hash(id+3.1),hash(id+7.7))-.5)*.6);
    float b = (1.-smoothstep(.015,.095,d))*step(.84,h)*(.55+.45*sin(uTime*(1.+h*3.)+h*40.));
    c += b*mix(vec3(.7,.8,1.),vec3(1.,.85,.7),hash(id+9.));
  }
  return c;
}
vec3 diskCol(float dop, float heat){
  vec3 c = mix(vec3(.75,.08,.04), vec3(1.,.5,.16), smoothstep(0.,.45,dop));
  c = mix(c, vec3(1.,.93,.75), smoothstep(.45,.85,dop));
  c = mix(c, vec3(.5,.9,1.), smoothstep(.85,1.,dop)*.6);
  return c*heat*(.35+1.5*dop*dop);
}
void main(){
  vec2 p = (vUv-.5)*vec2(uAspect,1.)*uFit/uZoom;
  vec2 m = uMouse*vec2(uAspect,1.)*.5;
  float r = length(p);
  vec2 dir = p/max(r,1e-4);

  // Point-lens mapping (source = r - tE^2/r): Einstein-ring style star distortion
  float tE = RS*1.25;
  vec2 sp = dir*(r - tE*tE/max(r,0.02));
  vec2 dm = m-sp; sp += dm*0.015/(dot(dm,dm)+0.02);
  vec3 col = stars(sp);

  float ang = atan(p.y,p.x);
  float dop = clamp(.5+p.x/max(r,.05)*.5,0.,1.);
  float dR = (r - RS*1.04)/RS;

  // Lensed far side of the disk: hugs the shadow, bright over the top, thinner underneath
  float arcw = smoothstep(-.1,.5,p.y/RS) + .45*(1.-smoothstep(-.6,.2,p.y/RS));
  float farPhase = ang*3.+uTime*.2;
  float an = fbm(vec2(r*60.+cos(farPhase)*3., sin(farPhase)*3.-uTime*.8));
  float inner = smoothstep(-.02,.05,dR);
  col += diskCol(dop, inner*arcw*(exp(-dR*1.8)*1.5 + .25*exp(-dR*.6)*smoothstep(-.1,.5,p.y/RS))*(.6+an*1.1));

  // event horizon, soft halo, two-layer photon ring
  float aa = max(uPixelSize, .0005);
  col *= smoothstep(RS-aa,RS+aa,r);
  vec3 tint = mix(vec3(1.,.5,.22),vec3(1.,.9,.72),dop);
  col += tint*.07*exp(-max(r-RS,0.)*11.)*smoothstep(RS*.98,RS*1.04,r);
  float rr = r-RS*1.02;
  float ringWidth = max(.0022, aa*1.25);
  col += tint*(exp(-pow(rr/ringWidth,2.))*2.6 + exp(-pow(rr/.012,2.))*.45);

  // main tilted accretion disk
  vec2 q = vec2(p.x,p.y/TILT);
  float rq = length(q), aq = atan(q.y,q.x);
  float band = smoothstep(.12,.17,rq)*(1.-smoothstep(.3,.52,rq));
  float diskPhase = aq*3.+uTime*(.25/(rq*rq+.05));
  float sw = fbm(vec2(rq*22.+cos(diskPhase)*3., sin(diskPhase)*3.));
  float grooves = .88+.24*noise(vec2(rq*170.+cos(aq)*.5, sin(aq)*.5));
  float heat = band*(.3+1.4*sw)*grooves*(1.+1.1*(1.-smoothstep(.14,.32,rq)));
  float dq = clamp(.5+q.x/max(rq,.05)*.5,0.,1.);
  float mask = q.y>0. ? smoothstep(RS,RS*1.08,r) : 1.;
  col = col*(1.-clamp(heat*mask,0.,1.)) + diskCol(dq,heat)*mask;

  col = 1.-exp(-col*1.4);
  gl_FragColor = vec4(col+vec3(.012,.012,.03),1.);
}`;
