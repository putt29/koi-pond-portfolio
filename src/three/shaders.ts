const noise = `
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return n(p)*.65+n(p*2.3+7.)*.35;}`
export const waterVert = `varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
export const waterFrag = `uniform float uT,uD;uniform vec2 uS;uniform vec4 uR[8];varying vec2 vP;${noise}
vec3 cell(vec2 p){vec2 i=floor(p),f=fract(p);float a=8.,b=8.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(h(i+g),h(i+g+31.));float d=length(g+o-f);if(d<a){b=a;a=d;id=h(i+g+9.);}else b=min(b,d);}return vec3(a,b-a,id);}
void main(){
 vec2 off=vec2(n(vP*.012+uT*.35),n(vP*.012-uT*.3+9.))*14.-7.;float crest=0.;
 for(int i=0;i<8;i++){float age=uT-uR[i].z;if(age<0.||age>3.)continue;vec2 d=vP-uR[i].xy;float l=length(d)+.001,x=l-age*190.;float w=sin(x*.09)*exp(-x*x*.0006)*(1.-age/3.)*uR[i].w;off+=d/l*w*16.;crest+=w;}
 vec2 p=vP+off;vec3 c=cell(p/38.);
 float depth=clamp(fb(vP/uS.y*1.8+4.)+uD*.65-.55,0.,1.);
 vec3 water=mix(vec3(.302,.784,.769),vec3(.153,.624,.757),smoothstep(0.,.3,depth));
 water=mix(water,vec3(.086,.486,.659),smoothstep(.25,.6,depth));
 water=mix(water,vec3(.039,.255,.408),smoothstep(.6,1.,depth));
 vec3 bed=mix(vec3(.3,.5,.55),vec3(.74,.82,.79),c.z)*(.65+.35*smoothstep(0.,.25,c.y))*(1.12-c.x*.4);
 vec3 col=mix(bed,water,.6+depth*.3);
 vec2 q=p/85.+vec2(fb(p/120.+uT*.12),fb(p/120.-uT*.1));
 float ca=pow(1.-abs(n(q*1.6+uT*.18)-n(q*1.9-uT*.15)),9.);
 col+=vec3(.78,.953,.937)*(ca*(.45-depth*.2)+max(crest,0.)*.25+pow(n(vP*.02+off*.08+uT*.2),10.)*.35);
 vec2 uv=vP/uS;float edge=max(abs(uv.x),abs(uv.y))+(fb(vP/90.)-.5)*.22;
 vec3 r=cell(vP/95.+3.);float rock=smoothstep(.46,.52,edge)*smoothstep(.62,.45,r.x)*step(.35,r.z);
 col=mix(col,mix(vec3(.2,.31,.35),vec3(.62,.68,.67),r.z*(1.-r.x))+n(vP/6.)*.06,rock);
 for(int i=0;i<5;i++){float k=float(i);vec2 o=vec2(k<2.?-.43:.42,(h(vec2(k,2.))-.5)*.8)*uS+vec2(sin(uT*.5+k),cos(uT*.4+k))*5.;
  vec2 d=vP-o;float a=atan(d.y,d.x)+k*2.,s=28.+h(vec2(k))*30.;float l=length(d);
  float m=smoothstep(s+1.5,s-1.5,l)*step(.22,abs(atan(sin(a),cos(a))));
  col*=1.-.22*smoothstep(s+9.,s-4.,length(d+vec2(-10,14)))*(1.-m);
  vec3 leaf=mix(vec3(.17,.43,.25),vec3(.47,.68,.32),l/s)+.07*pow(abs(cos(a*7.)),20.)+n(vP/4.)*.04;
  col=mix(col,leaf,m);}
 gl_FragColor=vec4(col*(1.-dot(uv,uv)*.22),1.);}`
export const koiVert = `uniform float uP,uL;varying vec2 p;void main(){p=position.xy;vec3 q=position;float t=.5-q.x;q.y+=sin(q.x*7.+uP)*.075*t*sqrt(t);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`
export const koiFrag = `uniform vec3 c1,c2,c3;uniform float a2,a3,sc,seed,girth,tail,metal,scales,uP,shade;varying vec2 p;${noise}
void main(){float u=clamp((p.x+.32)/.82,0.,1.),y=abs(p.y);
 float w=girth*pow(max(sin(3.14159*u),0.),.6)*(.5+.5*u)+.018*step(-.33,p.x)*step(p.x,0.);
 float body=smoothstep(.006,-.004,y-w)*step(-.33,p.x);
 float t=(-.29-p.x)/(.14+.06*tail),tw=.025+t*.15*tail;
 float fin=step(0.,t)*step(y,tw)*step(t,.72+.55*y/tw);
 vec2 f=vec2(p.x-.12+y*.5,y-girth-.035-.012*sin(uP*.7));fin=max(fin,step(length(f*vec2(13.,24.)),1.));
 float al=max(body,fin*.7);if(al<.02)discard;
 if(shade>.5){gl_FragColor=vec4(0.,.1,.18,al*.25);return;}
 vec2 q=p*vec2(sc,sc*1.9)+seed;vec3 col=c1;
 if(a2>0.)col=mix(col,c2,smoothstep(-.02,.02,fb(q)-(.75-a2*.5)));
 if(a3>0.)col=mix(col,c3,smoothstep(-.02,.02,fb(q*1.7+31.)-(.75-a3*.5)));
 if(scales>.5){vec2 g=p*vec2(42.,48.);g.x+=mod(floor(g.y),2.)*.5;col=mix(col,vec3(.83,.88,.9),smoothstep(.35,.55,length(fract(g)-.5))*.55);col=mix(col,c2,smoothstep(.55,.9,y/w));}
 if(body<.5)col=mix(col,vec3(.9,.93,.95),.18)*(.85+.15*sin(p.y*260.));
 col*=body>.5?.72+.4*sqrt(max(1.-y*y/(w*w+1e-4),0.)):1.;
 col+=metal*(pow(max(1.-abs(p.y-.02)*14.,0.),3.)*.4+step(.9,n(p*90.))*.2);
 col=mix(col,vec3(.02),step(length(vec2(p.x-.405,y-girth*.55)),.014));
 gl_FragColor=vec4(mix(col,vec3(.15,.6,.75),.05),al);}`
