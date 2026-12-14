import * as T from 'three';
import {random,TAU,PI} from './shapes';
import {ink,iron,steel,ice} from './metal';

// Printed at startup so signs stay sharp without any font or image downloads.
// The black cat is the couriers' mark. The eye belongs to the city.
export function posters(){
  const c=document.createElement('canvas');c.width=c.height=2048;
  const g=c.getContext('2d',{alpha:false}),rand=random(16645);
  const black='#0b0719',cream='#fff1be',scarlet='#ff2c32',pink='#ff298a',blue='#40fff5',violet='#863cda',amber='#ffae25';
  const row=(y,h,color,x=0,w=512)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
  const path=(d,color)=>{g.fillStyle=color;g.fill(new Path2D(d))};
  const line=(d,color,w)=>{g.strokeStyle=color;g.lineWidth=w;g.stroke(new Path2D(d))};
  const dot=(x,y,r,color)=>{g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
  function text(s,x,y,w,h,color){
    g.save();g.translate(x,y);g.font='900 200px Impact, "Arial Black", sans-serif';
    const t=g.measureText(s);
    g.scale(w/t.width,h/(t.actualBoundingBoxAscent+t.actualBoundingBoxDescent));
    g.fillStyle=color;g.fillText(s,0,t.actualBoundingBoxAscent);g.restore();
  }
  function rays(x,y,n,col){
    g.save();g.translate(x,y);
    for(let j=0;j<n;j++){
      g.rotate(TAU/n);const s=1200*PI/n*.561;
      path('M0 0L'+(-s)+' -1200H'+s+'Z',col);
    }
    g.restore();
  }
  function eye(x,y,scale){
    g.save();g.translate(x,y);g.scale(scale,scale);g.translate(-256,-310);
    path('M10 314 Q245 36 502 314 Q266 549 10 314Z',black);
    path('M50 312 Q252 127 460 312 Q260 483 50 312Z',cream);
    dot(256,308,94,black);dot(256,308,67,scarlet);dot(256,308,52,black);
    dot(256,308,27,scarlet);dot(270,296,15,cream);
    for(let i of [-1,1]){
      g.save();g.translate(256,0);g.scale(i,1);
      path('M108 190L143 75L165 237ZM153 211L223 108L201 239ZM31 228L55 129L79 223Z',black);
      g.restore();
    }
    g.restore();
  }
  function cat(){
    path('M28 104L187 198Q240 178 306 193L480 83L462 307L504 359L450 355L487 398L393 408L433 445L274 530L230 530L70 449L113 419L13 379L62 350L8 334L48 291Z',black);
    for(let i of [-1,1]){
      g.save();g.translate(256,0);g.scale(i,1);
      path('M120 207L192 148L179 266Z M22 337L182 288L121 363L48 361Z',blue);
      path('M94 312L106 312L99 355L91 332Z',black);
      line('M97 403L207 390 M88 422L220 417',cream,7);g.restore();
    }
    path('M222 400H292L256 424Z M239 197H299L264 248H296L206 314L240 261H216Z',pink);
  }
  function stripes(y,h,col){
    g.save();g.translate(-55,y);
    for(let i=0;i<12;i++){
      path('M0 '+h+'L'+h+' 0H'+(h+28)+'L28 '+h+'Z',col);g.translate(53,0);
    }
    g.restore();
  }
  for(let i=0;i<8;i++){
    g.save();g.translate((i%4)*512,i<4?0:1024);g.beginPath();g.rect(0,0,512,1024);g.clip();
    row(0,1024,black);
    if(i===0){
      row(0,1024,scarlet);rays(256,341,24,'#a30d37');
      path('M256 30L493 522H17Z',cream);
      eye(256,313,.978);
      line('M256 433V546 M316 445V478 M294 422V513',black,12);
      path('M0 580L512 536V1024H0Z',black);
      g.save();g.transform(1,-.082,0,1,0,62);
      text('OBEY',28,562,456,238,cream);
      row(825,13,scarlet,27,454);
      text('THE AUTHORITY',31,857,452,46,scarlet);g.restore();
      stripes(961,35,scarlet);
    }else if(i===1){
      row(0,1024,'#071b33');
      for(let x of [18,477])row(17,989,blue,x,12);
      row(28,83,blue,53,401);
      text('GRID',82,39,351,54,black);
      // Hand-lettered 電力 (electric power).
      line('M113 153H406M253 154V300M77 246V211H432V246M114 259H213M114 299H213M296 259H393M296 299H393M111 344H399V474H111ZM113 408H399M251 336V509Q251 557 301 557H390Q433 557 433 503',blue,28);
      line('M81 696H418L386 893Q380 932 287 903M237 594Q232 836 90 932',blue,44);
      stripes(961,35,pink);
    }else if(i===2){
      row(0,1024,pink);rays(252,301,19,'#d6308b');cat();
      row(549,421,black,23,466);
      text('NEKO',43,578,424,181,cream);text('FM',41,782,176,147,pink);
      for(let j=0;j<11;j++)row(927-rand(36,137),151,blue,243+j*19,11);
      row(929,48,black,226,250);
    }else if(i===3){
      row(0,1024,'#130b29');
      row(27,971,scarlet,24,464);row(41,943,black,40,432);
      for(let j=0;j<5;j++){
        const h=j*173+77;
        g.save();g.translate(65,h);
        path('M0 58L194 0L382 58V139L194 83L0 146Z',j%2?pink:scarlet);
        g.restore();
      }
    }else if(i===4){
      row(0,1024,amber);stripes(12,39,black);stripes(972,39,black);
      text('ZONE',31,83,446,103,black);
      text('02',21,226,473,461,black);
      row(731,9,black);text('RESTRICTED',31,779,449,62,black);
      for(let x=32;x<478;){const w=rand(2,11);row(878,62,black,x,w);x+=w+rand(3,9)}
    }else if(i===5){
      row(0,1024,'#3d072e');
      for(let x of [19,466])row(12,996,pink,x,23);
      // 夜行, night service
      line('M212 52L279 86M76 131H439M195 169Q132 293 72 326M143 252V481M322 155Q278 250 202 296M298 217H412Q382 401 204 489M239 292Q313 436 435 474M309 264L337 302',cream,31);
      line('M203 550Q150 618 76 674M221 664L78 810M157 732V966M254 585H421M237 719H445M358 724V913Q358 962 273 938',cream,38);
      row(509,12,pink,71,382);
    }else if(i===6){
      row(0,1024,blue);rays(260,453,29,'#08b5ba');dot(256,351,221,black);
      for(let j=0;j<6;j++){
        g.save();g.translate(256,351);g.rotate(j*PI/3);
        path('M-20 -169H20V160H-20Z M-30 -84L-98 -104L-109 -72L-19 -40Z',blue);g.restore();
      }
      text('POLAR',24,639,463,195,black);text('RELAY   05',34,851,444,78,black);
    }else{
      row(0,1024,violet);rays(263,362,23,'#6222ae');
      dot(256,307,191,cream);row(319,298,violet);eye(256,318,.916);
      text('WATCH',16,500,481,157,black);
      row(696,306,black,17,478);
      text('24/7',37,718,436,235,cream);
    }
    g.globalAlpha=.156;
    for(let n=0;n<4207;n++){
      const x=rand(0,512),y=rand(0,1024);
      row(y,rand(1,6),n%3?black:cream,x,rand(1,9));
    }
    g.globalAlpha=.236;
    for(let y=0;y<1024;y+=7)row(y,2,black);
    g.restore();
  }
  const t=new T.CanvasTexture(c);t.anisotropy=4;
  return t;
}

// Pack normalized UVs into the normal Batch colour slots. The panel atlas
// index is independent of the building underneath or its world orientation.
export function poster(b,x,y,z,w,h,index,rim=ice){
  b.push(x,y,z);
  b.box(0,0,-.283,w+.46,h+.59,.505,ink);
  b.box(0,0,-.077,w+.128,h+.144,.116,rim,11);
  const ix=b.v.length/10;
  for(let [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
    b.vertex(w*(u-.5),h*(v-.5),.018,0,0,1,(u*255<<16)+(v*255<<8)+index,25);
  }
  b.ix.push(ix,ix+1,ix+2,ix,ix+2,ix+3);
  for(let side of [-1,1])for(let sy of [-1,1]){
    b.box(side*(w*.5+.119),sy*h*.446,-.151,.269,h*.092,.649,iron);
    b.box(side*w*.441,sy*(h*.5+.129),-.156,w*.137,.278,.738,steel);
  }
  b.pop();
}
