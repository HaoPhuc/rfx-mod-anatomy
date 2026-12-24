await settle();
const by=id=>document.getElementById(id);
const click=id=>by(id).click();
ok(document.documentElement.dataset.theme==='lab'&&!A.state.cut && !A.state.explode,'workbench opens assembled in Colour');
ok(Object.keys(window.PART_ART?.dark||{}).length===A.docs.PARTS.length && !!document.querySelector('.ti .thumb'),'every part has generated dark thumbnail art');
ok(Object.keys(window.PART_ART?.greyscale||{}).length===A.docs.PARTS.length && Object.keys(window.PART_ART?.blueprint||{}).length===A.docs.PARTS.length,'every part has greyscale and blueprint thumbnails');
const iconEl=document.querySelector('link[rel="icon"]');
const iconHref=iconEl?.getAttribute('href')||'';
ok(iconHref.length>10 && !iconHref.startsWith('data:,'),'page ships a non-empty browser tab icon');
const tabIcon=new Image();
tabIcon.src=iconEl?.href||'';
let iconOk=false;
try{await tabIcon.decode();iconOk=tabIcon.naturalWidth>0 && tabIcon.naturalHeight>0;}catch{}
ok(iconOk,'browser tab artwork decodes');
for(const theme of ['greyscale','blueprint','dark','lab']){
 click('bLook');document.querySelector('#looks button[data-look="'+theme+'"]').click();await settle();
 ok(document.documentElement.dataset.theme===theme && A.linkOf().includes('theme='+theme),'theme menu switches to '+theme);
 const visibleArt=selector=>{
   const svg=document.querySelector(selector);
   return svg?.getBoundingClientRect().width>0 && svg.getBBox().height>0 && getComputedStyle(svg).visibility==='visible';
 };
 ok(visibleArt('.brand .coil-mark') && visibleArt('#inspBody .winding'),theme+' shows header and overview artwork');
}
by('tsDocs').onclick();
const guide=await (await fetch(by('tsDocs').href)).text();
ok(guide.includes('RFX-mod')&&guide.includes('Gap insulation')&&guide.includes('Awaiting a source')&&!/SPM1|divertor|monoblock/.test(guide),'downloaded guide uses RFX-mod evidence and keeps its gaps');
for(const id of ['bSettings','bVoice','bHand','bHelp','tSources']){
 click(id);ok(by('dialog').open&&by('contents').children.length,id+' opens without hardware access');click('closeDialog');
}
click('bFind');by('search').value='copper shell';by('search').dispatchEvent(new Event('input'));
ok(document.querySelector('[data-part=shell]'),'component search finds the copper shell');
by('search').value='';by('search').dispatchEvent(new Event('input'));
by('compFilter').value='field';by('compFilter').dispatchEvent(new Event('change'));
ok(document.querySelectorAll('#list .tg').length===1 && document.querySelector('[data-part=tf]'),'group filter limits the tree');
document.querySelector('[data-part=tf] .eye').click();await settle();
ok(A.linkOf().includes('hide=tf')&&!A.piecesOf.get('tf').some(p=>p.children.some(m=>m.visible)),'visibility toggles affect the model and link');
document.querySelector('[data-part=tf] .eye').click();
click('bViews');document.querySelector('button[data-view=front]').click();await settle();
ok(A.goal.el===0&&A.goal.az===-90,'camera dock sets a front view');
click('bHome');click('bPanels');await settle();
ok(!by('openInsp').hidden,'inspector can be folded and reopened');
click('openInsp');click('tsInstall');await settle();
ok(A.install.open&&!by('install').hidden&&!by('dialog').open&&/not a work instruction/.test(by('instNote').textContent),'Install opens in the study area and says what it is not');
ok(A.docs.INSTALL.JOINTS.length===49&&by('instList').querySelectorAll('.inst-j').length===49,'Install lists the 49 drawn joints');
const wrong=A.docs.INSTALL.JOINTS.flatMap(j=>j.kit.filter(k=>{const pc=A.piecesOf.get(k.from[0])?.find(p=>p.userData.label===k.from[1]);return !pc||!pc.children.some(m=>m.userData.sub===k.from[2])||A.sheetKey(k.from[0],k.from[2])!==k.doc}).map(k=>j.id+' '+k.title));
ok(!wrong.length,'every kit line is drawn and has its own sheet '+wrong.slice(0,3).join(', '));
click('instNone');A.install.pick.add(A.docs.INSTALL.JOINTS[0].id);A.install.pick.add(A.docs.INSTALL.JOINTS[1].id);A.openJoint(null);
const two=A.kitOf([...A.install.pick]);ok(two.every(l=>l.total===2*[...l.each][0]),'two joints need twice the kit of one');
const csv=A.csvOf([...A.install.pick]);ok(/Awaiting owner data/.test(csv)&&!/undefined|null|NaN/.test(csv),'the CSV keeps its gaps and has no broken cell');
await settle();const kitLink=location.hash;ok(/^#install=kit&pick=/.test(kitLink),'the address holds the kit');
A.closeInstall();A.applyLink(kitLink);await settle();ok(A.install.open&&A.install.pick.size===2,'the link opens the same kit');
dispatchEvent(new Event('beforeprint'));ok(by('instPack').children.length===3&&!by('printDoc'),'printing gives the kit and one sheet for each joint');dispatchEvent(new Event('afterprint'));
A.openJoint(A.docs.INSTALL.JOINTS[1].id);[...by('instDoc').querySelectorAll('button')].find(b=>/3D/.test(b.textContent)).click();await settle();
ok(!A.install.open&&A.iso.apart&&A.iso.focus?.userData.label===A.docs.INSTALL.JOINTS[1].show[1],'a joint opens in the picture, taken apart');A.endInspect();await settle();
click('tRun');by('inspBody').querySelectorAll('button.primary')[3].click();await settle();
ok(A.iso.part==='saddle' && by('record').isConnected,'Run guide opens the saddle coils');
click('bSheets');A.keep('Top coil');await settle();
ok(document.querySelector('#hud .sheet')?.offsetWidth>0,'keeping a sheet brings the sheet back into view');
return out;
