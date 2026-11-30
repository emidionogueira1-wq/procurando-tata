'use strict';
// Quatro variações de madeira e ladrilho repetidas no mapa do depósito.
const Deposito = (() => {
  const tiles = [];
  function make(seed){
    const c=document.createElement('canvas');c.width=24;c.height=60;
    const g=c.getContext('2d');
    function r(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
    r(0,0,24,24,'#716f70');
    for(let j=0;j<2;j++)for(let i=0;i<2;i++){
      const x=i*12,y=j*12;r(x+1,y+1,11,11,['#aa9990','#baa99a','#a09590','#b6a292'][(i+j+seed)%4]);
      r(x+1,y+1,11,1,'#c8b7a3');r(x+1,y+10,10,1,'#988d85');
      r(x+4,y+4,4,4,'#7d8583');r(x+5,y+5,2,2,'#b4aaa0');
    }
    r(0,24,24,24,'#423d43');for(let i=0;i<4;i++){
      const y=25+i*5;r(1,y,22,4,['#966845','#ac7e52','#8e654c','#bb895b'][(i+seed)%4]);
      r(2,y,20,1,'#d5a873');r(3+(i*3+seed)%9,y+2,6,1,'#795d4b');
    }
    for(let i=0;i<20;i+=2)r(2+i,26+i,3,3,'#b58d65');
    r(0,48,24,12,'#5b4c49');r(1,49,22,2,'#ab7752');r(2,53,21,1,'#786456');
    for(const x of [2,19]){r(x,25,2,34,'#495052');r(x,28,1,1,'#d7ba88');r(x,53,1,1,'#bc9d74')}
    return c;
  }
  function sprite(x,y){const i=(x*7+y*3)&3;return tiles[i]||(tiles[i]=make(i))}
  return {
    final(df){
      const W=31,H=17,g=Array.from({length:H},()=>Array(W).fill('#'));
      function aisle(x1,y1,x2,y2){for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++)g[y][x]='.'}
      for(const row of [1,7,15])aisle(1,row,29,row);
      for(const col of [1,9,19,29])aisle(col,1,col,15);
      // Baías entre as estantes e passagens em anel permitem voltar por outro caminho.
      for(const [x,y] of [[3,3],[11,10],[22,3]])aisle(x,y,x+4,y+2);
      aisle(5,1,5,5);aisle(13,10,13,15);aisle(24,3,24,7);aisle(3,5,3,7);
      aisle(15,7,15,11);aisle(26,1,26,4);g[7][13]='W';g[11][19]='R';g[15][24]='X';
      const sach=[[7,3],[11,12],[22,5]].map(([x,y])=>({x,y,got:0}));
      return {g,W,H,nip:[{x:9,y:15,got:0}],sach,ex:{x:29,y:1},open:false,df,seen:g.map(row=>row.map(()=>0))};
    },
    lamp(g,x,y,on,t){
      g.fillStyle='#33414a';g.fillRect(x-4,y-5,9,12);g.fillRect(x-5,y-6,11,2);g.fillRect(x-5,y+7,11,2);
      g.fillStyle=on?'#ffd281':'#aea99e';g.fillRect(x-3,y-3,6,9);
      g.fillStyle=on?'#fff2bc':'#6b797b';g.fillRect(x-1,y-2,2,6);
      if(on){const light=g.createRadialGradient(x,y,2,x,y,18);light.addColorStop(0,'rgba(255,205,114,.55)');light.addColorStop(1,'rgba(255,171,80,0)');g.fillStyle=light;g.fillRect(x-18,y-18,36,36)}
      else{g.fillStyle='#ffe6a8';g.fillRect(x-1,y-12-Math.round(Math.sin(t*.08)),3,3)}
    },
    floor(g,x,y){g.drawImage(sprite(x,y),0,0,24,24,x*24,y*24,24,24)},
    wall(g,x,y,front){
      const top=y*24-10,img=sprite(x,y);
      g.drawImage(img,0,24,24,24,x*24,top,24,24);
      if(front){g.drawImage(img,0,48,24,12,x*24,top+24,24,10);g.fillStyle='rgba(40,37,52,.26)';g.fillRect(x*24+1,top+34,24,3)}
      if(front&&(x*5+y*3)%13===0){
        const lx=x*24+12,ly=top+21;const glow=g.createRadialGradient(lx,ly,2,lx,ly,22);
        glow.addColorStop(0,'rgba(255,194,100,.65)');glow.addColorStop(1,'rgba(255,171,80,0)');g.fillStyle=glow;g.fillRect(lx-22,ly-22,44,44);
        g.fillStyle='#3d4950';g.fillRect(lx-3,ly-6,7,10);g.fillStyle='#ffe6a5';g.fillRect(lx-2,ly-4,4,6)
      }
    }
  };
})();
