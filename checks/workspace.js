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
click('openInsp');click('tsInstall');
ok(by('dialog').open && by('contents').textContent.includes('illustrative'),'Install opens a study reference');
click('closeDialog');click('tRun');by('inspBody').querySelectorAll('button.primary')[3].click();await settle();
ok(A.iso.part==='saddle' && by('record').isConnected,'Run guide opens the saddle coils');
click('bSheets');A.keep('Top coil');await settle();
ok(document.querySelector('#record .sheet')?.offsetWidth>0,'keeping a sheet brings the sheet back into view');
return out;
