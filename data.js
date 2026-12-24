// Public evidence for RFX-mod. A drawing choice is never a measured machine dimension.
(function(root) {
  const sources=[
    ['Results overview 2008','Overview of RFX-mod results (OV/5-2Ra)','Consorzio RFX, IAEA Fusion Energy Conference','https://wippl.wisc.edu/pub_files/journal/Martin646.pdf#page=1','2008','Major and minor radius, plasma volume, design current, start of RFX-mod (p. 1), pulse length (p. 6), helical states (pp. 6–8).'],
    ['Radii of the walls','Active feedback recovery from disruptions in RFX-mod','arXiv 1503.00852','https://arxiv.org/pdf/1503.00852#page=3','2015','Radii and time constants of vessel, shell and structure (pp. 3–4), saddle coil turns and tokamak field (p. 31).'],
    ['Rebuild 2004','RFX: new tools for real-time MHD control (FT/P7-9)','IAEA, 20th Fusion Energy Conference','https://www-pub.iaea.org/MTCD/Meetings/PDFplus/fusion-20-preprints/FT_P7-9.pdf#page=3','2004','Copper shell, its gaps and overlap, saddle coils and their place under the toroidal coils (p. 3), the fire (p. 1).'],
    ['Active control 2006','Recent results from real-time active control of MHD modes in RFX-mod (FT/P5-1)','IAEA, Fusion Energy Conference 2006','https://www-pub.iaea.org/MTCD/Meetings/FEC2006/ft_p5-1.pdf#page=2','2006','Saddle coil radius, centres and ratings, one amplifier per coil, sensors (pp. 1–3), design pulse (p. 7).'],
    ['First results 2006','RFX-mod first results (EX/7-3)','IAEA, Fusion Energy Conference 2006','https://www-pub.iaea.org/MTCD/Meetings/FEC2006/ex_7-3.pdf#page=2','2006','Shell gaps, and the drop of the shell time constant from 450 to 50 ms (p. 2).'],
    ['Results overview 2010','RFX-mod overview (OV/5-3Ra)','IAEA, Fusion Energy Conference 2010','https://www-pub.iaea.org/mtcd/meetings/PDFplus/2010/cn180/cn180_papers/ov_5-3ra.pdf#page=2','2010','Ohmic heating (p. 2), tokamak pulses (p. 3), electron temperature (pp. 4 and 12).'],
    ['Vessel complex','The new vessel complex for the RFX-mod2 experiment, abstract record','CNR ExploRA','https://explore.cnr.it/resource/item/387432','2023','Material and thickness of the RFX-mod vessel, shell and support structure. Only the abstract was read.'],
    ['Vacuum system','The vacuum and gas inlet systems for the RFX fusion experiment, abstract record','CNR ExploRA','https://explore.cnr.it/resource/item/127631','1990','A vessel minor radius of 0.475 m, without saying which face, 2016 graphite tiles, pumping groups of the original RFX. Only the abstract was read.'],
    ['Pinch review','The reversed field pinch','Nuclear Fusion 61, 023001','https://wippl.wisc.edu/pub_files/journal/Marelli1312.pdf#page=5','2021','Air core, shell time formula, and most of the toroidal flux made by the plasma (p. 5), vessel alloy (p. 46), full graphite coverage (p. 49).'],
    ['Upgrade status 2021','Status of the upgrade of RFX-mod2, poster','IAEA, Fusion Energy Conference 2020','https://conferences.iaea.org/event/214/contributions/17592/attachments/10270/14497/Poster_IAEA2021-RFX-mod2-vfinal.pdf','2021','Plasma and shell radii before and after the upgrade, gaps in the reused support structure, new tile rings.'],
    ['Upgrade paper','RFX-mod2 and the NEFERTARI project (EX-C 3070)','IAEA, conference CN-316','https://conferences.iaea.org/event/392/papers/36080/files/13394-RFX-mod2_NEFERTARI_paper_final_v0.pdf#page=2','Describes work during 2025','Assembly of RFX-mod2 and the saddle coil network it keeps (pp. 1–2).'],
    ['Upgrade poster','RFX-mod2 and the NEFERTARI project, poster','IAEA, conference CN-316','https://conferences.iaea.org/event/392/contributions/36080/attachments/20053/36296/Marrelli_EX-C_3070_Poster.pdf','Describes work during 2025','Expected dates: rebuilding in 2026, plasma in 2027.'],
    ['Plants workshop','From RFX-mod to RFX-mod2: revamping of the technological plants, abstract','NEFERTARI workshop, Indico','https://indico.global/event/15097/contributions/148795','2026-03-25','2 MA reached.'],
    ['Upgrades page','Upgrades from RFX-mod to RFX-mod2','Consorzio RFX','https://www.igi.cnr.it/en/?p=7330','Undated','Thickness of the old aluminium shell, vessel alloy.'],
    ['Operation dates','RFX','CNR-ISTP','https://www.istp.cnr.it/?p=1481','Undated','Operation from 1992 to 1999 and from 2004 to 2016.'],
    ['Pinch parameters','Hybrid reactors based on RFP, slides','ENEA event, R. Piovan','https://eventi.enea.it/images/presentazioni2024/2024_12_11_funfi_it/3_R._Piovan.pdf#page=5','2024-12-11','Toroidal field on the axis and at the edge, density range (p. 5). The slide names no discharge.'],
    ['Lawson survey','Progress toward fusion energy breakeven and gain as measured against the Lawson criterion','arXiv 2105.10954','https://arxiv.org/pdf/2105.10954#page=24','2021','Density, temperature and confinement time by discharge (Table VII, p. 24), lowest triple product for ignition (Table III, p. 11).'],
    ['High current 2008','High current regimes in RFX-mod','Plasma Physics and Controlled Fusion 50, 124031','https://plasma2.physics.wisc.edu/pub_files/journal/Valisa638.pdf#page=9','2008','The 2.5 ms confinement time covers electrons only, and the ion temperature could not be estimated (p. 9).'],
    ['Magnetising winding','Design and manufacture of the RFX magnetizing winding, abstract page','Fusion Technology 15, 938–944','https://wx1.ans.org/pubs/journals/fst/a_39814','1989','40 coils in 17 blocks, 200 turns, 15 Wb, 50 kA, conductor and insulation. Only the abstract was read.'],
    ['Field shaping winding','Design development and construction of the RFX field shaping winding, abstract page','Fusion Technology 15, 1032–1038','https://wx1.ans.org/pubs/journals/fst/a_39828','1989','16 coils of 24 turns, 6.25 kA, largest diameter, supports. Only the abstract was read.'],
    ['Coil outlines','FRIDA code repository, RFX conductor outlines','GitHub, matteobonotto/frida','https://github.com/matteobonotto/frida','Commit e6efe66, read December 2026','Outlines and turns of every poloidal field coil, saddle coil section (from its RFX-mod2 file), outer radius of the structure. Input to a physics model, not an engineering drawing. It is the only source found for these positions.'],
    ['Toroidal winding','The RFX toroidal field winding design, abstract','IEEE Transactions on Magnetics','https://doi.org/10.1109/20.11463','1988','48 coils, each of two halves connected by demountable joints at the midplane, for the original RFX. Steel belts took the expansion forces and kept the coils in grooves of the old aluminium shell. Only the abstract was read.'],
    ['Air-core drive','Current diffusion in the RFX magnetizing winding, abstract','IEEE Transactions on Magnetics','https://doi.org/10.1109/20.11534','1988','How the air-core winding induces the plasma current. Only the abstract was read.'],
    ['Vessel wall','Recent results of the RFX-mod programme (EX/P5-23)','IAEA, Fusion Energy Conference 2016','https://conferences.iaea.org/event/98/contributions/12310/attachments/6618/8013/2016_IAEA_paper_puiatti_2.pdf#page=3','2016','Inconel vessel with a honeycomb structure, 3.0 cm thick (p. 3).'],
    ['Coil sheet','RFX-mod2 and its magnetic configuration','Consorzio RFX','https://www.igi.cnr.it/wp-content/uploads/2020/03/RFX-magnetc-confinement-.pdf#page=1','2020','Drawings of the four coil systems, without dimensions.'],
    ['Control experience','Control system optimization techniques, the RFX-mod experience','IEEE-NPSS Real Time Conference','https://indico.global/event/6793/contributions/56158/attachments/28277/49062/CR_PosterSession1_054.pdf#page=1','2016','Outer surface of the vessel at 0.505 m, and a second, different radius for the saddle coils (p. 1).'],
    ['Helical states','Confinement in helical states of RFX-mod (EX/P3-9)','IAEA, Fusion Energy Conference 2008','https://www-pub.iaea.org/MTCD/Meetings/FEC2008/ex_p3-9.pdf#page=3','2008','Electron temperature of about 1 keV in helical states (p. 3).'],
    ['First wall reuse','First-wall design for RFX-mod2, abstract page','CNR-ISTP','https://www.istp.cnr.it/?p=8901','Undated','2016 tiles held by keys with bayonets, as in the original layout. Only the abstract was read.'],
    ['Tokamak H-mode','RFX-mod summary slide (OV/P-2)','IAEA, Fusion Energy Conference 2016','https://conferences.iaea.org/event/98/contributions/12390/attachments/6496/7885/summary_slide_OV_Zuin_def.pdf','2016','High confinement in tokamak plasmas with an electrode at the edge.']
  ];
  const SOURCES=sources.map(([short,title,who,url,date,gives],i)=>({id:'S'+(i+1),short,title,who,url,date,gives,accessed:'2026-12-22'}));
  const GROUPS=[{id:'inside',name:'Plasma and tiles'},{id:'boundary',name:'Vessel, shell and structure'},{id:'field',name:'Magnetic system'}];
  const a='assumed',u='awaiting',d='derived';
  const PARTS=[],SUBMAP={},SUBDOCS={};
  function part(id,name,group,count,color,what,specs,know,basis=a){
    PARTS.push({id,name,group,count,color,what,specs,know,basis,connects:[]});
  }
  function sheet(id,sub,rows,note,key=id+'|'+sub){
    SUBMAP[id+'|'+sub]=key;
    SUBDOCS[key]={title:sub,rows,note};
  }

  part('plasma','Plasma','inside',1,'#f6509e','A ring of hot, electrically charged gas. A large current flows through it, and the field of that current does most of the confining. This arrangement is called a pinch.',[
    ['Major radius','2 m',['S1','S2']],['Minor radius','0.459 m',['S1','S2']],['Current reached','2 MA','S13'],['Design current','2 MA','S1'],['Volume','about 10 m³','S1'],
    ['Pulse length reached','about 0.5 s','S1'],['Design pulse','250 ms','S4'],['Highest core electron temperature','about 1.5 keV','S6'],['Electron density','10¹⁹ to 10²⁰ m⁻³','S16'],
    ['Field on the axis','1.9 T','S16'],['Toroidal field at the edge','−20 mT','S16'],['Heating','Ohmic, by its own current','S6'],['Measured ion temperature',null,u]
  ],'The minus sign at the edge is the reversal: there the toroidal field points the other way. The drawn helix stands for the hot region of a helical state. It is not visible light. No opened source describes the colour, so the pink is a drawing choice.','spec');
  sheet('plasma','Plasma edge',[['Section','Circular','S1'],['Torus volume','2π² × 2 × 0.459² = 8.3 m³',d],['Helix','7 turns the short way in 1 lap of the ring','S1'],['Helix offset and width','0.35 and 0.40 of the minor radius',a],['Direction of twist','Drawn one way',a]],'The published volume is rounded to about 10 m³. The simple torus formula gives less.');

  part('tiles','Graphite tiles','inside',1,'#364e69','Graphite tiles cover the whole inner face of the vessel. They take the heat where the plasma touches the wall.',[
    ['Tiles','2016',['S8','S28']],['Material','Polycrystalline graphite','S9'],['Coverage','Full','S9'],['Local peak load, locked modes','up to 40 MW/m²','S4'],
    ['Room between plasma and vessel','475 − 459 = 16 mm',d],['Tile thickness and size',null,u]
  ],'The count comes from the original RFX. RFX-mod got thinner tiles, but no opened source gives the new thickness.');
  sheet('tiles','Graphite tiles',[['Mounting','Keys with bayonets','S28'],['Rings and tiles per ring','72 × 28',a],['Check on the count','72 × 28 = 2016',d],['Thickness shown','11 mm',a]],'The arithmetic matches the published total, but the split into 72 rings of 28 is a guess. Keys and bayonets are not drawn.');

  part('vessel','Vacuum vessel','boundary',1,'#b9b3a6','A closed metal ring that keeps air away from the plasma. It resists currents, so magnetic fields pass through it within a few milliseconds.',[
    ['Material','Inconel 625',['S7','S9','S14']],['Overall wall thickness','30 mm',['S7','S24']],['Wall build-up','Honeycomb structure','S24'],['Minor radius in a 1990 paper','0.475 m','S8'],['Mean minor radius','0.490 m','S2'],
    ['Outer minor radius','0.505 m','S26'],['Inner minor radius','505 − 30 = 475 mm',d],['Magnetic time constant','about 3 ms','S2'],['Skin thickness',null,u],['Port count and sizes',null,u]
  ],'The real wall has a honeycomb structure. It is drawn solid for simplicity. The 1990 paper does not say which face its 0.475 m describes. The other figures show that it is the inner one. RFX-mod2 removes this vessel.','spec');
  sheet('vessel','Vessel wall',[['Radii check','(475 + 505) ÷ 2 = 490 mm',d],['Pumping, original RFX','12 groups','S8'],['Openings','Not drawn',a]],'The real vessel has many ports for pumps and diagnostics. None is drawn, because the counts and sizes found belong to RFX-mod2.');

  part('shell','Copper shell','boundary',1,'#cc6637','A thin copper sheet close around the vessel. Currents induced in it push back on a plasma that starts to move, which gives the saddle coils time to act.',[
    ['Thickness','3 mm',['S3','S7']],['Inner minor radius','0.5125 m','S2'],['Shell to plasma ratio','1.11','S3'],['Ratio check','0.512 ÷ 0.459 = 1.115',d],
    ['Time constant, vertical field','50 ms','S1'],['Time constant, by formula','100 ms',['S2','S9']],['Earlier shell','Aluminium, 5 cm',['S3','S14']],['Earlier ratio','1.24','S3'],['Earlier time constant','450 to 500 ms',['S1','S5']]
  ],'Both time constants describe the same shell. The 50 ms is the time a vertical field needs to get through. The 100 ms is a formula: magnetic constant × conductivity × radius × thickness. A changing field needed about ten times longer to get through the thick shell of the first RFX.','spec');
  sheet('shell','Copper sheet',[['Gap round the ring','1',['S3','S5']],['Gap along the ring','1',['S3','S5']],['Side of the long gap','Inboard midplane',a],['Outer minor radius','512.5 + 3 = 515.5 mm',d]],'The gaps stop currents from flowing all the way round. A 2010 paper mentions two gaps round the ring. The 2004 and 2006 papers describe the hardware and give one.');
  sheet('shell','Overlapping end',[['Overlap','23° along the ring','S3'],['Place on the ring','Front side',a],['Joining step','Simplified',a]],'One end of the sheet laps over the other, so the gap leaves less of a hole in the shielding.');
  sheet('shell','Gap insulation',[['Thickness','2 mm','S3'],['Material',null,u]],'It keeps the two overlapping ends apart electrically.');

  part('structure','Support structure','boundary',4,'#d6d9df','A steel ring around the shell. It carries the 192 saddle coils.',[
    ['Material','AISI 304L stainless steel','S7'],['Thickness','47 mm','S7'],['Outer minor radius','0.600 m','S21'],['Inner minor radius','600 − 47 = 553 mm',d],
    ['Time constant','24 ms','S2'],['Gaps round and along','2 and 2','S10'],['Pieces drawn','2 × 2 = 4 quarters',d],['Bearing structure',null,u]
  ],'The gaps are published for RFX-mod2, which reuses this structure. Where they lie is assumed.','spec');
  sheet('structure','Support skin',[['Thickness shown','20 mm',a],['Place of the gaps','Midplane, 26° and 206°',a]],'The skin runs behind the coils.');
  sheet('structure','Window pads',[['Thickness shown','27 mm',a],['Skin and pad','20 + 27 = 47 mm',d],['Groove shape','Open, square',a]],'One pad fills the window of each saddle coil. One 2004 paper says the coils are housed in the structure. The shape of the grooves is a guess.');

  part('saddle','Saddle coils','field',48,'#34818e','A net of 192 separate coils covers the whole torus. Each has its own amplifier, so the control system can correct the field at every spot.',[
    ['Coils','192',['S3','S4']],['Layout','48 round the ring × 4 = 192',d],['Turns per coil','60',['S2','S3']],['Current','400 A',['S3','S4']],['Voltage','650 V','S4'],
    ['Strength','60 × 400 A = 24 kA-turn',d],['Steady field at the plasma edge','50 mT','S4'],['Amplifier response','under 1 ms','S4'],['Minor radius','0.581 m','S4'],['Radius in a later paper','0.6 m','S26']
  ],'Each set holds the four coils at one place on the ring. Coil centres sit every 7.5° along the ring and every 90° around it. The model draws each winding as one band without separate turns.','spec');
  PARTS[PARTS.length-1].tally=['×192','48 sets of 4']; // one drawn piece is a set of four coils
  const coil=(sub,at,extra)=>sheet('saddle',sub,[['Centre angle',at,'S4'],['Section, RFX-mod2 file','12 × 24 mm','S21'],['Span along the ring','360° ÷ 48 = 7.5°',d],['Span around it','360° ÷ 4 = 90°',d]],extra);
  coil('Outboard coil','0°','The widest of the four, because the torus is longest on this side.');
  coil('Top coil','90°','Its straight sides narrow towards the central axis.');
  coil('Inboard coil','180°','The narrowest coil. It stays in place in the exploded view, because neighbours would meet if they moved inwards.');
  coil('Bottom coil','270°','A mirror image of the top coil.');

  part('tf','Toroidal field coils','field',48,'#c8743f','Upright rings around the torus. In a pinch the plasma current makes most of the field along the ring. These coils supply and control the small part at the edge.',[
    ['Coils','48','S22'],['Build','Two halves joined at the midplane','S22'],['Pitch','360° ÷ 48 = 7.5°',d],['Separately fed groups','12',['S3','S4']],['Coils per group','48 ÷ 12 = 4',d],
    ['Field in tokamak pulses','0.55 T','S2'],['Shape','Upright circular rings','S25'],['Radii drawn','0.606 to 0.670 m',a],['Width drawn','100 mm',a],['Turns, current and conductor',null,u]
  ],'The count and the two-part build come from the design of the original RFX. No opened source gives their size. The drawn size is inferred: it fills the space between the structure and the nearest shaping coil.');
  for(const s of ['Upper','Lower']){
    sheet('tf',s+' half',[['Joint','At the midplane','S22'],['Radial depth drawn','59 mm',a],['Space available','674 − 600 = 74 mm',d]],'Demountable joints connect the two halves, so a coil can come off a closed ring. The joints are not drawn.');
    sheet('tf',s+' belts',[['Material, original RFX','Stainless steel','S22'],['Belts on RFX-mod',null,u],['Belts drawn','2 per coil',a],['Section drawn','18 × 5 mm',a]],'On the original RFX, belts took the expansion forces and kept the coils in grooves of the aluminium shell. RFX-mod removed that shell, so it is not confirmed that belts remain.');
  }

  part('magnetising','Magnetising winding','field',40,'#ce8047','The primary of an air-core transformer. It is charged slowly. When its current is made to fall fast, the changing flux drives the current in the plasma.',[
    ['Coils','40 in 17 blocks','S19'],['Turns','200','S19'],['Turns check','2 × 100 = 200',d],['Flux','15 Wb','S19'],['Peak current','50 kA','S19'],['Total','200 × 50 kA = 10 MA-turn',d],
    ['Core','Air',['S9','S23']],['Largest diameter','over 8 m','S19'],['Largest diameter drawn','2 × 4.1435 = 8.29 m',d],['Conductor','Solid copper','S19'],['Supports',null,u]
  ],'Every coil is drawn at the outline used in a physics model of the machine. That model is the only source for the positions. The coil names on this page describe where each one sits and are not official names.','spec');
  sheet('magnetising','Copper winding',[['Position and size','Model outlines','S21'],['Turns per coil','1 to 8','S21'],['Insulation','Polyimide and glass with epoxy','S19'],['Corner rounding','6 mm',a]],'Separate turns, leads and joints are not drawn.');

  part('shaping','Field shaping coils','field',16,'#e0a15c','Horizontal hoops close around the toroidal coils. They set the vertical field that keeps the plasma centred.',[
    ['Coils','16',['S20','S21']],['Turns per coil','24',['S20','S21']],['Peak current','6.25 kA','S20'],['Strength per coil','24 × 6.25 kA = 150 kA-turn',d],
    ['Largest diameter','5.5 m','S20'],['Largest diameter drawn','2 × 2.735 = 5.47 m',d],['Supports','24 places per coil','S20']
  ],'They form eight pairs, one coil above and one below. The two pairs nearest the axis are tall and thin, with two layers. Supports are not drawn.','spec');
  sheet('shaping','Shaping turns',[['Position and size','Model outlines','S21'],['Insulation','Glass fibre with epoxy','S20'],['Two innermost pairs','Two layers, 7 mm apart','S21']],'The stepped outline of two pairs comes from the same model.');

  const JOINS=[
    ['plasma','tiles','The tiles face the plasma across a few millimetres and take the heat where it touches.','S9'],
    ['tiles','vessel','The tiles are fixed to the inner face of the vessel.',['S8','S28']],
    ['vessel','shell','The shell surrounds the vessel with a gap of 512.5 − 505 = 7.5 mm.',d],
    ['shell','structure','The structure surrounds the shell. How the shell is held is not drawn.','S7'],
    ['saddle','structure','The structure carries the coils in its wall.',['S3','S7']],
    ['saddle','tf','The upright sides of the saddle coils lie directly under the toroidal coils.','S3'],
    ['saddle','plasma','The coils correct the field at the plasma edge, by feedback.','S4'],
    ['shell','plasma','Currents induced in the shell slow down any movement of the plasma.','S3'],
    ['magnetising','plasma','The changing flux drives the plasma current without contact.','S23'],
    ['tf','plasma','These coils act on the field that runs along the ring.','S2'],
    ['tf','structure','The rings enclose the structure. Their mounts were not found and are not drawn.',a],
    ['shaping','tf','The nearest shaping coil clears the drawn toroidal belts by about 3 mm.',d],
    ['shaping','magnetising','Both windings are sets of horizontal hoops. The magnetising coils lie further from the plasma.','S21']
  ].map(([x,y,n,tag])=>{for(const p of PARTS)if([x,y].includes(p.id))p.connects.push(p.id===x?y:x);return[x,y,n,[].concat(tag)]});
  const ORDER={
    tf:{tag:a,steps:[
      {subs:['Upper belts','Lower belts'],say:'Take off the belts, if fitted'},
      {subs:['Upper half','Lower half'],say:'Open the joints at the midplane'}
    ]}
  };
  const GLOSSARY=[
    ['Pinch','A plasma held together mainly by the magnetic field of its own current.'],
    ['Reversed field','A toroidal field that points the other way at the edge than in the centre.'],
    ['Toroidal','Following the long way around the ring.'],
    ['Poloidal','Following the short way around the ring.'],
    ['Saddle coil','A coil bent to lie flat on the ring, like a saddle on a horse.'],
    ['Midplane','The horizontal plane through the middle of the ring.'],
    ['Outboard','On the side furthest from the central axis.'],
    ['Inboard','On the side closest to the central axis.'],
    ['Ohmic','Heating by the electrical resistance of the plasma, as in a wire.'],
    ['Time constant','How long a metal wall holds back a change in the magnetic field.']
  ].map(([term,def])=>({id:term.toLowerCase().replace(/ /g,'-'),term,def,match:new RegExp('\\b'+term+'(?:s|es)?\\b','i')}));
  const NOT_DRAWN=[
    ['Ports and pumps','No opened source gives the number or size of the RFX-mod ports. The figures found belong to RFX-mod2.',u],
    ['Bearing structure and coil supports','Their shape, and the mass and height of the machine, were not found.',u],
    ['Busbars and coil leads','No layout was found.',u],
    ['Magnetic sensors','Each saddle coil has a probe on the vessel and one on the shell. They are too small to show here.','S4'],
    ['Power supplies','Each saddle coil has its own amplifier. None of the supplies is drawn.','S4']
  ];
  const VESSEL_VIEW={label:'Vacuum vessel',parts:['vessel']};

  const UI={
    fullName:'RFX-mod, a reversed-field pinch',file:'RFX-mod',plate:'RFX-MOD',
    scope:'Reference only. This model shows RFX-mod in Padova as it ran from 2004 to 2016. Plasma, vessel, shell, saddle coils and poloidal coils follow published numbers. The toroidal coils, tile layout, grooves and gap positions are schematic. Nothing here is a construction drawing.',
    helpChoose:'Click a part or use the component list. Double-click to inspect it. The search also finds values and sources.',
    helpExtra:[['Cutaway layers','C opens the front of the machine. Each layer is cut a little further than the one outside it. All layers end on the same plane at the right.']],
    plasmaSwatch:'#f6509e',
    name:'RFX-mod',model:'2004–16',kind:'Reversed-field pinch',place:'Consorzio RFX, Padova, Italy',
    about:'RFX-mod confined a plasma with a field made mostly by the plasma current. Its 192 saddle coils corrected the field at the wall during the pulse. The machine now serves as the base for RFX-mod2.',
    aboutTags:['S1','S4','S15'],
    example:{label:'Look at the wall layers',hash:'#view=-112,12,16,178,-119,36'},
    guideTitle:'How RFX-mod works',
    guideIntro:'Follow these steps to see how the machine makes, holds and controls a pinch.',
    guide:[
      {name:'The pinch',hash:'#cut=1',text:'The magnetising winding drives up to 2 MA through the plasma. The resistance of the plasma turns part of the current into heat, and the field of the current squeezes the plasma. RFX-mod reaches currents like those of large tokamaks, but its coils apply a toroidal field about ten times smaller.',tags:['S1','S6','S13']},
      {name:'Field reversal',hash:'#part=tf',text:'At the edge the toroidal field points the other way: 1.9 T on the axis and −20 mT at the edge on one published slide. The plasma current makes most of this field. The coils supply and control only the small part at the edge. The reversal gives the pinch its name.',tags:['S9','S16']},
      {name:'The wall layers',hash:'#view=-112,12,16,178,-119,36',text:'From the plasma outwards: graphite tiles, the vessel, the copper shell, the steel structure and the saddle coils in its grooves. The shell is only 3 mm thick.',tags:['S2','S3','S7','S8']},
      {name:'Feedback control',hash:'#part=saddle',text:'The shell slows an instability for tens of milliseconds. In that time the sensors see it, and each of the 192 saddle coils gets its own current to hold it down.',tags:['S3','S4']},
      {name:'The helical state',hash:'#part=plasma',text:'At high current the plasma can settle into a helix. In one lap of the ring it turns seven times the short way round. The core then reaches about 1 keV. The drawn helix shows the hot region and not visible light.',tags:['S1','S27']},
      {name:'Running as a tokamak',text:'The same machine also ran as a tokamak, at 120 kA for up to 1.2 s with 0.55 T. With an electrode at the edge it reached a high confinement state.',tags:['S2','S6','S29']},
      {name:'RFX-mod2',text:'RFX-mod stopped in 2016. The new version removes the vessel and makes the steel structure vacuum tight. The shell stays at 0.512 m while the plasma grows from 0.459 to 0.490 m, so the ratio falls from 1.11 to 1.04. A project poster expects the first plasma in 2027. No report of a first plasma was found (December 2026).',tags:['S10','S11','S12','S15']}
    ],
    keyRefs:['S1','S3','S4','S13'],
    keyFigures:[['plasma','Major radius','Major radius'],['plasma','Current reached','Plasma current'],['saddle','Coils','Saddle coils'],['shell','Thickness','Copper shell']],
    apartTurn:{tf:50},
    materials:[['graphite','Graphite tiles'],['inconel','Inconel vessel'],['copper','Copper shell and toroidal coils'],['steel','Steel support structure'],['steel2','Steel pads and belts'],['teal','Saddle coils and insulation'],['bronze','Magnetising winding'],['copper2','Field shaping coils']],
    voiceExample:'copper shell'
  };
  // The Lawson chart. The first note says how this machine's own point was estimated.
  const LAWSON={
    lead:'A power plant needs hot, dense plasma that keeps its heat. The chart combines the three in one number, the triple product.',t:[.05,100],n:[1e14,1e23],
    curve:{name:'Ignition line, D–T',label:['D–T ignition',20,2.2e22],what:'Our own calculation from the published fusion rate, for a clean 50:50 fuel. Lowest at 3.0 × 10²¹ near 14 keV',tag:'derived',
      points:[[4.6,3.64e22],[5,1.64e22],[6,7.55e21],[7,5.26e21],[8,4.24e21],[10,3.35e21],[12,3.04e21],[14,2.95e21],[17,3.04e21],[20,3.28e21],[25,3.9e21],[30,4.74e21],[40,7.03e21],[50,1.02e22],[70,1.94e22],[100,4.22e22]]},
    points:[
      {name:'RFX-mod',what:'2008, shot 24063',t:1,n:7.5e16,tag:['S17','derived'],kind:'own',at:[10,14,'start']},
      {name:'MST',what:'2009, reversed-field pinch',t:1.3,n:1.9e17,tag:'S17',kind:'ref',at:[8,-6,'start']},
      {name:'ZETA',what:'1957, toroidal pinch',t:.09,n:9e14,tag:'S17',kind:'ref'}
    ],
    notes:[
      ['RFX-mod shot 24063: 3 × 10¹⁹ m⁻³ × 1.0 keV × 0.0025 s = 7.5 × 10¹⁶. The survey took the ion temperature from the electrons.',['S17']],
      ['The original paper calls 2.5 ms an electron confinement time and does not tie it to this shot. Treat the point as an estimate.',['S18']],
      ['The survey gives 2.9 × 10²¹ keV s m⁻³ at 14 keV as the lowest value for ignition. Our curve agrees with it. MST and ZETA come from the same survey.',['S17']]
    ]
  };
  // Install view: only joints that are drawn. Quantities are drawn quantities for one joint.
  const coilJoint=j=>{
    const at='Coil at '+(j+.5)*7.5+'°',from=sub=>['tf',at,sub];
    return {id:'tf-'+String(j+1).padStart(2,'0'),group:'tf',name:at,size:'Midplane joint',side:at+', at the midplane',show:['tf',at],ends:['Upper half','Lower half'],tags:['S22'],
      note:'The design of the original RFX joins two coil halves at the midplane with demountable joints. The joint itself is not drawn. The belts are an assumption for RFX-mod.',
      kit:[{doc:'tf|Upper half',title:'Upper half',qty:1,kind:'fitted',tag:'S22',from:from('Upper half')},{doc:'tf|Lower half',title:'Lower half',qty:1,kind:'fitted',tag:'S22',from:from('Lower half')},
        {doc:'tf|Upper belts',title:'Upper belt halves',qty:2,kind:'fitted',tag:'assumed',from:from('Upper belts')},{doc:'tf|Lower belts',title:'Lower belt halves',qty:2,kind:'fitted',tag:'assumed',from:from('Lower belts')}],
      gaps:[['Joint','Type, contact surface and resistance'],['Fasteners','Thread, grade and torque'],['Belts','Whether belts are fitted on RFX-mod, and their tension'],['Cooling','Connections and limits'],['Lifting','Mass and lifting points of a coil half'],['Acceptance','Electrical test and acceptance criteria']]};
  };
  const INSTALL={
    RELEASE:{status:'Reference only',rev:'Study R1',date:'2026-12-24',config:'RFX-mod study model',
      statusNote:'These sheets list the joints that are drawn. The two-part coils and the shell overlap are published. The belts, the sizes drawn and the order of work are assumed. No source gives fasteners, seals or torques. This is not a work instruction.'},
    GROUPS:[{id:'tf',name:'Toroidal field coils',size:'Joint between two halves'},{id:'shell',name:'Copper shell',size:'Overlap'}],
    JOINTS:[...Array.from({length:48},(_,j)=>coilJoint(j)),
      {id:'shell-overlap',group:'shell',name:'Shell overlap',size:'Insulated overlap',side:'One place on the ring. It is drawn at the front, which is assumed',show:['shell','Copper shell'],ends:['Copper sheet','Overlapping end'],tags:['S3'],
        note:'One end of the sheet laps 23° over the other, with 2 mm of insulation between them. The shell is shown as a fixed assembly.',
        kit:[{doc:'shell|Gap insulation',title:'Gap insulation',qty:1,kind:'fitted',tag:'S3',from:['shell','Copper shell','Gap insulation']}],
        gaps:[['Insulation','Material and voltage test'],['Fixing','How the two ends are held'],['Acceptance','Insulation test and acceptance criteria']]}]
  };
  root.MACHINE_DOCS={UI,VESSEL_VIEW,SOURCES,GROUPS,PARTS,JOINS,ORDER,SUBMAP,SUBDOCS,GLOSSARY,NOT_DRAWN,LAWSON,INSTALL};
})(globalThis);
