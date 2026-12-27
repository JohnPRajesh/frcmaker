#include <math.h>
#define EXPORT(n) extern "C" __attribute__((export_name(#n)))
struct Prim{int shape;float x,y,z,sx,sy,sz;unsigned col;int anim;}; // shape 0 box,1 cyl-X,2 cyl-Y. anim 1 spin,2 lift,3 arm
struct Type{const char*name;float lb;int sub;float def,lo,hi;int first,count;}; // sub 0 drive,1 frame,2 elec,3 mech,4 bumper
#define AL 0xb8bec6
#define BK 0x1c1e22
static const Prim P[]={
 {0,0,0,0,1,2,1,AL,0},                                   //0 1x2 rail
 {0,0,0,0,1,2,2,AL,0},                                   //1 2x2 rail
 {0,0,0,0,26,.09f,26,0x555b64,0},                        //2 bellypan
 {0,0,4.2f,0,6,.5f,6,AL,0},{2,-1.5f,6.3f,0,2.4f,3.8f,2.4f,BK,0},{2,1.5f,6.3f,0,2.4f,3.8f,2.4f,BK,0},{2,0,3.8f,0,4.4f,.6f,4.4f,0x70757d,0},{1,0,2,0,1.5f,4,4,0x2a2a2a,1},{1,0,2,0,1.6f,3.4f,.5f,AL,1}, //3-8 swerve
 {1,0,3,0,2,6,6,0x333333,1},{1,0,3,0,2.1f,5,.8f,AL,1},{0,2,3,0,2,3,4,0x777d86,0}, //9-11 tank
 {0,0,0,0,4,.25f,4,0x8a9099,0},                          //12 gusset
 {2,0,1.9f,0,2.4f,3.8f,2.4f,BK,0},{2,0,3.9f,0,2.45f,.3f,2.45f,0x2fbf4a,0}, //13 Kraken
 {2,0,1.6f,0,2.4f,3.2f,2.4f,BK,0},{2,0,3.3f,0,2.45f,.3f,2.45f,0x8a3ffc,0}, //15 Vortex
 {2,0,2,0,2.4f,4,2.4f,0x9aa0a8,0},{2,0,4.1f,0,2.45f,.3f,2.45f,0xe8741a,0}, //17 Falcon
 {2,0,.7f,0,2,1.4f,2,0x666c75,0},{2,0,1.9f,0,1.9f,.9f,1.9f,BK,0},           //19 planetary
 {2,0,4,0,1.5f,8,1.5f,AL,0},{2,0,6,0,.6f,8,.6f,0xe0e3e8,2},                 //21 pneumatic
 {0,0,.9f,0,5.7f,1.8f,5.6f,0x50555e,0},{0,0,1.85f,0,4,.15f,3,BK,0},         //23 roboRIO
 {0,0,.8f,0,8,1.6f,4.7f,BK,0},{0,0,1.65f,0,7,.15f,.6f,0xc22f2f,0},          //25 PDH
 {0,0,3.3f,0,7.1f,6.6f,3,0x23262b,0},{0,3.8f,5,0,.8f,1,2,0xd02020,0},       //27 battery
 {0,0,.6f,0,2.7f,1.2f,2.7f,BK,0},                        //29 controller
 {0,0,1.3f,0,3.8f,2.6f,2,BK,0},{1,0,1.3f,1.1f,.3f,.5f,.5f,0x222222,0},{0,0,2.2f,1.05f,2.6f,.25f,.1f,0x30ff60,0}, //30 camera
 {0,-7,16,0,1,32,2,AL,0},{0,7,16,0,1,32,2,AL,0},{0,-5.8f,17,0,1,30,1.5f,0x2b62c9,2},{0,5.8f,17,0,1,30,1.5f,0x2b62c9,2},{0,0,20,1,11,3,.5f,BK,2}, //33 elevator
 {0,-5,6,0,1,12,2,AL,0},{0,5,6,0,1,12,2,AL,0},{0,0,21,0,1,20,1,0xc9942b,3}, //38 arm
 {0,-12,4,0,.25f,5,10,0x99ccee,0},{0,12,4,0,.25f,5,10,0x99ccee,0},{1,0,4,4,23,2,2,0x2fbf4a,1},{1,0,4,4,23.2f,2.4f,.4f,BK,1}, //41 intake
 {0,-5,5,0,.25f,10,9,0x99ccee,0},{0,5,5,0,.25f,10,9,0x99ccee,0},{1,0,7,0,8,4,4,0x2b62c9,1},{1,0,7,0,8.2f,.5f,4.2f,AL,1}, //45 shooter
};
static const Type T[]={
 {"1x2 box tube",2,1,28,10,36,0,1},{"2x2 box tube",3,1,28,10,36,1,1},{"Bellypan 26x26",5,1,0,0,0,2,1},
 {"Swerve module (MK4i style)",6.5f,0,0,0,0,3,6},{"Tank drive module 6in",5,0,0,0,0,9,3},{"Corner gusset",.2f,1,0,0,0,12,1},
 {"Kraken X60",1.2f,3,0,0,0,13,2},{"NEO Vortex",1.3f,3,0,0,0,15,2},{"Falcon 500",1.1f,3,0,0,0,17,2},{"Planetary gearbox",.8f,3,0,0,0,19,2},
 {"Pneumatic cylinder (ext in)",.9f,3,0,0,8,21,2},{"roboRIO 2.0",.7f,2,0,0,0,23,2},{"Power Distribution Hub",2,2,0,0,0,25,2},
 {"12V battery",13,2,0,0,0,27,2},{"Motor controller",.3f,2,0,0,0,29,1},{"Limelight camera",.6f,2,0,0,0,30,3},
 {"Elevator (ext in)",18,3,0,0,30,33,5},{"Pivot arm (deg)",8,3,45,0,180,38,3},{"Roller intake",7,3,0,0,0,41,4},{"Shooter hood",9,3,0,0,0,45,4},
 {"Bumpers (frame in)",15,4,28,24,36,0,0},
};
const int NT=sizeof(T)/sizeof(T[0]),MAXP=200,STR=8,MI=2048;
static float S[MAXP*STR],M[3][MI*16],C[3][MI*3],st[10];static int own[3][MI],cnt[3];
EXPORT(state) float*state(){return S;}
EXPORT(mats) float*mats(int s){return M[s];}
EXPORT(cols) float*cols(int s){return C[s];}
EXPORT(owners) int*owners(int s){return own[s];}
EXPORT(count) int count(int s){return cnt[s];}
EXPORT(stats) float*stats(){return st;}
EXPORT(types) int types(){return NT;}
EXPORT(name) const char*name(int t){return T[t].name;}
EXPORT(info) float info(int t,int k){const Type&q=T[t];float v[]={q.lb,(float)q.sub,q.def,q.lo,q.hi};return v[k];}
EXPORT(build) void build(int n,float time,int sim){
 float w=0,tw=0,cx=0,cy=0,cz=0,lo[3]={1e9f,0,1e9f},hi[3]={-1e9f,0,-1e9f};int drive=0;cnt[0]=cnt[1]=cnt[2]=0;
 for(int i=0;i<n;i++){const float*a=S+i*STR;int t=(int)a[0];const Type&q=T[t];
  float c=cosf(a[4]),s=sinf(a[4]),p=a[5],wave=sinf(time*2)*.5f+.5f,sy=0;int m=q.sub==4?8:q.count;
  for(int k=0;k<m;k++){Prim r;
   if(q.sub==4){int side=k%4;float e=(p/2+1.75f)*(side&1?-1:1),L=p+7;bool fb=side<2;
    r={0,fb?0:e,k<4?2.f:4.6f,fb?e:0,fb?L:3.5f,2.5f,fb?3.5f:L,(unsigned)(a[6]<0?0xc22f2f:(int)a[6]),0};}
   else r=P[q.first+k];
   float x=r.x,y=r.y,z=r.z,X=r.sx,ang=0;
   if(t<2)X=p;
   if(r.anim==1&&sim)ang=time*6;
   if(r.anim==2){float ext=sim?wave*q.hi:p;y+=t==16&&k==4?ext*1.6f:ext;}
   if(r.anim==3){ang=(sim?wave*180:p)*.0174533f;float dy=y-11,dz=z;y=11+dy*cosf(ang)-dz*sinf(ang);z=dy*sinf(ang)+dz*cosf(ang);}
   unsigned col=a[6]>=0&&k==0?(unsigned)a[6]:r.col;
   float px=a[1]+c*x+s*z,py=a[2]+y,pz=a[3]-s*x+c*z,ca=cosf(ang),sa=sinf(ang);
   float m16[16]={c*X,0,-s*X,0, s*sa*r.sy,ca*r.sy,c*sa*r.sy,0, s*ca*r.sz,-sa*r.sz,c*ca*r.sz,0, px,py,pz,1};
   float ex=(fabsf(m16[0])+fabsf(m16[4])+fabsf(m16[8]))/2,ey=(fabsf(m16[1])+fabsf(m16[5])+fabsf(m16[9]))/2,ez=(fabsf(m16[2])+fabsf(m16[6])+fabsf(m16[10]))/2;
   sy+=py;
   if(py+ey>hi[1])hi[1]=py+ey;
   if(q.sub<2){if(px-ex<lo[0])lo[0]=px-ex;if(px+ex>hi[0])hi[0]=px+ex;if(pz-ez<lo[2])lo[2]=pz-ez;if(pz+ez>hi[2])hi[2]=pz+ez;}
   int h=r.shape,j=cnt[h];if(a[7]>0||j>=MI)continue;cnt[h]++;own[h][j]=i;
   for(int u=0;u<16;u++)M[h][j*16+u]=m16[u];
   for(int u=0;u<3;u++)C[h][j*3+u]=powf(((col>>(16-u*8))&255)/255.f,2.2f);
  }
  float mass=q.lb;tw+=mass;cx+=mass*a[1];cy+=mass*sy/m;cz+=mass*a[3];
  if(t!=13&&q.sub!=4)w+=mass;
  if(t==3)drive=1;if(t==4&&!drive)drive=2;
 }
 float W=hi[0]>lo[0]?hi[0]-lo[0]:0,L=hi[2]>lo[2]?hi[2]-lo[2]:0,mx=(lo[0]+hi[0])/2,mz=(lo[2]+hi[2])/2;int cov=0;
 for(int i=0;i<n;i++){const float*a=S+i*STR;if((int)a[0]==NT-1&&a[5]+.5f>=W&&a[5]+.5f>=L&&fabsf(a[1]-mx)<1&&fabsf(a[3]-mz)<1)cov=1;}
 float d=tw>0?tw:1,o[10]={w,W,L,hi[1],cx/d,cy/d,cz/d,drive==1?15.5f:drive==2?12.f:0,(float)cov,0};
 for(int u=0;u<10;u++)st[u]=o[u];
}
