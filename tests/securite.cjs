// Test de bout en bout de la sécurité (PIN, test d'adresse, falsification, chaînage). Réseau Solana simulé.
const {chromium}=require('playwright');
const FILE='file://'+require('path').resolve(__dirname,'../index.html');
const ADDR='EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',ADDR2='Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB';
let pass=0,fail=0;
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(c)pass++;else{fail++;process.exitCode=1}};
(async()=>{
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:400,height:860},colorScheme:'dark',locale:'fr-FR'});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  const paid={};
  await p.route('**/solana-rpc.publicnode.com/**',async r=>{const q=JSON.parse(r.request().postData());let res;
    if(q.method==='getSignaturesForAddress'){const ref=q.params[0];res=paid[ref]?[{signature:'SIG'+ref.slice(0,8),err:null}]:[]}
    else{const ref=Object.keys(paid).find(k=>'SIG'+k.slice(0,8)===q.params[0]),x=paid[ref];const e=(o,a)=>({mint:x.mint,owner:o,uiTokenAmount:{amount:String(a)}});
      res={meta:{err:null,preTokenBalances:[e(x.me,0),e('PAYER1111111111111111111111111111111111111',9e6)],postTokenBalances:[e(x.me,x.atomic),e('PAYER1111111111111111111111111111111111111',9e6-x.atomic)]}}}
    r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({jsonrpc:'2.0',id:1,result:res})})});
  const parse=u=>{const q=new URLSearchParams(u.split('?')[1]);return {ref:q.get('reference'),mint:q.get('spl-token'),atomic:Math.round(parseFloat(q.get('amount'))*1e6),amount:q.get('amount')}};
  const pin=async c=>{for(const d of c)await p.click(`#pinPad button[data-k="${d}"]`);await p.waitForTimeout(500)};
  const store=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('comptoir.reel.v1')));
  const setStore=f=>p.evaluate(`(()=>{const k='comptoir.reel.v1',d=JSON.parse(localStorage.getItem(k));(${f.toString()})(d);localStorage.setItem(k,JSON.stringify(d))})()`);
  await p.goto(FILE);await p.waitForTimeout(700);
  // 1. première configuration : PIN obligatoire pour enregistrer
  await p.fill('#cfgAddr',ADDR);await p.click('#cfgSave');await p.waitForTimeout(300);
  ok(await p.isVisible('#pin'),'enregistrer l’adresse déclenche la création du code PIN');
  await pin('123456');ok((await p.textContent('#pinT')).includes('Confirmez'),'PIN : demande de confirmation');
  await pin('123450');ok((await p.textContent('#pinMsg')).includes('différents'),'PIN : deux codes différents refusés');
  await pin('123456');await pin('123456');await p.waitForTimeout(600);
  let s=await store();
  ok(!await p.isVisible('#pin')&&s.sec&&s.sec.hash&&s.sec.hash.length===64,'PIN créé : empreinte PBKDF2 stockée');
  ok(!JSON.stringify(s).includes('123456'),'le code PIN lui-même n’est stocké nulle part');
  ok(s.audit.length>=2&&s.audit.some(a=>a.k==='pin')&&s.audit.some(a=>a.k==='cfg'),'historique scellé : lignes PIN et réglages');
  // 2. accès verrouillé
  await p.click('.tabs button[data-go=caisse]');await p.click('.tabs button[data-go=reglages]');await p.waitForTimeout(300);
  ok(await p.isVisible('#pin'),'réglages verrouillés par le PIN après être sorti');
  await pin('000000');ok((await p.textContent('#pinMsg')).includes('incorrect'),'mauvais PIN refusé');
  await pin('123456');ok(!await p.isVisible('#pin')&&await p.isVisible('#s-reglages'),'bon PIN : réglages ouverts');
  // 3. test d'adresse (déverrouillé car on vient des réglages) puis vente
  await p.click('#cfgTestBtn');await p.waitForTimeout(900);
  const T=parse(await p.textContent('#tUrl'));paid[T.ref]={mint:T.mint,atomic:T.atomic,me:ADDR};await p.waitForTimeout(3600);
  await p.fill('#tAmt',T.amount);await p.click('#tCheck');await p.waitForTimeout(1500);
  s=await store();ok(s.cfg.tested&&s.cfg.tested.method==='net','adresse testée sur le réseau');
  for(const k of ['c','1','5','0','0'])await p.click(`#pad button[data-k="${k}"]`);
  await p.click('#go');await p.waitForTimeout(500);const S=parse(await p.textContent('#qUrl'));paid[S.ref]={mint:S.mint,atomic:S.atomic,me:ADDR};await p.waitForTimeout(3600);
  await p.click('#again');
  s=await store();ok(s.entries.length===1&&s.entries[0].h&&s.entries[0].h.length===64&&s.entries[0].p==='','vente scellée (empreinte SHA-256, 1re ligne)');
  for(const k of ['c','2','0','0'])await p.click(`#pad button[data-k="${k}"]`);await p.click('#other');
  s=await store();ok(s.entries.length===2&&s.entries[0].p===s.entries[1].h,'2e vente chaînée à la 1re');
  await p.click('.tabs button[data-go=journal]');await p.waitForTimeout(200);
  ok((await p.textContent('#integ')).includes('intact'),'journal : « intact » ('+(await p.textContent('#integ'))+')');
  // 4. falsification des réglages hors de l'appli
  await setStore(d=>{d.cfg.disc=90});await p.reload();await p.waitForTimeout(700);await p.click('.tabs button[data-go=caisse]');await p.waitForTimeout(200);
  ok(await p.isVisible('#tamperNote'),'réglages falsifiés (remise 90 %) : alerte affichée');
  for(const k of ['c','1','0','0'])await p.click(`#pad button[data-k="${k}"]`);
  ok(await p.isDisabled('#go'),'réglages falsifiés : encaissement BLOQUÉ');
  await p.click('#tamperBtn');await p.waitForTimeout(200);ok(await p.isVisible('#pin'),'« Reconnaître » exige le PIN');
  await pin('123456');await p.waitForTimeout(300);ok(!await p.isVisible('#tamperNote'),'après PIN : réglages reconnus, alerte levée');
  s=await store();ok(s.audit[s.audit.length-1].k==='ack','la reconnaissance est inscrite dans l’historique');
  // 5. falsification du journal
  await setStore(d=>{d.entries[1].eurPay=999});await p.reload();await p.waitForTimeout(700);
  await p.click('.tabs button[data-go=journal]');await p.waitForTimeout(200);
  ok((await p.textContent('#integ')).includes('modifié'),'ligne du journal falsifiée : détectée ('+(await p.textContent('#integ')).slice(0,50)+')');
  // 6. blocage après 5 mauvais codes
  await p.click('.tabs button[data-go=reglages]');await p.waitForTimeout(200);
  for(let i=0;i<5;i++)await pin('111111');
  ok((await p.textContent('#pinMsg')).includes('Trop d'),'5 mauvais codes : verrouillage temporaire');
  await pin('123456');ok(await p.isVisible('#pin'),'même le bon code est refusé pendant le verrouillage');
  await p.click('#pinCancel');
  // 7. changement d'adresse : confirmation + historique
  await setStore(d=>{d.sec.fail=0;d.sec.lockUntil=0});await p.reload();await p.waitForTimeout(600);
  await p.click('.tabs button[data-go=reglages]');await p.waitForTimeout(200);await pin('123456');
  await p.fill('#cfgAddr',ADDR2);await p.click('#cfgSave');
  ok((await p.textContent('#cfgSave')).includes('confirmer'),'changement d’adresse : 2e confirmation demandée');
  s=await store();ok(s.cfg.addr===ADDR,'adresse inchangée tant que non confirmée');
  await p.click('#cfgSave');await p.waitForTimeout(500);s=await store();
  ok(s.cfg.addr===ADDR2&&s.audit[s.audit.length-1].n.includes('→'),'adresse changée et tracée : '+s.audit[s.audit.length-1].n);
  ok((await p.textContent('#cfgMsg')).includes('non testée'),'nouvelle adresse : de nouveau à tester');
  // 8. effacement protégé
  await p.click('#wipe');await p.click('#wipe');await p.waitForTimeout(400);
  s=await store();ok(s.entries.length===0&&s.cfg.addr===''&&s.sec&&s.sec.hash,'effacement : données supprimées, PIN conservé');
  console.log('erreurs JS:',JSON.stringify(errs));ok(errs.length===0,'aucune erreur JS');
  await b.close();
  console.log('BILAN: '+pass+' réussis, '+fail+' échoués');
})();
