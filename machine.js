// RFX-mod · centimetres, +z up. Toroidal angles run counterclockwise from +x seen from above. Poloidal angles start at
// the outboard midplane: 0 outboard, 90 top, 180 inboard, 270 bottom. Source ids refer to data.js.
// Every number without a source id is an illustrative drawing choice.
(function(root) {
  const END=326.25; // every layer of the cutaway stops here, on the line between two saddle coils
  // [R0, R1, Z0, Z1, turns] of each upper coil, from the outlines in S21. A twin sits below the midplane.
  const MAGNETISING=[
    [97.55,119.05,.45,9.35,8],[97.55,119.05,10.25,19.15,8],[97.55,119.05,20.05,28.95,8],
    [108.9,128.5,32.25,40.95,6],[108.9,128.5,41.85,50.55,6],[108.9,128.5,51.45,60.15,6],
    [114.6,134.2,62.05,70.75,6],[121.4,141,71.65,80.35,6],[127.9,147.5,81.25,89.95,6],
    [142.1,161.7,98.05,106.75,6],[142.1,161.7,107.65,116.35,6],[142.1,161.7,117.25,125.95,6],
    [181.8,189.2,120.7,131.3,4],[210.8,218.2,120.7,131.3,4],[236.3,243.7,120.7,131.3,4],[291.4,298.6,123.2,133.8,2],
    [394.15,398.85,119.25,125.75,1],[394.15,398.85,127.55,134.05,1],
    [399.85,414.35,119.25,125.75,3],[399.85,414.35,127.55,134.05,3]
  ];
  const box4=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
  const step=(R,Z)=>R.map((x,i)=>[x,Z[i]]);
  // Field shaping coils: one or two R,Z outlines each, from S21, with a twin below.
  const SHAPING=[
    [box4(119.9,120.9,.35,25.35),box4(121.6,122.6,.35,25.35)],
    [box4(129.35,130.35,35.25,60.25),box4(131.05,132.05,35.25,60.25)],
    [box4(153.2,160.2,60,68.8)],[box4(182,189,69.4,78.2)],[box4(210.6,217.6,67.2,76)],
    [step([237.8,237.8,241.6,241.6,244.8,244.8,242.9,242.9,241,241,239.1,239.1],[66.9,58.1,58.1,54.1,54.1,62.9,62.9,64.4,64.4,65.4,65.4,66.9])],
    [step([255.9,255.9,259.7,259.7,262.9,262.9,261,261,259.1,259.1,257.2,257.2],[47.1,38.3,38.3,34.3,34.3,43.1,43.1,44.6,44.6,45.6,45.6,47.1])],
    [box4(266.5,273.5,10.8,19.6)]
  ];
  const D={
    R:200, // S1, S2
    plasma:{R:200,a:45.9,glow:{edge:'#f6509e',core:'#ffd6ea'},helix:{n:7,off:.35,r:.4,light:.9}}, // a S1; mode numbers S1; the rest assumed
    tiles:{r0:46.2,r1:47.3,rings:72,per:28,gap:.35}, // 2016 in all S8; 72 x 28 assumed
    vessel:{r0:47.5,r1:50.5}, // outer face S26, 30 mm S7 and S24, 0.475 m S8
    shell:{r0:51.25,r1:51.55,insulation:.2,overlap:23,gapAt:303.5}, // S2, S3; the place of the gap is assumed
    structure:{r0:55.3,skin:57.3,r1:60,gapAt:26.25}, // 47 mm S7, outer radius S21; skin and gap places assumed
    saddle:{n:48,r0:57.55,r1:58.75,w:2.4}, // count and centres S4; 12 x 24 mm section S21, RFX-mod2 file
    tf:{n:48,r0:60.6,r1:66.5,belt:67,w:10}, // count and halves S22; radii and width assumed
    magnetising:MAGNETISING, shaping:SHAPING,
    cut:{end:END,hoops:195,tf:195,saddle:206.25,structure:221.25,shell:240,vessel:255,tiles:271.25},
    scene:{floorZ:-165,floorR:460,dist:2000,zMax:120}
  };

  function build(THREE, paint) {
    const V=(x,y,z)=>new THREE.Vector3(x,y,z),DEG=Math.PI/180,C=D.cut,R=D.R;
    const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
    const rootGroup=new THREE.Group(),pieces=[];

    function piece(part,label,o={}){
      const parent=new THREE.Group();parent.rotation.z=(o.angle||0)*DEG;rootGroup.add(parent);
      const pc=new THREE.Group();
      Object.assign(pc.userData,{part,label,apart:o.apart||V(0,0,0),detach:V(0,0,o.lift||0),front:!!o.front});
      parent.add(pc);pieces.push(pc);return pc;
    }
    // ex: the way a sub-part comes off when its part is taken apart. exo: the way it moves in the exploded view.
    // mode 'front': cut away with its layer. 'peel': cut away in the exploded view too, so the next layer shows.
    function tag(pc,m,o){
      Object.assign(m.userData,{sub:o.sub,ex:(o.ex||V(0,0,0)).clone(),mode:o.mode});
      if(o.exo){m.userData.exo=o.exo.clone();pc.userData.exo=true}
      pc.add(m);return m;
    }
    const add=(pc,g,tone,o)=>tag(pc,paint(g,tone,{part:pc.userData.part}),o);
    const addInst=(pc,g,tone,list,o)=>tag(pc,paint.instanced(g,tone,list,{part:pc.userData.part}),o);
    const turn=(a)=>new THREE.Matrix4().makeRotationZ(a*DEG);
    const inCut=(a,from)=>a>from&&a<END+.01;

    function merge(list){
      const pos=[],nor=[],idx=[];
      for(const g of list){
        const p=g.attributes.position,n=g.attributes.normal,base=pos.length/3;
        for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i))}
        for(let i=0;i<g.index.count;i++)idx.push(base+g.index.getX(i));
      }
      return geometry(pos,nor,idx);
    }
    function geometry(pos,nor,idx){
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      if(nor)g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
      g.setIndex(idx);if(!nor)g.computeVertexNormals();
      return g;
    }
    // A solid ring segment, capped at both ends. Profile is a counterclockwise R,Z polygon.
    function arc(profile,start=0,length=360,steps=Math.max(2,Math.ceil(length/2.5))){
      const p=profile.map(([x,z])=>new THREE.Vector2(x,z)),n=p.length,pos=[],ix=[];
      const point=(v,a)=>pos.push(v.x*Math.cos(a*DEG),v.x*Math.sin(a*DEG),v.y);
      for(let j=0;j<n;j++){
        const base=pos.length/3;
        for(let k=0;k<=steps;k++){
          const a=start+length*k/steps,b=base+2*k;
          point(p[j],a);point(p[(j+1)%n],a);
          if(k<steps)ix.push(b,b+2,b+1,b+1,b+2,b+3);
        }
      }
      if(length<360)for(const end of [0,1]){
        const base=pos.length/3;p.forEach(v=>point(v,start+length*end));
        for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(p,[]))ix.push(base+a,base+(end?c:b),base+(end?b:c));
      }
      return geometry(pos,null,ix);
    }
    // A solid patch of the torus wall between two minor radii, two poloidal and two toroidal angles. The toroidal
    // limits may depend on the poloidal angle, so a leg can keep its width while the torus narrows.
    function patch(r0,r1,t0,t1,f0,f1,nt=Math.max(1,Math.ceil((t1-t0)/4)),nf=Math.max(1,Math.ceil((typeof f1==='number'?f1-f0:6)/2.5))){
      const lo=typeof f0==='function'?f0:()=>f0,hi=typeof f1==='function'?f1:()=>f1;
      const pos=[],nor=[],ix=[],ring=t1-t0>359.9,wrap=ring&&hi(0)-lo(0)>359.9;
      const at=(r,i,j)=>{
        const t=t0+(t1-t0)*i/nt,f=lo(t)+(hi(t)-lo(t))*j/nf,ct=Math.cos(t*DEG),st=Math.sin(t*DEG),cf=Math.cos(f*DEG),sf=Math.sin(f*DEG);
        return {p:[(R+r*ct)*cf,(R+r*ct)*sf,r*st],out:[ct*cf,ct*sf,st],pol:[-st*cf,-st*sf,ct],tor:[-sf,cf,0]};
      };
      function sheet(nu,nv,fn){
        const base=pos.length/3;
        for(let u=0;u<=nu;u++)for(let v=0;v<=nv;v++){const [p,n]=fn(u,v);pos.push(...p);nor.push(...n)}
        const q=(u,v)=>base+u*(nv+1)+v,vec=(a,i)=>V(a[3*i],a[3*i+1],a[3*i+2]);
        const a=vec(pos,q(0,0)),flip=vec(pos,q(1,0)).sub(a).cross(vec(pos,q(0,1)).sub(a)).dot(vec(nor,q(0,0)))<0;
        for(let u=0;u<nu;u++)for(let v=0;v<nv;v++){
          const [a,b,c,d]=[q(u,v),q(u+1,v),q(u,v+1),q(u+1,v+1)];
          flip?ix.push(a,c,b,b,c,d):ix.push(a,b,c,b,d,c);
        }
      }
      const s=(k,a)=>a.map(x=>x*k);
      for(const [r,k] of [[r1,1],[r0,-1]])sheet(nt,nf,(i,j)=>{const q=at(r,i,j);return [q.p,s(k,q.out)]});
      if(!ring)for(const [i,k] of [[0,-1],[nt,1]])sheet(1,nf,(u,j)=>{const q=at(u?r1:r0,i,j);return [q.p,s(k,q.pol)]});
      if(!wrap)for(const [j,k] of [[0,-1],[nf,1]])sheet(nt,1,(i,u)=>{const q=at(u?r1:r0,i,j);return [q.p,s(k,q.tor)]});
      return geometry(pos,nor,ix);
    }
    const width=(cm,r)=>(t)=>cm/(R+r*Math.cos(t*DEG))/DEG; // an arc length as a toroidal angle

    // Plasma: a circular torus. The page draws its light, so only the outer surface matters.
    const pl=piece('plasma','Confined plasma',{lift:8});
    const P=D.plasma,sk=[],sn=[],si=[],N=80,M=144;
    for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
      const t=i/N*2*Math.PI,f=j/M*2*Math.PI,ct=Math.cos(t),cf=Math.cos(f),sf=Math.sin(f);
      sk.push((P.R+P.a*ct)*cf,(P.R+P.a*ct)*sf,P.a*Math.sin(t));sn.push(ct*cf,ct*sf,Math.sin(t));
      if(i<N&&j<M){const a=i*(M+1)+j,b=a+M+1;si.push(a,a+1,b,b,a+1,b+1)}
    }
    add(pl,geometry(sk,sn,si),'plasma',{sub:'Plasma edge'});

    // Graphite tiles: one ring of 28, repeated 72 times round the torus.
    const T=D.tiles,tl=piece('tiles','Tile lining');
    const pitch=360/T.rings,pol=360/T.per,gt=T.gap/T.r1/DEG/2,half=width(T.gap/2,T.r1);
    const tileRing=merge(seq(T.per,k=>patch(T.r0,T.r1,k*pol+gt,(k+1)*pol-gt,t=>half(t),t=>pitch-half(t),4,2)));
    const ringAt=seq(T.rings,k=>END-360+k*pitch).map(a=>(a+360)%360);
    for(const front of [false,true])
      addInst(tl,tileRing,'graphite',ringAt.filter(a=>inCut(a+pitch/2,C.tiles)===front).map(turn),{sub:'Graphite tiles',mode:front?'peel':'back'});

    // A closed torus wall in two lengths: the part the cutaway keeps, and the part it takes.
    function wall(pc,r0,r1,from,tone,sub){
      add(pc,patch(r0,r1,0,360,END-360,from,90),tone,{sub,mode:'back'});
      add(pc,patch(r0,r1,0,360,from,END,90),tone,{sub,mode:'peel'});
    }
    wall(piece('vessel','Vacuum vessel'),D.vessel.r0,D.vessel.r1,C.vessel,'inconel','Vessel wall');

    // Copper shell: open along the inboard midplane, and at one place round the ring, where one end laps over the other.
    const S=D.shell,sh=piece('shell','Copper shell'),g=S.gapAt,ro=S.r1+S.insulation;
    const slit=.35,lap=(r0,r1,f0,f1)=>patch(r0,r1,-180+slit,180-slit,f0,f1,90);
    const sheet={sub:'Copper sheet'};
    add(sh,lap(S.r0,S.r1,END-360,C.shell),'copper',{...sheet,mode:'back'});
    add(sh,merge([lap(S.r0,S.r1,C.shell,g-.2),lap(S.r0,S.r1,g,END)]),'copper',{...sheet,mode:'peel'});
    add(sh,merge([lap(ro,ro+.3,g-S.overlap,g+.5),lap(S.r1,ro,g+.2,g+.5)]),'copper2',{sub:'Overlapping end',mode:'peel'});
    add(sh,lap(S.r1+.01,ro-.01,g-S.overlap,g+.15),'teal',{sub:'Gap insulation',mode:'peel'});

    // Steel structure: an inner skin with a raised pad inside every saddle coil, so the coils lie in open grooves.
    const F=D.structure,K=D.saddle,leg=K.w/((K.r0+K.r1)/2)/DEG,clr=.35,e=.25;
    const inside=t=>3.75-width(K.w+clr,K.r1)(t);
    const pads=merge([[e,45-leg-clr],[45+leg+clr,135-leg-clr],[135+leg+clr,180-e]].map(([a,b])=>patch(F.skin,F.r1,a,b,t=>-inside(t),inside,undefined,3)));
    const cell=360/K.n;
    for(const top of [true,false])for(const near of [false,true]){
      const a0=F.gapAt+(near?180:0),a1=a0+180,shift=top?0:180;
      const name=a=>Math.round(a%360)+'°';
      const pc=piece('structure',(top?'Upper':'Lower')+' quarter, '+name(a0)+' to '+name(a1),{apart:V(0,0,top?60:-60),lift:top?6:-6});
      const skin=(f0,f1)=>patch(F.r0,F.skin,shift+e,shift+180-e,f0,f1);
      const o={sub:'Support skin'},back={...o,mode:'back'},cells=seq(24,k=>a0+(k+.5)*cell);
      if(near){
        add(pc,merge([skin(a0+.1,C.structure),skin(END,a1-.1)]),'steel',back);
        add(pc,skin(C.structure,END),'steel',{...o,mode:'front'});
      }else add(pc,skin(a0+.1,a1-.1),'steel',back);
      // The lower pads are the upper ones turned about the radial axis, which keeps every face outward.
      const flip=new THREE.Matrix4().makeRotationX(Math.PI);
      for(const front of [false,true]){
        const list=cells.filter(a=>inCut(a,C.structure)===front).map(a=>top?turn(a):turn(a).multiply(flip));
        if(list.length)addInst(pc,pads,'steel2',list,{sub:'Window pads',mode:front?'front':'back'});
      }
    }

    // Saddle coils: a closed loop on the torus, 90 degrees tall and one pitch wide.
    const legW=width(K.w,K.r1),edge=width(.06,K.r1),lt=.03;
    const loop=c=>merge([
      patch(K.r0,K.r1,c-45+lt,c+45-lt,t=>-3.75+edge(t),t=>-3.75+legW(t),undefined,1),
      patch(K.r0,K.r1,c-45+lt,c+45-lt,t=>3.75-legW(t),t=>3.75-edge(t),undefined,1),
      ...[[c-45+lt,c-45+leg],[c+45-leg,c+45-lt]].map(([a,b])=>patch(K.r0,K.r1,a,b,t=>-3.75+legW(t),t=>3.75-legW(t),1,3))
    ]);
    // The inboard coils stay in place in the exploded view: moved towards the axis, neighbours would run into each other.
    const loops=[['Outboard coil',0,V(95,0,0)],['Top coil',90,V(0,0,120)],['Inboard coil',180,V(0,0,0)],['Bottom coil',270,V(0,0,-120)]].map(([sub,c,exo])=>({sub,exo,g:loop(c)}));
    for(let j=0;j<K.n;j++){
      const q=j*cell,pc=piece('saddle','Set at '+q+'°',{angle:q,front:inCut(q,C.saddle)});
      for(const {sub,exo,g} of loops)add(pc,g,'teal',{sub,exo});
    }

    // Toroidal field coils: two halves that meet at the midplane, with assumed belts.
    const B=D.tf,upright=g=>g.rotateX(Math.PI/2).translate(R,0,0);
    const bevel=(a,b,w,c)=>[[a+c,-w/2],[b-c,-w/2],[b,-w/2+c],[b,w/2-c],[b-c,w/2],[a+c,w/2],[a,w/2-c],[a,-w/2+c]];
    const halfTurn=s=>upright(arc(bevel(B.r0,B.r1,B.w,.6),s>0?180.35:.35,179.3,36));
    const belts=s=>merge([-2.9,2.9].map(y=>upright(arc(box4(B.r1+.02,B.belt,y-.9,y+.9),s>0?180.5:.5,179,36))));
    // rotateX turns the sweep over, so the half drawn from 180 degrees could be the lower one: read it from the shape.
    const parts=[1,-1].map(s=>{const g=halfTurn(s);g.computeBoundingBox();return {up:g.boundingBox.max.z>30?1:-1,g,b:belts(s)}});
    for(let j=0;j<B.n;j++){
      const q=(j+.5)*360/B.n,pc=piece('tf','Coil at '+q+'°',{angle:q,front:inCut(q,C.tf)});
      for(const {up,g,b} of parts){
        const name=up>0?'Upper':'Lower',exo=V(0,0,190*up);
        add(pc,g,'copper',{sub:name+' half',ex:V(0,0,34*up),exo});
        add(pc,b,'steel2',{sub:name+' belts',ex:V(0,0,62*up),exo});
      }
    }

    // Poloidal field coils: full hoops. Those outside 1.7 m open with the cutaway.
    const below=p=>p.map(([x,z])=>[x,-z]).reverse();
    const soft=([a,b,c,d],k)=>[[a+k,c],[b-k,c],[b,c+k],[b,d-k],[b-k,d],[a+k,d],[a,d-k],[a,c+k]];
    function hoop(part,outlines,tone,sub,travel){
      const xs=outlines.flat().map(p=>p[0]),zs=outlines.flat().map(p=>p[1]);
      const mid=a=>(Math.min(...a)+Math.max(...a))/2,wide=Math.min(...xs)>170;
      for(const s of [1,-1]){
        const pc=piece(part,(s>0?'Upper':'Lower')+' coil, R '+(mid(xs)/100).toFixed(2)+' m, Z '+(s>0?'+':'−')+(mid(zs)/100).toFixed(2)+' m',{apart:V(0,0,s*travel),lift:s*10});
        const list=outlines.map(p=>s>0?p:below(p));
        if(wide){
          add(pc,merge(list.map(p=>arc(p,END-360,C.hoops+360-END))),tone,{sub,mode:'back'});
          add(pc,merge(list.map(p=>arc(p,C.hoops,END-C.hoops))),tone,{sub,mode:'front'});
        }else add(pc,merge(list.map(p=>arc(p))),tone,{sub});
      }
    }
    for(const [a,b,c,d] of D.magnetising)hoop('magnetising',[soft([a,b,c,d],.6)],'bronze','Copper winding',330);
    for(const o of D.shaping)hoop('shaping',o,'copper2','Shaping turns',250);

    rootGroup.traverse(m=>{if(m.isMesh&&!m.geometry.boundingBox){m.geometry.computeBoundingBox();m.geometry.computeBoundingSphere()}});
    return {root:rootGroup,pieces};
  }

  // The line drawing behind the overview: the coils seen from the home view.
  function art(D){
    const az=-68*Math.PI/180,el=26*Math.PI/180,n=(x)=>x.toFixed(1);
    const put=(x,y,z)=>n(-x*Math.sin(az)+y*Math.cos(az))+' '+n(-(z*Math.cos(el)-(x*Math.cos(az)+y*Math.sin(az))*Math.sin(el)));
    const curve=(k,fn)=>'M'+Array.from({length:k},(_,i)=>put(...fn(i/k*2*Math.PI))).join('L')+'Z';
    const hoop=(r,z)=>curve(48,a=>[r*Math.cos(a),r*Math.sin(a),z]);
    const ring=q=>curve(28,a=>[(D.R+64*Math.cos(a))*Math.cos(q),(D.R+64*Math.cos(a))*Math.sin(q),64*Math.sin(a)]);
    return {viewBox:'-425 -300 850 600',svg:
      '<path d="'+Array.from({length:24},(_,j)=>ring((j+.5)*Math.PI/12)).join('')+'"/>'
      +'<path class="stack" d="'+[125,85,45,0,-45,-85,-125].map(z=>hoop(Math.abs(z)>100?152:115,z)).join('')+'"/>'
      +'<path class="bands" d="'+[127,-127].map(z=>hoop(404,z)).join('')+'"/>'};
  }
  root.MachineGeometry={build,D,art};
})(globalThis);
