// Ashima / Stefan Gustavson 3D simplex noise (MIT)
const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

export const orbVertex = /* glsl */ `
uniform float uTime;
uniform float uVelocity;
uniform vec4 uShape; // weights: blob, neural, faceted, flow
uniform vec2 uMouse;
varying vec3 vNormal;
varying vec3 vView;
varying float vDisp;
varying vec3 vPos;
${noise}

float field(vec3 p){
  float t = uTime * 0.25;
  float blob   = snoise(p * 1.1 + t) * 0.32;
  float neural = (1.0 - abs(snoise(p * 2.0 + t * 1.4))) * 0.3 - 0.1;
  float facet  = floor(snoise(p * 1.4 + t * 0.6) * 5.0) / 5.0 * 0.34;
  float flow   = sin(p.y * 9.0 + snoise(p * 1.2 + t) * 3.0 + uTime) * 0.07 + snoise(p * 0.8 + t) * 0.18;
  return dot(uShape, vec4(blob, neural, facet, flow));
}

void main(){
  vec3 p = position;
  vec3 n = normalize(position);
  float d = field(n + vec3(uMouse * 0.15, 0.0)) * (1.0 + uVelocity * 1.5);
  vec3 displaced = p + n * d;

  // recompute normal with neighbours
  vec3 tangent = normalize(cross(n, vec3(0.0, 1.0, 0.0001)));
  vec3 bitangent = normalize(cross(n, tangent));
  float e = 0.01;
  vec3 n1 = normalize(n + tangent * e);
  vec3 n2 = normalize(n + bitangent * e);
  vec3 p1 = n1 * length(p) + n1 * field(n1 + vec3(uMouse * 0.15, 0.0)) * (1.0 + uVelocity * 1.5);
  vec3 p2 = n2 * length(p) + n2 * field(n2 + vec3(uMouse * 0.15, 0.0)) * (1.0 + uVelocity * 1.5);
  vec3 nn = normalize(cross(p1 - displaced, p2 - displaced));
  if (dot(nn, n) < 0.0) nn = -nn;

  vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
  vNormal = normalize(normalMatrix * nn);
  vView = normalize(-mv.xyz);
  vDisp = d;
  vPos = displaced;
  gl_Position = projectionMatrix * mv;
}
`;

export const orbFragment = /* glsl */ `
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec3 vNormal;
varying vec3 vView;
varying float vDisp;
varying vec3 vPos;

vec3 iridescence(float t){
  return 0.5 + 0.5 * cos(6.28318 * (vec3(1.0) * t + vec3(0.0, 0.33, 0.67)));
}

void main(){
  vec3 n = normalize(vNormal);
  float fres = pow(1.0 - max(dot(n, vView), 0.0), 2.2);
  vec3 light = normalize(vec3(-0.6, 0.8, 0.6));
  float diff = max(dot(n, light), 0.0);
  float spec = pow(max(dot(reflect(-light, n), vView), 0.0), 40.0);

  float band = smoothstep(-0.2, 0.35, vDisp);
  vec3 base = mix(uColorA, uColorB, band);
  vec3 col = base * (0.25 + 0.75 * diff);
  col += iridescence(fres * 0.8 + vDisp * 1.5 + uTime * 0.05) * fres * 0.55;
  col += spec * 0.6;
  // fine contour lines, a nod to topographic data plots
  float lines = smoothstep(0.92, 1.0, abs(sin(vPos.y * 38.0 + vDisp * 30.0)));
  col += lines * 0.06 * uColorB;
  gl_FragColor = vec4(col, 1.0);
}
`;

export const pointsVertex = /* glsl */ `
uniform float uTime;
uniform float uScroll;
uniform float uPixelRatio;
attribute float aScale;
attribute float aSeed;
varying float vAlpha;
void main(){
  vec3 p = position;
  p.y += mod(uTime * 0.05 * aSeed + uScroll * 6.0 * aSeed, 12.0) - 6.0;
  p.x += sin(uTime * 0.3 + aSeed * 10.0) * 0.15;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aScale * 22.0 * uPixelRatio / -mv.z;
  vAlpha = smoothstep(6.0, 3.0, abs(p.y)) * (0.35 + 0.65 * aSeed);
}
`;

export const pointsFragment = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(uColor, a * vAlpha);
}
`;

// Data rings: points travelling along tilted orbits around the orb
export const ringVertex = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
uniform float uSpeed;
attribute float aAngle;
attribute float aRadius;
attribute float aRing;
attribute float aSize;
varying float vAlpha;
mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,-s,0.,s,c);}
mat3 rotZ(float a){float c=cos(a),s=sin(a);return mat3(c,-s,0.,s,c,0.,0.,0.,1.);}
void main(){
  float dir = mod(aRing, 2.0) < 1.0 ? 1.0 : -1.0;
  float a = aAngle + uTime * (0.12 + aRing * 0.05) * dir * uSpeed;
  vec3 p = vec3(cos(a) * aRadius, 0.0, sin(a) * aRadius);
  p.y += sin(a * 3.0 + aRing) * 0.04;
  p = rotZ(0.35 + aRing * 0.5) * rotX(1.1 + aRing * 0.7) * p;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * 18.0 * uPixelRatio / -mv.z;
  // brighter heads travelling round each ring
  float head = pow(fract(aAngle / 6.28318 * 3.0 - uTime * 0.08), 6.0);
  vAlpha = 0.25 + head * 1.5;
}
`;

export const ringFragment = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.05, d);
  gl_FragColor = vec4(uColor * (1.0 + vAlpha), a * vAlpha);
}
`;
