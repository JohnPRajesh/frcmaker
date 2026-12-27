const AL=0xb8bec6,BK=0x1c1e22,MAXP=200,STR=11,MI=2048;
// shape(0 box,1 cyl-X,2 cyl-Y), x,y,z, sx,sy,sz, color, anim(1 spin,2 lift,3 arm)
const P=[
 [0,0,0,0,1,2,1,AL,0],                                   
 [0,0,0,0,1,2,2,AL,0],                                   
 [0,0,0,0,26,.09,26,0x555b64,0],                        
 [0,0,4.2,0,6,.5,6,AL,0],[2,-1.5,6.3,0,2.4,3.8,2.4,BK,0],[2,1.5,6.3,0,2.4,3.8,2.4,BK,0],[2,0,3.8,0,4.4,.6,4.4,0x70757d,0],[1,0,2,0,1.5,4,4,0x2a2a2a,1],[1,0,2,0,1.6,3.4,.5,AL,1], 
 [1,0,3,0,2,6,6,0x333333,1],[1,0,3,0,2.1,5,.8,AL,1],[0,2,3,0,2,3,4,0x777d86,0], 
 [0,0,0,0,4,.25,4,0x8a9099,0],                          
 [2,0,1.9,0,2.4,3.8,2.4,BK,0],[2,0,3.9,0,2.45,.3,2.45,0x2fbf4a,0], 
 [2,0,1.6,0,2.4,3.2,2.4,BK,0],[2,0,3.3,0,2.45,.3,2.45,0x8a3ffc,0], 
 [2,0,2,0,2.4,4,2.4,0x9aa0a8,0],[2,0,4.1,0,2.45,.3,2.45,0xe8741a,0], 
 [2,0,.7,0,2,1.4,2,0x666c75,0],[2,0,1.9,0,1.9,.9,1.9,BK,0],           
 [2,0,4,0,1.5,8,1.5,AL,0],[2,0,6,0,.6,8,.6,0xe0e3e8,2],                 
 [0,0,.9,0,5.7,1.8,5.6,0x50555e,0],[0,0,1.85,0,4,.15,3,BK,0],         
 [0,0,.8,0,8,1.6,4.7,BK,0],[0,0,1.65,0,7,.15,.6,0xc22f2f,0],          
 [0,0,3.3,0,7.1,6.6,3,0x23262b,0],[0,3.8,5,0,.8,1,2,0xd02020,0],       
 [0,0,.6,0,2.7,1.2,2.7,BK,0],                        
 [0,0,1.3,0,3.8,2.6,2,BK,0],[1,0,1.3,1.1,.3,.5,.5,0x222222,0],[0,0,2.2,1.05,2.6,.25,.1,0x30ff60,0], 
 [0,-7,13,0,1,26,2,AL,0],[0,7,13,0,1,26,2,AL,0],[0,-5.8,13,0,1,24,1.5,0x2b62c9,2],[0,5.8,13,0,1,24,1.5,0x2b62c9,2],[0,0,17,1,11,3,.5,BK,2], 
 [0,-5,6,0,1,12,2,AL,0],[0,5,6,0,1,12,2,AL,0],[0,0,21,0,1,20,1,0xc9942b,3], 
 [0,-12,4,0,.25,5,10,0x99ccee,0],[0,12,4,0,.25,5,10,0x99ccee,0],[1,0,4,4,23,2,2,0x2fbf4a,1],[1,0,4,4,23.2,2.4,.4,BK,1], 
 [0,-5,5,0,.25,10,9,0x99ccee,0],[0,5,5,0,.25,10,9,0x99ccee,0],[1,0,7,0,8,4,4,0x2b62c9,1],[1,0,7,0,8.2,.5,4.2,AL,1], 
[2,0,.5,0,.25,1,.25,AL,0],[2,0,1.1,0,.45,.2,.45,AL,0],[0,0,1,.6,1,.2,.25,0x555555,0],[0,0,1,-.6,1,.2,.25,0x555555,0],[0,0,1,.8,1,.12,.6,BK,0],[0,0,1,-.8,1,.12,.6,BK,0],[1,0,2,0,.25,2.6,2.6,0x999999,1],[1,0,2,0,.6,1,1,BK,1],[1,0,2,0,.6,1.6,1.6,AL,1],[1,-.35,2,0,.1,2,2,BK,1],[1,.35,2,0,.1,2,2,BK,1]
];
const T=[
 ["1x2 box tube",2,1,28,10,36,0,1],["2x2 box tube",3,1,28,10,36,1,1],["Bellypan",5,1,26,10,36,2,1],
 ["Swerve module (MK4i style)",6.5,0,0,0,0,3,6],["Tank drive module 6in",5,0,0,0,0,9,3],["Corner gusset",.2,1,0,0,0,12,1],
 ["Kraken X60",1.2,3,0,0,0,13,2],["NEO Vortex",1.3,3,0,0,0,15,2],["Falcon 500",1.1,3,0,0,0,17,2],["Planetary gearbox",.8,3,0,0,0,19,2],
 ["Pneumatic cylinder (ext in)",.9,3,0,0,8,21,2],["roboRIO 2.0",.7,2,0,0,0,23,2],["Power Distribution Hub",2,2,0,0,0,25,2],
 ["MK ES17-12 battery",12.89,2,0,0,0,27,2],["Motor controller",.3,2,0,0,0,29,1],["Limelight camera",.6,2,0,0,0,30,3],
 ["Elevator (ext in)",18,3,0,0,30,33,5],["Pivot arm (deg)",8,3,45,0,180,38,3],["Roller intake",7,3,0,0,0,41,4],["Shooter hood",9,3,0,0,0,45,4],
 ["Bumpers",15,4,28,20,40,0,0],["1/4-20 hex bolt",.02,3,0,0,0,49,2],["#25 chain run",.3,3,12,4,30,51,2],["HTD 5mm belt run",.1,3,12,4,30,53,2],["Sprocket",.15,3,0,0,0,55,2],["Belt pulley",.1,3,0,0,0,57,3]].map(([name,lb,sub,def,lo,hi,first,count])=>({name,lb,sub,def,lo,hi,first,count}));
const S=new Float32Array(MAXP*STR),st=new Float32Array(10),make=f=>[0,1,2].map(f);
const mats=make(()=>new Float32Array(MI*16)),cols=make(()=>new Float32Array(MI*3)),owners=make(()=>new Int32Array(MI)),cnt=[0,0,0];
const hx=new Float32Array(10000),hz=new Float32Array(10000),R=new Float32Array(9),V=new Float32Array(12),M=new Float32Array(16);
function hull(n){if(n<3)return 0;let s=0;for(let i=1;i<n;i++)if(hx[i]<hx[s]||(hx[i]==hx[s]&&hz[i]<hz[s]))s=i;
 let a=s,guard=0,len=0;do{let b=(a+1)%n;for(let i=0;i<n;i++){const ux=hx[b]-hx[a],uz=hz[b]-hz[a],vx=hx[i]-hx[a],vz=hz[i]-hz[a],k=ux*vz-uz*vx;if(k<-1e-4||(k<=1e-4&&vx*vx+vz*vz>ux*ux+uz*uz))b=i}
 len+=Math.hypot(hx[b]-hx[a],hz[b]-hz[a]);a=b}while(Math.hypot(hx[a]-hx[s],hz[a]-hz[s])>.01&&++guard<200);return len}
function build(n,time,sim){
 let w=0,tw=0,cx=0,cy=0,cz=0,drive=0,nh=0,top=0,x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;cnt.fill(0);
 for(let i=0;i<n;i++){const o=i*STR,t=S[o],q=T[t],px0=S[o+1],py0=S[o+2],pz0=S[o+3],p=S[o+5],p2=S[o+10],tint=S[o+6],bump=q.sub==4,m=bump?8:q.count+(t<2?Math.floor(p):0),wave=Math.sin(time*2)*.5+.5;
  const cyw=Math.cos(S[o+4]),sn=Math.sin(S[o+4]),cxr=Math.cos(S[o+8]),sxr=Math.sin(S[o+8]),czr=Math.cos(S[o+9]),szr=Math.sin(S[o+9]);
  R.set([cyw*czr+sn*sxr*szr,cxr*szr,-sn*czr+cyw*sxr*szr, -cyw*szr+sn*sxr*czr,cxr*czr,sn*szr+cyw*sxr*czr, sn*cxr,-sxr,cyw*cxr]);
  let sumY=0;
  for(let k=0;k<m;k++){let h=0,x,y,z,X,Y,Z,col,anim=0;
   if(bump){const side=k%4,fb=side<2,e=((fb?p2:p)/2+1.75)*(side&1?-1:1),len=(fb?p:p2)+7;
    x=fb?0:e;y=k<4?2:4.6;z=fb?e:0;X=fb?len:3.5;Y=2.5;Z=fb?3.5:len;col=tint<0?0xc22f2f:tint}
   else if(k>=q.count){h=2;x=-p/2+.5+k-q.count;y=1.01;z=0;X=Z=.2;Y=.03;col=0x111111}
   else{[h,x,y,z,X,Y,Z,col,anim]=P[q.first+k];if(tint>=0&&k==0)col=tint}
   let ang=0;if((t<3||t==22||t==23)&&k<q.count)X=p;if(t==2)Z=p2;
   if(anim==1&&sim)ang=time*6;
   if(anim==2){const ext=sim?wave*q.hi:p;y+=t==16&&k==4?ext*1.6:ext}
   if(anim==3){ang=(sim?wave*180:p)*.0174533;const dy=y-11,dz=z;y=11+dy*Math.cos(ang)-dz*Math.sin(ang);z=dy*Math.sin(ang)+dz*Math.cos(ang)}
   const ca=Math.cos(ang),sa=Math.sin(ang);V.set([X,0,0, 0,ca*Y,sa*Y, 0,-sa*Z,ca*Z, x,y,z]);
   for(let j=0;j<4;j++){for(let u=0;u<3;u++)M[j*4+u]=R[u]*V[j*3]+R[3+u]*V[j*3+1]+R[6+u]*V[j*3+2]+(j==3?S[o+1+u]:0);M[j*4+3]=j==3?1:0}
   const px=M[12],py=M[13],pz=M[14],ex=(Math.abs(M[0])+Math.abs(M[4])+Math.abs(M[8]))/2,ey=(Math.abs(M[1])+Math.abs(M[5])+Math.abs(M[9]))/2,ez=(Math.abs(M[2])+Math.abs(M[6])+Math.abs(M[10]))/2;
   sumY+=py;top=Math.max(top,py+ey);
   if(q.sub<2){x0=Math.min(x0,px-ex);x1=Math.max(x1,px+ex);z0=Math.min(z0,pz-ez);z1=Math.max(z1,pz+ez);
    if(nh<9990)for(let b=0;b<8;b++){const a=b&1?.5:-.5,d=b&2?.5:-.5,e=b&4?.5:-.5;hx[nh]=px+a*M[0]+d*M[4]+e*M[8];hz[nh]=pz+a*M[2]+d*M[6]+e*M[10];nh++}}
   const j=cnt[h];if(S[o+7]>0||j>=MI)continue;cnt[h]++;owners[h][j]=i;mats[h].set(M,j*16);
   for(let u=0;u<3;u++)cols[h][j*3+u]=(((col>>(16-u*8))&255)/255)**2.2;
  }
  tw+=q.lb;cx+=q.lb*px0;cy+=q.lb*sumY/m;cz+=q.lb*pz0;
  if(t!=13&&!bump)w+=q.lb;
  if(t==3)drive=1;if(t==4&&!drive)drive=2;
 }
 const W=x1>x0?x1-x0:0,L=z1>z0?z1-z0:0,mx=(x0+x1)/2,mz=(z0+z1)/2,d=tw>0?tw:1;let cov=0;
 for(let o=0;o<n*STR;o+=STR)if(T[S[o]].sub==4&&S[o+5]+.5>=W&&S[o+10]+.5>=L&&Math.abs(S[o+1]-mx)<1&&Math.abs(S[o+3]-mz)<1)cov=1;
 st.set([w,W,L,top,cx/d,cy/d,cz/d,drive==1?15.5:drive==2?12:0,cov,hull(nh)]);
}
// oriented-box (SAT) collision; .15 in per side tolerance for parts that only touch
function clashes(n){const B=[],hit=new Set(),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 for(let h=0;h<3;h++)for(let j=0;j<cnt[h];j++){const m=mats[h].subarray(j*16,j*16+16),i=owners[h][j],q=T[S[i*STR]];if(q.sub==4||S[i*STR]==2)continue;
  const len=[0,4,8].map(k=>Math.hypot(m[k],m[k+1],m[k+2]));if(Math.min(...len)<.1)continue;
  const a=[0,4,8].map((k,u)=>[m[k],m[k+1],m[k+2]].map(v=>v*Math.max(0,len[u]-.3)/len[u]/2));B.push({i,sub:q.sub,a,c:[m[12],m[13],m[14]],r:Math.hypot(...len)/2})}
 for(let x=0;x<B.length;x++)for(let y=x+1;y<B.length;y++){const A=B[x],C=B[y];if(A.i==C.i||(A.sub==1&&C.sub==1))continue;const d=[C.c[0]-A.c[0],C.c[1]-A.c[1],C.c[2]-A.c[2]];if(Math.hypot(...d)>A.r+C.r)continue;
  const axes=[...A.a,...C.a];for(const u of A.a)for(const v of C.a)axes.push(cross(u,v));
  if(axes.every(L=>dot(L,L)<1e-8||Math.abs(dot(d,L))<=[...A.a,...C.a].reduce((t,e)=>t+Math.abs(dot(e,L)),0)-1e-6)){hit.add(A.i);hit.add(C.i)}}
 return hit}
export const core={clashes,T,state:S,stats:st,mats,cols,owners,count:cnt,build,setlb:(t,v)=>{if(T[t])T[t].lb=v}};
