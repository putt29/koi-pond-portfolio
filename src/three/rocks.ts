import { waterFrag } from './shaders'

// Mengganti batu datar di shader air dengan batu berelief. Posisi sel batu tetap sama.
const stone = `vec3 r=cell((vP+(vec2(fb(vP/24.),fb(vP/24.+5.))-.5)*26.)/95.+3.);
 float rad=.4+r.z*.19,show=smoothstep(.46,.52,edge)*step(.35,r.z);
 float m=smoothstep(rad,rad-.035,r.x)*show;
 float H=sqrt(max(1.-r.x*r.x/(rad*rad),0.))*30.+fb(vP/10.)*9.+n(vP/3.5)*2.;
 vec3 N=normalize(vec3(-dFdx(H),-dFdy(H),.8)),L=normalize(vec3(-.5,.6,.62));
 float dif=max(dot(N,L),0.),spec=pow(max(reflect(-L,N).z,0.),22.);
 vec3 rc=mix(vec3(.42,.45,.47),vec3(.5,.43,.35),step(.68,r.z))*(.65+.7*fb(vP/6.))*(.3+.95*dif)*(.55+.45*smoothstep(0.,.18,rad-r.x))+spec*.5;
 col*=1.-.4*smoothstep(rad+.16,rad,r.x)*(1.-m)*show;
 col=mix(col,mix(rc,water,.14),m);`

export const waterFragRocks = waterFrag.replace(/vec3 r=cell\(vP\/95\.\+3\.\);[\s\S]*?,rock\);/, stone)
