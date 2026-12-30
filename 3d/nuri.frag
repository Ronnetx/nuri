#version 300 es
precision highp float; precision highp int;
// Nuri: uzaklık alanıyla (SDF) modellenmiş karakter ve dükkân. Hazır model, doku ya da resim kullanılmaz.
uniform vec2 uRes; uniform int uSample; uniform float uTime;
uniform vec3 uCam, uTgt; uniform float uFov, uFocus, uAper;
uniform vec3 uHeadPos; uniform mat3 uHeadRot; uniform vec2 uLook;
uniform float uLid, uBrow, uMouth, uFrown, uBreath, uTail, uRing;
uniform vec3 uElb[2], uHand[2], uHdir[2]; uniform vec3 uPhPos; uniform mat3 uPhRot;
uniform vec4 uKok,uGuest,uKutu,uGhost; uniform mat3 uGHead; uniform vec2 uGLook; uniform float uGLid,uGMouth,uGBrow; uniform vec3 uGElb[2],uGHand[2],uGHdir[2];
out vec4 o;
const float FURH=.05;
// kimlikler
const float FUR=1.,EYE=2.,LID=3.,NOSE=4.,EAR=5.,BROW=6.,WHISK=7.,MOUTH=8.,SHIRT=10.,BUTTON=11.,PANTS=12.,SHOE=13.,SOLE=14.,PHONE=15.,LACE=16.,BELT=17.,METAL=18.,HANDLE=19.,
 FLOOR=30.,WALL=31.,WOOD=32.,PEG=33.,LAMP=34.,BULB=35.,RADIO=36.,TEAL=37.,CREAM=38.,DARK=39.,LEAF=40.,POT=41.,REDP=42.,WAINS=43.,
 SKIN=20.,HAIR=21.,JACK=22.,PYJ=23.,SLIP=24.,GHOSTM=25.,CARTON=26.,GEYE=27.,TEE=28.,GMOUTH=29.;
uint gs; uint pcg(){gs=gs*747796405u+2891336453u;uint w=((gs>>((gs>>28u)+4u))^gs)*277803737u;return (w>>22u)^w;}
float rnd(){return float(pcg())/4294967296.;}
vec3 h33(ivec3 p){uvec3 v=uvec3(p+ivec3(32768))*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return vec3(v)/4294967296.;}
float h31(ivec3 p){return h33(p).x;}
float vn(vec3 p){ivec3 i=ivec3(floor(p));vec3 f=fract(p);f=f*f*(3.-2.*f);ivec2 e=ivec2(0,1);
 return mix(mix(mix(h31(i),h31(i+e.yxx),f.x),mix(h31(i+e.xyx),h31(i+e.yyx),f.x),f.y),mix(mix(h31(i+e.xxy),h31(i+e.yxy),f.x),mix(h31(i+e.xyy),h31(i+e.yyy),f.x),f.y),f.z);}
float ridge(vec3 p){float a=1.-abs(2.*vn(p)-1.);return a*a*a;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float ell(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/max(k1,1e-4);}
float cap(vec3 p,vec3 a,vec3 b,float ra,float rb){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(ra,rb,h);}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float box2(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float cyl(vec3 p,float r,float h){vec2 d=vec2(length(p.xz)-r,abs(p.y)-h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
const vec3 E=vec3(.205,.075,.315);
vec3 nl(vec3 p){p-=uKok.xyz;p.xz=R(uKok.w)*p.xz;return p;}
vec3 nlb(vec3 d){d.xz=R(-uKok.w)*d.xz;return d;}
vec3 mis(vec3 p){p-=uGuest.xyz;p.xz=R(uGuest.w)*p.xz;return p;}
const vec3 GH=vec3(0,2.5,.04),GE=vec3(.118,.035,.232);

vec2 head(vec3 w){
 vec3 p=(w-uHeadPos)*uHeadRot; float b=length(p-vec3(0,.06,.05))-1.02; if(b>.25)return vec2(b,FUR);
 vec3 s=vec3(abs(p.x),p.yz); float sg=p.x<0.?-1.:1.;
 float d=ell(p,vec3(.54,.415,.44));
 d=smin(d,ell(p-vec3(0,.17,-.03),vec3(.40,.30,.36)),.12);
 d=smin(d,cap(s,vec3(.36,-.10,.05),vec3(.66,-.17,-.03),.15,.012),.10);
 d=smin(d,cap(s,vec3(.32,-.20,.05),vec3(.54,-.36,-.02),.13,.012),.09);
 d=smax(d,-(length(s-E)-.172),.03);
 float mz=ell(s-vec3(.082,-.135,.40),vec3(.15,.115,.145));
 mz=smin(mz,ell(p-vec3(0,-.255,.32),vec3(.145,.095,.135)),.05);
 mz=smin(mz,cap(p,vec3(0,.10,.36),vec3(0,-.03,.47),.075,.06),.08);
 d=smin(d,mz,.075);
 // ağız çizgisi ve açılan ağız
 float my=-.205-uFrown*s.x*s.x*3.2; float ln=max(length(vec2(p.y-my,(s.x>.165?s.x-.165:0.)))-.007,.36-p.z);
 ln=min(ln,max(length(vec2(p.x,p.y+.135>0.?p.y+.135:(p.y+.205<0.?p.y+.205:0.)))-.006,.36-p.z));
 d=smax(d,-ln,.014);
 float mo=ell(p-vec3(0,-.212-uMouth*.045,.50),vec3(.045+.05*uMouth,.004+.075*uMouth,.17)); 
 vec2 r=vec2(d,FUR); if(uMouth>.02){ r.x=smax(d,-mo,.012); r=U(r,vec2(max(d+.012,-mo-.006),MOUTH)); }
 // kulaklar
 vec3 q=s-vec3(.30,.27,-.03); q.xy=R(.24+.03*sg)*q.xy; vec3 qz=q*vec3(1,1,1.7);
 float ear=cap(qz,vec3(0),vec3(0,.50,-.02),.185,.012)/1.35;
 float in_=cap(qz-vec3(0,0,.105),vec3(0,.02,0),vec3(0,.43,-.02),.158,.012)/1.35;
 ear=smax(ear,-in_,.02); if(sg>0.)ear=smax(ear,-(length(q.xy-vec2(.125,.27))-.05),.015);
 r.x=smin(r.x,ear,.05);
 vec2 e2=vec2(smax(cap(qz-vec3(0,0,-.012),vec3(0),vec3(0,.46,-.02),.165,.01)/1.35,-in_-.004,.01),EAR); if(sg>0.)e2.x=max(e2.x,-(length(q.xy-vec2(.125,.27))-.055)); r=U(r,e2);
 // göz, kapak, torba
 vec3 e=s-E; r=U(r,vec2(length(e)-.158,EYE));
 float ph=uLid; vec3 N=normalize(vec3(.26,cos(ph),-sin(ph)));
 float ld=smax(length(e)-.172,-dot(e,N),.014); float lp=-.62; vec3 M=normalize(vec3(-.12,-cos(lp),sin(lp)));
 ld=min(ld,smax(length(e-vec3(0,-.004,0))-.171,-dot(e,M),.014));
 ld=smin(ld,cap(s,E+vec3(-.085,-.150,.085),E+vec3(.10,-.145,.045),.022,.02),.045); r=U(r,vec2(ld,LID));
 // kaşlar
 float by=uBrow; float br=cap(s,vec3(.075,.285+by,.385),vec3(.22,.315+by,.35),.021,.030); br=min(br,cap(s,vec3(.22,.315+by,.35),vec3(.385,.235+by*.6,.235),.030,.012)); r=U(r,vec2(br,BROW));
 // burun
 float ns=ell(p-vec3(0,-.055,.535),vec3(.062,.040,.036)); ns=smin(ns,ell(p-vec3(0,-.088,.535),vec3(.025,.03,.028)),.03); ns=smax(ns,-(length(s-vec3(.034,-.066,.572))-.011),.012); r=U(r,vec2(ns,NOSE));
 // bıyıklar
 float wh=1.; for(int i=0;i<4;i++){float f=float(i);vec3 a=vec3(.15,-.10-.028*f,.49),c=vec3(.52,-.05-.075*f,.42),z=vec3(.86,-.13-.13*f,.30); vec3 m=mix(mix(a,c,.5),mix(c,z,.5),.5); vec3 a1=mix(a,c,.5),z1=mix(c,z,.5); wh=min(wh,min(cap(s,a,mix(a1,m,.4),.0030,.0027),min(cap(s,mix(a1,m,.4),m,.0027,.0023),min(cap(s,m,mix(z1,z,.3),.0023,.0017),cap(s,mix(z1,z,.3),z,.0017,.0006)))));}
 r=U(r,vec2(wh,WHISK)); return r;}

float torso(vec3 p){p.z+=.05+.05*(p.y-1.3); vec3 q=vec3(p.x,p.y,p.z*1.22); float br=uBreath*.014;
 float d=cap(q,vec3(0,1.36,0),vec3(0,1.90,0),.345,.285+br); d=smin(d,cap(vec3(abs(q.x),q.yz),vec3(0,1.97,0),vec3(.27,1.965,0),.15,.115),.12); return d/1.12;}
vec2 body(vec3 p){
 float bb=box(p-vec3(0,1.2,0),vec3(.62,1.25,.45),.1); if(bb>.3)return vec2(bb,SHIRT);
 vec3 s=vec3(abs(p.x),p.yz); vec2 r=vec2(1e3,0);
 // boyun ve göğüs
 float nk=cap(p,vec3(0,1.9,-.07),uHeadPos+uHeadRot*vec3(0,-.2,-.05),.15,.115);
 r=U(r,vec2(nk,FUR));
 // gömlek
 float t=torso(p), sh=t; float hem=1.13+.05*cos(p.x*7.)+.03*sin(p.z*8.+1.);
 sh=min(sh, max(cap(vec3(p.x,p.y,(p.z+.03)*1.18),vec3(0,1.15,0),vec3(0,1.42,0),.415,.350)/1.12,-1.));
 sh=smax(sh,hem-p.y,.02);
 float V=max((s.x-.012)-(p.y-1.83)*.62,-p.z-.02); 
 if(sh<.12){ float w=ridge(vec3(p.x*3.2+p.y*1.6,p.y*8.+p.x*2.*sin(p.y*5.),p.z*4.))*.020+ridge(vec3(p.x*7.-p.y*5.+7.,p.y*13.,p.z*8.))*.009+ridge(vec3(p.x*17.+p.y*9.,p.y*21.,p.z*15.))*.0025; sh-=w-.013;
  float pl=max(sh-.010,abs(p.x)-.036); if(p.z>0.)sh=min(sh,pl); }
 float ch=t+.035; r=U(r,vec2(ch,FUR)); sh=smax(sh,-V,.012);
 vec2 g=vec2(sh,SHIRT);
 if(p.z>0.){float bt=1e3;for(int i=0;i<4;i++)bt=min(bt,length(p.xy-vec2(.002,1.26+.16*float(i)))-.019);g=U(g,vec2(max(sh-.021,bt),BUTTON));
  float pk=box2(p.xy-vec2(.155,1.72),vec2(.072,.085),.015); g.x=min(g.x,max(sh-.013,pk)); g.x=min(g.x,max(sh-.02,box2(p.xy-vec2(.155,1.79),vec2(.076,.018),.005)));}
 // yaka
 {vec3 c=s-vec3(.125,2.03,.165); c.xy=R(-.62)*c.xy; c.yz=R(.55)*c.yz; c.xz=R(.45)*c.xz; if(p.x>0.)c.yz=R(-.45)*c.yz; float cl=box(c,vec3(.062,.115,.011),.01); cl=max(cl,dot(c.xy,normalize(vec2(.7,-.5)))-.085);
  vec3 k=p-vec3(0,2.10,-.06); k.yz=R(-.42)*k.yz; float tr=length(vec2(length(k.xz*vec2(1,1.1))-.185,max(abs(k.y)-.045,0.)))-.02; tr=max(tr,-V); g.x=min(g.x,min(cl,tr));}
 r=U(r,g);
 // pantolon
 float lg=cap(s,vec3(.165,1.24,-.02),vec3(.225,.70,.04),.205,.170); lg=smin(lg,cap(s,vec3(.225,.70,.04),vec3(.255,.20,-.01),.170,.178),.06);
 lg=smin(lg,ell(p-vec3(0,1.22,-.02),vec3(.305,.18,.235)),.06); lg=max(lg,.135-p.y);
 if(lg<.12){float dn=smoothstep(.62,.15,p.y); lg-=ridge(vec3(p.x*4.,p.y*7.+p.x*5.,p.z*4.))*.026+dn*ridge(vec3(p.x*3.+3.,p.y*15.+sin(p.x*9.)*1.2,p.z*3.))*.040+smoothstep(.15,0.,abs(p.y-.70))*ridge(vec3(p.x*3.,p.y*14.,p.z*5.))*.022-.016;}
 float cf=max(lg-.022,abs(p.y-.20)-.052); float pn=min(lg,cf);
 vec2 zy=vec2(p.z-.045,p.y-.86); if(s.x>.2){float pc=smax(lg-.058,box2(zy,vec2(.135,.145),.03),.03);float fl=smax(lg-.078,box2(zy-vec2(0,.115),vec2(.15,.052),.012),.018);pn=min(pn,min(pc,fl));r=U(r,vec2(max(lg-.09,length(zy-vec2(0,.09))-.017),METAL));}
 r=U(r,vec2(pn,PANTS));
 // cepteki tornavida
 if(p.x>0.)r=U(r,vec2(cap(p,vec3(.44,.98,.10),vec3(.465,1.15,.11),.024,.030),HANDLE));
 // ayakkabı
 vec3 f=s-vec3(.265,0,.02); f.xz=R(.20)*f.xz; vec3 fc=vec3(f.x,f.y,f.z-clamp(f.z,-.10,.25));
 float sw=.118+.018*smoothstep(0.,.3,f.z); float so=max(length(fc.xz)-sw,abs(f.y-.038)-.038)-.006; r=U(r,vec2(so,SOLE));
 float up=smin(cap(f,vec3(0,.12,-.09),vec3(0,.105,.24),.118,.112),cap(f,vec3(0,.17,-.07),vec3(0,.20,-.02),.115,.12),.07); up=max(up,.05-f.y); r=U(r,vec2(up,SHOE));
 float lc=1e3; for(int i=0;i<3;i++){float z=.07+.062*float(i);lc=min(lc,max(abs(up-.004)-.011,max(abs(abs(f.z-z)-0.)-.012,abs(f.x)-.058)));} r=U(r,vec2(lc,LACE));
 return r;}
vec2 arm(vec3 p,int i,vec3 S,vec3 L,vec3 H,vec3 D,float ms,float mh){
 float bb=min(cap(p,S,L,.25,.25),cap(p,L,H,.28,.32)); if(bb>.2)return vec2(bb,ms);
 float sl=cap(p,S,L,.125,.108); if(sl<.1)sl-=ridge(vec3(p.x*5.,p.y*9.+p.x*4.,p.z*5.)+float(i)*9.)*.030-.012;
 vec3 A=normalize(L-S); float h=dot(p-L,A); float cu=max(length(p-L-A*h)-.137,abs(h+.02)-.062)-.008; cu=min(cu,max(length(p-L-A*h)-.146,abs(h+.045)-.018)-.008);
 vec2 r=vec2(min(sl,cu),ms); if(ms==JACK)r.x=min(sl,cap(p,L,H-D*.16,.108,.088)-.014*ridge(p*vec3(5.,9.,5.)));
 vec3 W=H-D*.09; float fa=cap(p,L,W,.078,.062); vec3 X=normalize(cross(D,abs(D.y)>.9?vec3(0,0,1):vec3(0,1,0))),Y=cross(X,D);
 vec3 q=vec3(dot(p-H,X),dot(p-H,Y),dot(p-H,D)); float pa=ell(q,vec3(.092,.062,.098)); fa=smin(fa,pa,.05);
 for(int k=0;k<4;k++){float x=(float(k)-1.5)*.044;vec3 a=vec3(x,0,.055),b=vec3(x*1.25,-.028,.145-.012*abs(float(k)-1.5)),c=vec3(x*1.2,-.085,.155);float g=min(cap(q,a,b,.030,.029),cap(q,b,c,.029,.025));fa=smin(fa,g,.012);}
 fa=smin(fa,min(cap(q,vec3(.075,0,-.01),vec3(.120,-.035,.045),.030,.028),cap(q,vec3(.120,-.035,.045),vec3(.105,-.075,.085),.028,.022)),.018);
 return U(r,vec2(fa,mh));}
float tail(vec3 p){vec3 a=vec3(-.05,1.12,-.24),b=vec3(-.75,.75+.1*uTail,-.55),c=vec3(-.98,1.55+.1*uTail,-.50),z=vec3(-.62+.22*uTail,1.95,-.48); if(length(p-vec3(-.6,1.3,-.4))>1.4)return length(p-vec3(-.6,1.3,-.4))-1.1; float d=1e3;vec3 l=a;for(int i=1;i<=7;i++){float t=float(i)/7.,u=1.-t;vec3 n=u*u*u*a+3.*u*u*t*b+3.*u*t*t*c+t*t*t*z;d=min(d,cap(p,l,n,.068,.068));l=n;}return d;}
vec2 phone(vec3 w){vec3 p=(w-uPhPos)*uPhRot; float d=box(p,vec3(.095,.185,.014),.013); return vec2(d,PHONE);}
vec2 guest(vec3 w){if(uGuest.y<-5.)return vec2(1e3,SKIN);vec3 p=mis(w);float b=box(p-vec3(0,1.45,.05),vec3(.80,1.65,.62),.1);if(b>.3)return vec2(b,JACK);
 vec2 r=vec2(1e3,SKIN);vec3 q=(p-GH)*uGHead,s=vec3(abs(q.x),q.yz);float hb=length(q-vec3(0,.05,0))-.62;
 if(hb<.2){float d=ell(q,vec3(.285,.36,.30));d=smin(d,ell(q-vec3(0,-.20,.045),vec3(.195,.175,.215)),.14);d=smin(d,ell(s-vec3(.15,-.09,.17),vec3(.10,.09,.10)),.09);
  d=smax(d,-(length(s-GE)-.090),.035);d=smin(d,cap(q,vec3(0,.05,.285),vec3(0,-.075,.350),.030,.048),.045);d=smin(d,ell(s-vec3(.040,-.085,.325),vec3(.030,.024,.034)),.02);d=smin(d,ell(s-vec3(.295,-.02,-.01),vec3(.035,.085,.060)),.02);
  float my=-.205-.35*s.x*s.x;float ln=max(length(vec2(q.y-my,max(s.x-.085,0.)))-.006,.2-q.z);d=smax(d,-ln,.012);float mo=ell(q-vec3(0,-.205-.02*uGMouth,.33),vec3(.035+.02*uGMouth,.003+.062*uGMouth,.13));
  if(uGMouth>.02){r=vec2(max(d+.010,-mo-.005),GMOUTH);d=smax(d,-mo,.010);} r=U(r,vec2(d,SKIN));
  vec3 e=s-GE;r=U(r,vec2(length(e)-.081,GEYE));vec3 N=normalize(vec3(.12,cos(uGLid),-sin(uGLid)));float ld=smax(length(e)-.092,-dot(e,N),.010);vec3 M=normalize(vec3(-.1,-cos(-.55),sin(-.55)));ld=min(ld,smax(length(e)-.0905,-dot(e,M),.010));ld=smin(ld,cap(s,GE+vec3(-.05,-.080,.052),GE+vec3(.055,-.078,.030),.012,.012),.03);r=U(r,vec2(ld,SKIN));
  r=U(r,vec2(min(cap(s,vec3(.045,.155+uGBrow,.292),vec3(.13,.175+uGBrow,.272),.017,.021),cap(s,vec3(.13,.175+uGBrow,.272),vec3(.215,.145+uGBrow,.205),.021,.010)),HAIR));
  float h=ell(q-vec3(0,.19,-.055),vec3(.345,.31,.335));if(h<.15){vec3 u=normalize(q-vec3(0,.12,-.05));vec3 c=u*4.6+vec3(vn(u*2.),vn(u*2.+3.),vn(u*2.+7.))*2.0;vec3 f=fract(c)-.5;vec3 f2=fract(c+.5)-.5;h-=.085*max(0.,.62-min(length(f),length(f2)))*1.5-.01;}h=smax(h,-ell(q-vec3(0,-.10,.36),vec3(.275,.315,.30)),.05);h=max(h,-.16-q.y);r=U(r,vec2(h*.62,HAIR));}
 r=U(r,vec2(cap(p,vec3(0,1.95,-.05),GH+uGHead*vec3(0,-.2,-.04),.125,.115),SKIN));
 vec3 c=vec3(p.x,p.y,(p.z+.03)*1.25);float t=cap(c,vec3(0,1.30,0),vec3(0,1.86,0),.345,.29);t=smin(t,cap(vec3(abs(c.x),c.yz),vec3(0,1.93,0),vec3(.29,1.90,0),.14,.115),.12);t/=1.14;t=smax(t,1.05-p.y,.02);r=U(r,vec2(t+.03,TEE));
 float j=t;if(j<.12){j-=ridge(vec3(p.x*3.+p.y*2.,p.y*6.,p.z*4.))*.024-.008;j=min(j,max(t-.02,abs(p.y-1.10)-.055));}
 float V=max(abs(p.x)-.02-(p.y-1.62)*.42,-p.z);j=smax(j,-V,.012);vec2 pk=vec2(abs(p.x)-.17,p.y-1.32);if(p.z>0.){float a=smax(t-.062,box2(pk,vec2(.115,.125),.02),.02);a=smax(a,-box(vec3(pk.x,p.y-1.45,p.z-.265),vec3(.100,.10,.022),.01),.008);j=min(j,a);}
 vec3 k=p-vec3(0,2.0,-.05);k.yz=R(-.35)*k.yz;float cr=length(vec2(length(k.xz*vec2(1,1.1))-.20,max(abs(k.y)-.06,0.)))-.024;j=min(j,max(cr,-V+.04));r=U(r,vec2(j,JACK));if(p.z>0.)r=U(r,vec2(max(t-.017,abs(p.x)-.012)+step(1.62,p.y),METAL));
 s=vec3(abs(p.x),p.yz);float lg=cap(s,vec3(.16,1.12,-.02),vec3(.19,.65,.02),.195,.165);lg=smin(lg,cap(s,vec3(.19,.65,.02),vec3(.20,.17,0),.165,.13),.06);if(lg<.1)lg-=ridge(vec3(p.x*4.,p.y*8.+p.x*4.,p.z*4.))*.022-.01;lg=max(lg,.10-p.y);r=U(r,vec2(lg,PYJ));
 vec3 f=s-vec3(.21,.075,.09);r=U(r,vec2(max(smin(ell(f,vec3(.125,.085,.22)),ell(f-vec3(0,.03,.09),vec3(.12,.10,.12)),.05),-.07-f.y),SLIP));
 r=U(r,arm(p,0,vec3(.335,1.89,-.05),uGElb[0],uGHand[0],uGHdir[0],JACK,SKIN));return U(r,arm(p,1,vec3(-.335,1.89,-.05),uGElb[1],uGHand[1],uGHdir[1],JACK,SKIN));}
vec2 kutu(vec3 w){if(uKutu.w<0.)return vec2(1e3,CARTON);vec3 p=w-uKutu.xyz;float b=box(p-vec3(0,-.25,0),vec3(.62,.75,.36),.05);if(b>.25)return vec2(b,CARTON);
 float d=max(box(p,vec3(.27,.17,.20),.008),-box(p-vec3(0,.05,0),vec3(.258,.21,.188),.004));float a=uKutu.w*2.35;vec2 v=vec2(abs(p.x)-.27,p.y-.172),e=vec2(-cos(a),sin(a));vec2 l=vec2(dot(v,e),dot(v,vec2(e.y,-e.x)));d=min(d,box(vec3(l.x-.134,l.y,p.z),vec3(.133,.007,.198),.004));
 vec2 r=vec2(d,CARTON);vec3 q=p+vec3(0,.205,0);float t=box(q,vec3(.34,.03,.27),.012);vec3 s=vec3(abs(q.x),q.y,abs(q.z));t=min(t,cap(s,vec3(.26,0,.20),vec3(.31,-.60,.24),.030,.024));return U(r,vec2(t,WOOD));}
vec2 ghost(vec3 w){if(uGhost.w<.02)return vec2(1e3,GHOSTM);vec3 p=(w-uGhost.xyz)/uGhost.w;float b=length(p-vec3(0,.5,0))-.62;if(b>.3)return vec2(b*uGhost.w,GHOSTM);p.x+=.05*sin(p.y*7.-uTime*7.)*(1.-smoothstep(.1,.6,p.y));vec3 s=vec3(abs(p.x),p.yz);
 float d=ell(p-vec3(0,.66,0),vec3(.245,.27,.20));d=smin(d,cap(p,vec3(0,.55,0),vec3(0,.02,0),.205,.022),.10);d=smin(d,cap(s,vec3(.20,.52,.04),vec3(.36,.62+.03*sin(uTime*9.),.09),.055,.045),.05);
 vec2 r=vec2(d,GHOSTM);r=U(r,vec2(ell(s-vec3(.088,.70,.178),vec3(.040,.058,.028)),DARK));r=U(r,vec2(ell(p-vec3(0,.585,.188),vec3(.036,.046,.028)),DARK));return vec2(r.x*uGhost.w*.85,r.y);}
vec2 nuri1(vec3 w){vec3 p=nl(w);float b=box(p-vec3(-.15,1.8,0),vec3(1.45,1.95,1.1),.1); if(b>.35)return vec2(b,FUR);
 vec2 r=U(head(p),body(p)); r=U(r,arm(p,0,vec3(.325,1.955,-.09),uElb[0],uHand[0],uHdir[0],SHIRT,FUR)); r=U(r,arm(p,1,vec3(-.325,1.955,-.09),uElb[1],uHand[1],uHdir[1],SHIRT,FUR)); return U(r,vec2(tail(p),FUR));}
vec2 nuri(vec3 p){vec2 r=nuri1(p); r=U(r,guest(p)); r=U(r,kutu(p)); r=U(r,ghost(p)); return U(r,phone(p));}

float radio(vec3 p,vec3 b){float d=box(p,b,.04);d=max(d,-(max(length(p.xy-vec2(-b.x*.45,0))-b.y*.62,b.z-.02-p.z)));return d;}
vec2 room(vec3 p){
 vec2 r=vec2(p.y,FLOOR); r=U(r,vec2(p.z+2.3,WALL)); r=U(r,vec2(p.x+3.1,WALL)); r=U(r,vec2(max(p.z+2.24,p.y-1.25),WAINS)); r=U(r,vec2(box(p-vec3(0,1.27,-2.22),vec3(4,.035,.06),.01),WOOD));
 // tezgâh
 vec3 q=p-vec3(-1.75,.98,-1.65); r=U(r,vec2(box(q,vec3(1.0,.05,.48),.015),WOOD)); r=U(r,vec2(box(q-vec3(0,-.5,-.04),vec3(.92,.46,.40),.02),TEAL));
 for(int i=0;i<3;i++){float x=-.6+.6*float(i);r=U(r,vec2(box(q-vec3(x,-.42,.36),vec3(.26,.33,.025),.012),WOOD));r=U(r,vec2(length(q-vec3(x+.19,-.38,.40))-.03,METAL));}
 vec3 a=q-vec3(-.15,.27,-.05); r=U(r,vec2(radio(a,vec3(.36,.21,.15)),RADIO)); r=U(r,vec2(max(length(a.xy-vec2(-.16,0))-.13,abs(a.z-.12)-.02),CREAM)); r=U(r,vec2(box(a-vec3(.14,.08,.15),vec3(.14,.055,.01),.008),CREAM)); r=U(r,vec2(length((a-vec3(.08,-.09,.16)))-.035,METAL)); r=U(r,vec2(length((a-vec3(.22,-.09,.16)))-.035,METAL)); r=U(r,vec2(cap(a,vec3(.28,.2,0),vec3(.42,.62,-.05),.008,.005),METAL));
 // çevirmeli telefon
 a=q-vec3(.58,.05,.08); float dp=smin(cap(a,vec3(-.1,.08,0),vec3(.1,.08,0),.12,.12),box(a-vec3(0,.05,0),vec3(.21,.05,.16),.04),.08); r=U(r,vec2(dp,REDP)); r=U(r,vec2(max(length(a-vec3(0,.12,.05))-.115,-(a.z-.1)),CREAM)); vec3 t=a-vec3(0,.27,0); float hs=cap(t,vec3(-.19,0,0),vec3(.19,0,0),.032,.032); hs=smin(hs,min(ell(t-vec3(-.21,-.03,0),vec3(.07,.055,.07)),ell(t-vec3(.21,-.03,0),vec3(.07,.055,.07))),.04); r=U(r,vec2(hs,REDP));
 // alet panosu
 a=p-vec3(-1.45,2.45,-2.25); r=U(r,vec2(box(a,vec3(.85,.62,.03),.01),PEG));
 for(int i=0;i<4;i++){float x=-.6+.27*float(i);vec3 b=a-vec3(x,.18,.09);r=U(r,vec2(cap(b,vec3(0,.12,0),vec3(0,-.1,0),.042,.036),i%2==0?REDP:LAMP));r=U(r,vec2(cap(b,vec3(0,-.1,0),vec3(0,-.38,0),.014,.012),METAL));}
 {vec3 b=a-vec3(.55,.05,.08);b.x=abs(b.x);r=U(r,vec2(cap(b,vec3(.01,.28,0),vec3(.045,.08,0),.03,.04),METAL));r=U(r,vec2(cap(b,vec3(.03,.06,0),vec3(.10,-.38,0),.030,.026),TEAL));}
 // raf, sağda
 a=p-vec3(1.65,2.55,-2.02); r=U(r,vec2(box(a,vec3(.95,.035,.26),.01),WOOD)); r=U(r,vec2(radio(a-vec3(-.42,.24,0),vec3(.30,.20,.15)),TEAL)); r=U(r,vec2(max(length(a.xy-vec2(-.55,.24))-.115,abs(a.z-.12)-.02),CREAM)); r=U(r,vec2(box(a-vec3(.12,.20,0),vec3(.10,.17,.08),.03),REDP)); r=U(r,vec2(cap(a,vec3(.17,.35,0),vec3(.17,.52,0),.014,.012),DARK)); r=U(r,vec2(box(a-vec3(.12,.27,.075),vec3(.07,.06,.012),.008),CREAM)); r=U(r,vec2(box(a-vec3(.56,.20,0),vec3(.22,.16,.17),.012),LAMP));
 // televizyon ve dolap, sağda
 a=p-vec3(1.85,.50,-1.75); r=U(r,vec2(box(a,vec3(.62,.50,.42),.02),TEAL)); r=U(r,vec2(box(a-vec3(0,.52,0),vec3(.68,.035,.46),.01),WOOD)); vec3 b=a-vec3(-.12,.92,.02); r=U(r,vec2(box(b,vec3(.42,.34,.28),.05),RADIO)); r=U(r,vec2(box(b-vec3(-.07,.02,.26),vec3(.27,.24,.035),.05),DARK)); r=U(r,vec2(length(b-vec3(.31,.14,.29))-.035,METAL)); r=U(r,vec2(length(b-vec3(.31,.02,.29))-.035,METAL)); r=U(r,vec2(min(cap(b,vec3(0,.34,0),vec3(-.24,.72,0),.008,.006),cap(b,vec3(0,.34,0),vec3(.24,.72,0),.008,.006)),METAL));
 // lamba
 a=p-vec3(-.98,3.62,-.95); float lr=.10+.27*clamp((.16-a.y)/.30,0.,1.); float lm=max(abs(length(a.xz)-lr)-.012,abs(a.y)-.15)*.72; r=U(r,vec2(lm,LAMP)); r=U(r,vec2(length(a-vec3(0,-.10,0))-.085,BULB)); r=U(r,vec2(max(length(a.xz)-.008,-a.y),DARK));
 // kasa ve saksı
 a=p-vec3(-1.35,.22,-.55); float cr=max(box(a,vec3(.34,.22,.26),.01),-box(a-vec3(0,.1,0),vec3(.30,.24,.22),.01)); r=U(r,vec2(cr,WOOD)); r=U(r,vec2(radio(a-vec3(-.08,.16,0),vec3(.16,.16,.10)),REDP)); r=U(r,vec2(box(a-vec3(.17,.12,.02),vec3(.07,.2,.05),.02),TEAL));
 a=p-vec3(2.35,.20,-.75); r=U(r,vec2(max(cap(a,vec3(0,-.1,0),vec3(0,.15,0),.17,.23),abs(a.y)-.20),POT)); if(length(a-vec3(0,.6,0))<.9){float lf=1e3;for(int i=0;i<7;i++){float g=float(i)*.9;vec3 c=a;c.xz=R(g)*c.xz;c-=vec3(0,.2,0);c.xy=R(-.42-.12*sin(g*3.))*c.xy;lf=min(lf,ell(c-vec3(0,.32,0),vec3(.022,.36,.062)));}r=U(r,vec2(lf*.8,LEAF));}else r=U(r,vec2(length(a-vec3(0,.6,0))-.75,LEAF));
 return r;}
vec2 map(vec3 p){return U(nuri(p),room(p));}
bool isFur(float m){return m==FUR||m==BROW||m==LID;}
float mz(vec3 q){return min(ell(vec3(abs(q.x),q.yz)-vec3(.09,-.135,.40),vec3(.15,.12,.15)),ell(q-vec3(0,-.26,.32),vec3(.16,.11,.15)));}
float furLen(vec3 p,float m){p=nl(p);if(m==BROW)return .040; if(m==LID)return .015; vec3 q=(p-uHeadPos)*uHeadRot; float l=FURH; if(length(q)<.95){vec3 s=vec3(abs(q.x),q.yz); l=mix(.028,.062,smoothstep(.25,.62,length(q-vec3(0,-.02,.42)))); l*=smoothstep(.165,.23,length(s-E)); l*=smoothstep(.045,.10,length(q-vec3(0,-.06,.54))); l=mix(.012,l,smoothstep(-.02,.10,mz(q))); float n=q.z>0.?1.:0.; l*=mix(1.,.45,smoothstep(.45,.62,q.y)); return l;}
 if(p.y<1.75)l=.036; for(int i=0;i<2;i++)l=min(l,mix(.012,.05,smoothstep(.10,.24,length(p-uHand[i])))); return l;}
vec3 comb(vec3 p){p=nl(p);vec3 q=(p-uHeadPos)*uHeadRot; if(length(q)<.95){vec3 c=q-vec3(0,-.02,.62); c.y-=.10*abs(q.x); return nlb(uHeadRot*normalize(c));} return nlb(normalize(vec3(p.x*.2,-1.,.1)));}
vec3 nrm(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*map(p+k.xyy*e).x+k.yyx*map(p+k.yyx*e).x+k.yxy*map(p+k.yxy*e).x+k.xxx*map(p+k.xxx*e).x);}
vec3 nrmN(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*nuri(p+k.xyy*e).x+k.yyx*nuri(p+k.yyx*e).x+k.yxy*nuri(p+k.yxy*e).x+k.xxx*nuri(p+k.xxx*e).x);}
struct Hit{float t,m,h;vec3 p,n,c;float id;};
Hit trace(vec3 ro,vec3 rd){Hit H;H.m=0.;H.h=1.;H.id=.5;float t=.6;
 for(int i=0;i<340;i++){vec3 p=ro+rd*t;vec2 d=map(p);
  if(isFur(d.y)&&d.x<FURH*1.3){float L=furLen(p,d.y);
   if(d.x<L){vec3 n=nrmN(p,.004);vec3 c=comb(p);c=normalize(c-n*dot(c,n)+1e-4);float h=max(d.x,0.)/L;
     vec3 q=p-n*d.x-c*(h*h*L*1.5+h*L*.35); float cl=vn(q*26.); q+=c*(cl-.5)*L*.8*h+cross(n,c)*(vn(q*34.+9.)-.5)*L*1.1*h;
     float F=d.y==BROW?120.:135.; vec3 g=q*F;ivec3 ic=ivec3(floor(g));vec3 rr=h33(ic);vec3 f=fract(g)-.5-(rr-.5)*.45; float len=.45+.55*rr.x*rr.x+.25*cl; float rad=.60*(1.-h/len);
     if(d.x<.0015||(h<len&&length(f)<rad)){H.t=t;H.m=d.y;H.p=p;H.n=n;H.c=c;H.h=h;H.id=rr.y;return H;}
     t+=max(L*.075,.0012)*(.7+.6*rnd());continue;}
   t+=max((d.x-L)*.8,.002);continue;}
  if(d.x<.0006*t*.6+.0002){H.t=t;H.m=d.y;H.p=p;H.n=nrm(p,.0012);H.c=vec3(0,1,0);return H;}
  t+=d.x*.72; if(t>14.)break;}
 H.t=14.;H.p=ro+rd*14.;H.n=-rd;H.c=vec3(0,1,0);return H;}
float shadow(vec3 ro,vec3 rd,float mx,bool rm){float t=.03+.02*rnd();for(int i=0;i<60;i++){vec3 p=ro+rd*t;vec2 d=nuri(p);if(rm){vec2 e=room(p);if(e.y!=WALL&&e.y!=LAMP&&e.y!=BULB)d=U(d,e);}if(isFur(d.y))d.x-=.012;if(d.x<.0015)return 0.;t+=max(d.x*.85,.006);if(t>mx)break;}return 1.;}
vec3 rdir(vec3 n){float a=6.28318*rnd(),z=2.*rnd()-1.,r=sqrt(max(0.,1.-z*z));return normalize(n*1.001+vec3(r*cos(a),r*sin(a),z));}
vec3 jit(vec3 l,float s){return normalize(l+s*(vec3(rnd(),rnd(),rnd())-.5));}
void material(Hit H,out vec3 a,out float ro_,out float sp,out vec3 em){float m=H.m;vec3 p=m<PHONE||(m>PHONE&&m<18.)?nl(H.p):H.p;a=vec3(.5);ro_=.6;sp=.04;em=vec3(0);
 if(m==FUR){vec3 dk=mix(vec3(.050,.046,.062),vec3(.120,.112,.140),H.id*.7+.3*vn(p*7.)),wt=mix(vec3(.62,.57,.50),vec3(.86,.82,.75),H.id);vec3 q=(p-uHeadPos)*uHeadRot;float w=0.;
   if(length(q)<.95&&q.y>-.62){w=smoothstep(.045,-.01,mz(q)+.02*(vn(q*22.)-.5)); w=max(w,smoothstep(.055,.02,abs(q.x)+max(0.,q.y-.12)*.35)*smoothstep(.2,.35,q.z)*smoothstep(.34,.0,q.y)*.55); {float my=-.205-uFrown*q.x*q.x*3.2;float ln=max(abs(q.y-my)-.004,max(abs(q.x)-.165,.40-q.z));ln=min(ln,max(max(abs(q.x)-.003,.40-q.z),max(q.y+.10,-.205-q.y)));w*=smoothstep(.002,.012,ln);} if(q.y<-.25)w=max(w,smoothstep(.16,.10,abs(q.x))*step(0.,q.z));}
   else if(p.y>1.7&&length(p.xz-vec2(0,.05))<.33&&p.z>.0)w=smoothstep(.13,.07,abs(p.x)); 
   if(p.y>1.7&&p.x<-.4&&p.z<-.3)w=max(w,smoothstep(1.78,1.9,p.y)); a=mix(dk,wt,w);ro_=.45;sp=.06;}
 else if(m==BROW){a=mix(vec3(.012,.010,.016),vec3(.035,.03,.04),H.id);ro_=.4;}
 else if(m==EYE){vec3 q=(p-uHeadPos)*uHeadRot;vec3 e=normalize(vec3(q.x,q.yz)-vec3(sign(q.x)*E.x,E.yz));vec3 l=normalize(vec3(uLook,1.));float r=acos(clamp(dot(e,l),-1.,1.));a=vec3(.80,.74,.62);a=mix(a,vec3(.62,.36,.30),smoothstep(.75,1.4,r)*.6);
   float an=atan(e.y-l.y,e.x-l.x);float ir=.52;vec3 ic=mix(vec3(.95,.50,.06),vec3(.42,.15,.015),smoothstep(.18,ir,r));ic*=.7+.55*vn(vec3(an*7.,r*5.,2.));a=mix(ic,a,smoothstep(ir-.02,ir+.02,r));a*=1.-.75*smoothstep(.07,.0,abs(r-ir));a=mix(vec3(.006),a,smoothstep(.19,.215,r));ro_=.06;sp=.05;}
 else if(m==LID){a=mix(vec3(.050,.040,.056),vec3(.120,.088,.112),H.id);ro_=.55;}
 else if(m==NOSE){a=vec3(.60,.235,.215)*(.8+.4*vn(p*120.));ro_=.28;sp=.06;}
 else if(m==EAR){a=mix(vec3(.62,.29,.26),vec3(.34,.17,.18),vn(p*vec3(40.,9.,40.)));ro_=.6;}
 else if(m==WHISK){a=vec3(.88);ro_=.3;}
 else if(m==MOUTH){vec3 q=(p-uHeadPos)*uHeadRot;a=mix(vec3(.42,.10,.10),vec3(.07,.012,.014),smoothstep(-.29,-.255,q.y));ro_=.4;}
 else if(m==SHIRT){a=vec3(.245,.375,.455);float w=sin(p.x*620.)*sin(p.y*620.);a*=.94+.05*w+.10*(vn(p*5.)-.5);ro_=.85;sp=.03;}
 else if(m==BUTTON){a=vec3(.78,.72,.60);ro_=.3;}
 else if(m==PANTS){a=vec3(.215,.165,.082);a*=.93+.08*sin((p.x+p.y)*430.)*.4+.28*(vn(p*4.)-.5);a=mix(a,a*.62,smoothstep(.35,.1,p.y)*vn(p*9.));ro_=.9;sp=.025;}
 else if(m==SHOE){vec3 f=vec3(abs(p.x),p.yz)-vec3(.265,0,.02);f.xz=R(.20)*f.xz;a=f.z>.315?vec3(.72,.66,.54):vec3(.50,.045,.035);a*=.8+.35*vn(p*14.);ro_=.7;}
 else if(m==SOLE){a=vec3(.74,.68,.55)*(.65+.45*vn(p*11.));if(abs(p.y-.055)<.005)a=vec3(.42,.05,.04);ro_=.6;}
 else if(m==LACE){a=vec3(.80,.76,.66);ro_=.8;}
 else if(m==PHONE){vec3 q=(p-uPhPos)*uPhRot;a=vec3(.02);ro_=.18;sp=.05;if(q.z>.010&&box2(q.xy,vec2(.085,.172),.012)<0.){vec3 s=mix(vec3(.10,.13,.22),vec3(.16,.42,.55),uRing);vec2 b=q.xy-vec2(0,.045);float k=min(box2(b,vec2(.064,.048),.016),max(abs(b.x+.035-(-.048-b.y)*.4)-.014-(b.y+.066)*.3,abs(b.y+.056)-.012));if(uRing>.7&&k<0.){s=vec3(1.,.97,.90);for(int i=0;i<3;i++)if(abs(b.y-.020+float(i)*.020)<.0045&&b.x>-.046&&b.x<(i==2?.008:.044))s=vec3(.10,.28,.36);}if(uRing>.7&&length(b-vec2(.060,.044))<.017)s=vec3(1.,.10,.05);em=s*(.45+.75*uRing);}}
 else if(m==SKIN){vec3 q=(mis(p)-GH)*uGHead;vec3 s=vec3(abs(q.x),q.yz);a=vec3(.60,.355,.235)*(.93+.12*vn(q*40.));a=mix(a,vec3(.62,.24,.17),.55*exp(-dot(s-vec3(.16,-.09,.24),s-vec3(.16,-.09,.24))*130.)+.45*exp(-dot(q-vec3(0,-.075,.36),q-vec3(0,-.075,.36))*260.));a=mix(a,vec3(.36,.20,.20),.7*exp(-dot(s-vec3(.12,-.052,.30),s-vec3(.12,-.052,.30))*330.));float my=-.205-.35*s.x*s.x;if(length(q)<.5&&q.z>.15)a*=1.-.7*smoothstep(.008,.002,abs(q.y-my))*step(s.x,.088);ro_=.48;sp=.035;}
 else if(m==HAIR){vec3 g=mis(p);a=vec3(.085,.042,.024)*(.55+.9*vn(g*vec3(150.,30.,150.)));ro_=.62;sp=.035;}
 else if(m==JACK){vec3 g=mis(p);a=vec3(.62,.145,.050)*(.88+.2*vn(g*6.)+.05*sin(g.x*500.)*sin(g.y*500.));ro_=.7;}
 else if(m==PYJ){vec3 g=mis(p);vec2 f=abs(fract(vec2(atan(g.z,abs(g.x)-.18)*1.6,g.y*6.))-.5);a=vec3(.20,.255,.42);a=mix(a,vec3(.33,.40,.58),.6*step(.33,f.x)+.0);a=mix(a,vec3(.33,.40,.58),.6*step(.33,f.y));ro_=.9;}
 else if(m==SLIP){a=vec3(.70,.42,.08)*(.7+.5*vn(p*60.));ro_=.95;}
 else if(m==TEE){a=vec3(.62,.60,.55);ro_=.9;}
 else if(m==GMOUTH){a=vec3(.10,.018,.018);ro_=.4;}
 else if(m==GHOSTM){a=vec3(.78,.84,.95);em=vec3(.20,.27,.42)+vec3(.5,.62,.85)*pow(1.-max(dot(H.n,normalize(uCam-H.p)),0.),2.);ro_=.5;}
 else if(m==CARTON){a=vec3(.46,.285,.150)*(.85+.25*vn(p*vec3(12.,90.,12.)));vec3 q=p-uKutu.xyz;if(abs(q.x)<.035&&uKutu.w<.35||abs(q.x)<.035&&q.y<.1)a=vec3(.62,.50,.30);ro_=.9;}
 else if(m==GEYE){vec3 q=(mis(p)-GH)*uGHead;vec3 e=normalize(vec3(q.x,q.yz)-vec3(sign(q.x)*GE.x,GE.yz));vec3 l=normalize(vec3(uGLook,1.));float rr=acos(clamp(dot(e,l),-1.,1.));a=mix(vec3(.80,.76,.70),vec3(.62,.36,.30),smoothstep(.7,1.4,rr)*.5);float ir=.47;a=mix(mix(vec3(.10,.22,.13),vec3(.04,.09,.06),smoothstep(.2,ir,rr)),a,smoothstep(ir-.03,ir+.03,rr));a=mix(vec3(.005),a,smoothstep(.20,.24,rr));ro_=.06;sp=.05;}
 else if(m==METAL){a=vec3(.52,.50,.46);ro_=.28;sp=.45;}
 else if(m==HANDLE){a=vec3(.62,.07,.035);ro_=.25;}
 else if(m==FLOOR){float x=p.x*2.6;float i=floor(x);float z=p.z*.55+h31(ivec3(int(i),3,1))*5.;float k=h31(ivec3(int(i),int(floor(z)),7));a=mix(vec3(.30,.155,.075),vec3(.42,.235,.12),k);a*=.72+.5*vn(vec3(p.x*42.,k*9.,p.z*2.6));a*=smoothstep(.0,.03,min(fract(x),1.-fract(x)))*.75+.25;a*=smoothstep(.0,.008,min(fract(z),1.-fract(z)))*.6+.4;ro_=.38;sp=.045;}
 else if(m==WALL){a=vec3(.150,.335,.320)*(.82+.32*vn(p*1.7)+.08*vn(p*22.));ro_=.9;}
 else if(m==WAINS){a=vec3(.070,.190,.185);float f=fract(p.x*4.);a*=(.55+.45*smoothstep(0.,.05,min(f,1.-f)))*(.85+.3*vn(p*vec3(20.,3.,20.)));ro_=.55;}
 else if(m==WOOD){a=vec3(.36,.19,.09)*(.65+.6*vn(p*vec3(4.,28.,28.)));ro_=.5;}
 else if(m==PEG){a=vec3(.55,.39,.22)*(.9+.2*vn(p*6.));vec2 f=fract(p.xy*8.)-.5;a*=.35+.65*smoothstep(.10,.14,length(f));ro_=.8;}
 else if(m==LAMP){a=vec3(.80,.45,.07);ro_=.35;if(H.n.y<-.2)em=vec3(1.2,.75,.25);}
 else if(m==BULB){em=vec3(9.,6.,2.8);}
 else if(m==RADIO){a=vec3(.34,.14,.065)*(.7+.5*vn(p*vec3(5.,40.,40.)));ro_=.3;sp=.05;}
 else if(m==TEAL){a=vec3(.13,.25,.31)*(.85+.3*vn(p*8.));ro_=.5;}
 else if(m==CREAM){a=vec3(.76,.66,.48);ro_=.5;}
 else if(m==DARK){a=vec3(.035,.045,.05);ro_=.12;sp=.06;}
 else if(m==LEAF){a=vec3(.10,.25,.07)*(.7+.6*vn(p*12.));ro_=.5;}
 else if(m==POT){a=vec3(.46,.17,.09);ro_=.8;}
 else if(m==REDP){a=vec3(.48,.075,.05);ro_=.25;sp=.05;}}
const vec3 LS=normalize(vec3(.62,.72,.68)),LR=normalize(vec3(-.62,.55,-.62)),LP=vec3(-.98,3.42,-.95);
vec3 brdf(Hit H,vec3 v,vec3 l,vec3 a,float r,float sp){float nl=dot(H.n,l);
 if(isFur(H.m)){vec3 T=normalize(H.c+H.n*.45);float tl=dot(T,l),tv=dot(T,v);float df=sqrt(max(0.,1.-tl*tl))*clamp(nl*.7+.38,0.,1.);float s1=pow(max(0.,sqrt(max(0.,1.-tl*tl))*sqrt(max(0.,1.-tv*tv))-tl*tv),38.);float oc=mix(.30,1.,clamp(H.h*1.3,0.,1.));return (a*df*1.05+vec3(.085)*s1*(.4+H.id)*clamp(nl*2.+.7,0.,1.))*oc;}
 if(H.m==EAR||H.m==SKIN||H.m==NOSE)nl=(nl+.3)/1.3; if(nl<=0.)return vec3(0);vec3 h=normalize(l+v);float nh=max(dot(H.n,h),0.),al=max(r*r,.004),q=nh*nh*(al*al-1.)+1.;float D=al*al/(3.14159*q*q);float F=sp+(1.-sp)*pow(1.-max(dot(h,v),0.),5.);float g=.25/mix(max(nl*max(dot(H.n,v),.05),.02),1.,al);vec3 c=(a+vec3(min(D*F*g*3.14159,18.))*(H.m==METAL?a:vec3(1)))*nl;
 if(H.m==SHIRT||H.m==PANTS)c+=a*.45*pow(1.-max(dot(H.n,v),0.),3.)*nl; return c;}
vec3 sky(vec3 d){return mix(vec3(.23,.19,.16),vec3(.52,.60,.66),smoothstep(-.4,.9,d.y))+vec3(.85,.72,.52)*pow(max(dot(d,LS),0.),3.)*.9;}
vec3 render(vec3 ro,vec3 rd){vec3 col=vec3(0),th=vec3(1);
 for(int b=0;b<2;b++){Hit H; if(b==0)H=trace(ro,rd); else break; if(H.m==0.)return sky(rd)*.4;
  vec3 a,em;float r,sp;material(H,a,r,sp,em);col+=em;vec3 v=-rd,p=H.p+H.n*.004;
  vec3 l=jit(LS,.22);float g=1.;if(H.m>=30.){/* pencere gölgesi */vec3 w=p+l*((3.2-p.x)/max(l.x,.1));vec2 u=vec2(w.z-1.,w.y-3.9);g=smoothstep(1.75,1.55,max(abs(u.x)/1.25,abs(u.y)/1.15))*smoothstep(.02,.09,abs(u.x))*smoothstep(.02,.09,abs(u.y));g=mix(.10,1.,g);}
  col+=brdf(H,v,l,a,r,sp)*vec3(3.15,2.72,2.15)*g*shadow(p,l,6.,true);
  l=jit(LR,.3);if(H.m<30.)col+=brdf(H,v,l,a,r,sp)*vec3(1.5,1.75,2.1)*shadow(p,l,2.2,false);
  vec3 L=LP+.10*(vec3(rnd(),rnd(),rnd())-.5)-p;float d2=dot(L,L);l=normalize(L);float cone=smoothstep(-.1,.45,l.y);col+=brdf(H,v,l,a,r,sp)*vec3(5.2,3.0,1.15)*cone/(d2+.25)*shadow(p,l,sqrt(d2)-.4,true);
  vec3 F=normalize(uCam+vec3(-.8,.4,0)-p);col+=brdf(H,v,F,a,.7,.0)*vec3(.20,.20,.22);
  // çevre ışığı: rastgele tek yansıma
  vec3 n=H.n,d=rdir(n);float t=.03,hit=0.;vec3 bc=vec3(0);for(int i=0;i<34;i++){vec3 q=p+d*t;vec2 e=map(q);if(isFur(e.y))e.x-=.01;if(e.x<.003){hit=1.;bc=e.y==FLOOR?vec3(.19,.10,.055):e.y==SHIRT?vec3(.10,.14,.16):e.y==WALL?vec3(.055,.12,.115):vec3(.045,.035,.03);break;}t+=max(e.x,.012);if(t>2.6)break;}
  vec3 am=hit>.5?bc*1.4:sky(d);float oc=isFur(H.m)?mix(.35,1.,clamp(H.h*1.2,0.,1.)):1.;col+=a*am*oc*.95;
  if(r<.4&&!isFur(H.m)){vec3 rf=reflect(rd,n);float fr=sp+(1.-sp)*pow(1.-max(dot(n,v),0.),5.);vec3 s=sky(rf);if(H.m==EYE||H.m==GEYE||H.m==DARK||H.m==PHONE){vec2 u=rf.xy/max(rf.z,.15)-vec2(.55,.62);float w=step(max(abs(u.x),abs(u.y)),.36)*step(.03,abs(u.x))*step(.03,abs(u.y))*step(.1,rf.z);s+=vec3(9.)*w;}col+=s*fr*(1.-r)*shadow(p,rf,.7,false);}
 }return col;}
void main(){ivec2 ip=ivec2(gl_FragCoord.xy);gs=uint(ip.x)*1973u+uint(ip.y)*9277u+uint(uSample)*26699u+1u;pcg();pcg();
 vec2 j=vec2(rnd()+rnd(),rnd()+rnd())-1.;vec2 u=(gl_FragCoord.xy+j*.75-.5*uRes)/uRes.y;
 vec3 f=normalize(uTgt-uCam),r=normalize(cross(f,vec3(0,1,0))),up=cross(r,f);vec3 rd=normalize(f*uFov+r*u.x+up*u.y);
 vec3 fp=uCam+rd*(uFocus/dot(rd,f));float a=6.28318*rnd(),q=uAper*sqrt(rnd());vec3 ro=uCam+(r*cos(a)+up*sin(a))*q;rd=normalize(fp-ro);
 vec3 c=render(ro,rd);if(any(isnan(c))||any(isinf(c)))c=vec3(0);o=vec4(min(c,vec3(12.)),1.);}
