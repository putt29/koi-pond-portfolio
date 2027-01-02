export const koiVert = `uniform float uP,uBend;varying vec2 p;
void main(){p=position.xy;vec3 q=position;float t=clamp(.5-q.x,0.,1.);
q.y+=sin(q.x*6.5+uP)*.09*t*t+uBend*t*t*.2;
gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`

export const koiFrag = `uniform vec3 c1,c2,c3;uniform float a2,a3,sc,seed,girth,tail,metal,scales,uP,uA,shade;varying vec2 p;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return n(p)*.65+n(p*2.3+7.)*.35;}
float wd(float x){float u=clamp((x+.32)/.82,0.,1.);return girth*1.2*pow(max(sin(3.14159*pow(u,1.1)),0.),.52)*(.6+.4*u)+.02*smoothstep(-.36,-.3,x)*smoothstep(.1,-.1,x);}
// sirip kipas yang tumbuh dari badan: pangkal b, arah dir, panjang R, setengah bukaan sp
vec2 fan(vec2 q,vec2 b,float dir,float R,float sp){vec2 d=q-b;float r=length(d),an=atan(d.y,d.x)-dir;an=atan(sin(an),cos(an));
 return vec2(smoothstep(R,R-.018,r)*smoothstep(sp,sp-.16,abs(an))*(.88-.45*r/R),1.-.12*pow(abs(sin(an*16.)),8.));}
void main(){float y=abs(p.y),w=wd(p.x);
 float body=smoothstep(.006,-.004,y-w)*step(-.33,p.x);
 float flap=sin(uP*.8)*.14;
 vec2 f=fan(vec2(p.x,y),vec2(.19,wd(.19)*.75),2.3+flap,.15,.46);
 vec2 pel=fan(vec2(p.x,y),vec2(-.08,wd(-.08)*.7),2.55-flap,.085,.42);
 if(pel.x>f.x)f=pel;
 vec2 d=vec2(-.27-p.x,p.y);float r=length(d),an=atan(d.y,d.x)+sin(uP-2.)*.14*min(r*5.,1.);
 float R=(.165+.035*tail)*(.7+.3*smoothstep(0.,.5,abs(an)));
 float tm=smoothstep(R,R-.022,r)*smoothstep(.8,.6,abs(an))*(.92-.42*r/R);
 if(tm>f.x)f=vec2(tm,1.-.13*pow(abs(sin(an*12.)),8.));
 float al=max(body,f.x);if(al<.02)discard;
 if(shade>.5){gl_FragColor=vec4(0.,.1,.18,al*.27);return;}
 vec2 q=p*vec2(sc,sc*1.9)+seed;vec3 col=c1;
 if(a2>0.)col=mix(col,c2,smoothstep(-.02,.02,fb(q)-(.75-a2*.5)));
 if(a3>0.)col=mix(col,c3,smoothstep(-.02,.02,fb(q*1.7+31.)-(.75-a3*.5)));
 vec2 g=p*vec2(44.,50.);g.x+=mod(floor(g.y),2.)*.5;float sk=smoothstep(.3,.55,length(fract(g)-.5));
 if(scales>.5){col=mix(col,vec3(.83,.88,.9),sk*.55);col=mix(col,c2,smoothstep(.55,.9,y/w));}
 if(body<.5){col=mix(c1,vec3(.93,.96,.97),.5)*f.y;}
 else{float s=clamp(p.y/max(w,1e-3),-1.,1.);
  vec3 N=normalize(vec3((wd(p.x-.03)-wd(p.x+.03))*4.,s,sqrt(max(1.-s*s,0.))+.08));
  vec2 lw=vec2(-.45,.6);vec3 L=normalize(vec3(cos(uA)*lw.x+sin(uA)*lw.y,cos(uA)*lw.y-sin(uA)*lw.x,.66));
  col*=1.-sk*.07*step(p.x,.24);
  col*=.46+.7*max(dot(N,L),0.);
  col+=pow(max(reflect(-L,N).z,0.),18.)*(.3+metal*.4);
  col*=1.-.11*smoothstep(.016,0.,abs(p.x-.27+s*s*.05));
  float ridge=smoothstep(.016,0.,abs(p.y-sin(uP-1.)*.006))*smoothstep(-.17,-.05,p.x)*smoothstep(.2,.08,p.x);
  col=mix(col,col*.6+.15,ridge);}
 float eye=length(vec2(p.x-.39,y-wd(.39)*.7));
 col=mix(col,vec3(.02),smoothstep(.019,.015,eye));col+=step(length(vec2(p.x-.395,y-wd(.39)*.62)),.005);
 gl_FragColor=vec4(mix(col,vec3(.15,.6,.75),.05),al);}`
