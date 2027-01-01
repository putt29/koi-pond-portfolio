import { waterFrag } from './shaders'

// Mengganti batu datar di shader air dengan batu berelief. Posisi sel batu tetap sama.
const stone = `vec3 r=cell((vP+(vec2(fb(vP/24.),fb(vP/24.+5.))-.5)*22.)/95.+3.);
 float rad=.4+r.z*.19,show=smoothstep(.46,.52,edge)*step(.35,r.z);
 float m=smoothstep(rad,rad-.035,r.x)*show;
 float H=sqrt(max(1.-r.x*r.x/(rad*rad),0.))*30.+fb(vP/20.)*8.;
 vec3 N=normalize(vec3(-dFdx(H),-dFdy(H),.9)),L=normalize(vec3(-.5,.6,.62));
 float dif=max(dot(N,L),0.),spec=pow(max(reflect(-L,N).z,0.),22.);
 vec3 rc=mix(vec3(.5,.54,.56),vec3(.6,.52,.43),step(.68,r.z))*(.75+.45*fb(vP/10.))*(.45+.8*dif)*(.6+.4*smoothstep(0.,.18,rad-r.x))+spec*.35;
 col*=1.-.4*smoothstep(rad+.16,rad,r.x)*(1.-m)*show;
 col=mix(col,mix(rc,water,.12),m);`

export const waterFragRocks = waterFrag.replace(/vec3 r=cell\(vP\/95\.\+3\.\);[\s\S]*?,rock\);/, stone)
