
(function(){
  var $=function(id){return document.getElementById(id)};
  var CAPS={
    'incident.summarize':{label:'Summarize an incident',risk:'none',surfaces:['web','mobile','slack','teams','api'],ability:'read Incident',def:true,ent:['acme','beta']},
    'incident.set_status':{label:'Set incident status',risk:'high',surfaces:['web','mobile','slack','teams'],ability:'update Incident',def:false,ent:['acme','beta']},
    'ai_sre.investigate':{label:'Investigate an alert (AI-SRE pack)',risk:'none',surfaces:['web','slack','api'],ability:'read Alert, read Incident',def:true,ent:['acme']}
  };
  var TEN={acme:{name:'Acme',plan:'Enterprise',int:['slack','teams']},beta:{name:'Beta',plan:'Pro',int:['slack']},gamma:{name:'Gamma',plan:'Starter',int:[]}};
  var SURF=['web','mobile','slack','teams','api'],SN={web:'Web',mobile:'Mobile',slack:'Slack',teams:'Teams',api:'API'};
  var CAN_ASK={web:1,mobile:1,slack:1,teams:1,api:0},INTEG={slack:'slack',teams:'teams'};
  var D={cap:'incident.set_status',ten:'acme',surf:'slack',kill:false,ovr:'inherit',tdef:'inherit',flag:'in',perm:true};
  var S=JSON.parse(JSON.stringify(D));
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
  function resolve(){
    var c=CAPS[S.cap],t=TEN[S.ten],surf=S.surf,rows=[];
    var cd=c.def?'on':'off';
    rows.push({n:1,g:'c',name:'Platform kill switch',st:S.kill?'fail':'pass',short:'kill switch',msg:S.kill?'Engaged. Absolute: nothing below can re-enable it.':'Not engaged.'});
    var ent=c.ent.indexOf(S.ten)>=0,integ=!INTEG[surf]||t.int.indexOf(INTEG[surf])>=0;
    rows.push({n:2,g:'c',name:'Tenant entitlement',st:(ent&&integ)?'pass':'fail',short:!ent?'not entitled':'no '+SN[surf]+' link',
      msg:!ent?t.name+' ('+t.plan+') is not entitled to this capability. Absolute.':(!integ?SN[surf]+' is not connected for '+t.name+'. Absolute.':'Entitled'+(INTEG[surf]?'; '+SN[surf]+' connected.':'; no integration needed.'))});
    var win=S.ovr!=='inherit'?3:(S.tdef!=='inherit'?4:5),val=win===3?S.ovr:(win===4?S.tdef:cd);
    [[3,'Tenant × surface override',S.ovr],[4,'Tenant default',S.tdef],[5,'Capability default',cd]].forEach(function(r){
      var isWin=r[0]===win,set=r[2]!=='inherit';
      rows.push({n:r[0],g:'c',name:r[1],st:isWin?(val==='on'?'pass':'fail'):'skip',short:'config off',
        msg:(set?'Set to '+r[2]:'Not set')+(isWin?'. Wins: first set value, most specific first.':(set?'. Shadowed by a more specific value.':'.'))});
    });
    rows.push({n:6,g:'c',name:'Rollout flag (can only narrow)',st:S.flag==='in'?'pass':'fail',short:S.flag==='err'?'flag unreadable':'not in rollout',
      msg:S.flag==='in'?'In cohort.':(S.flag==='out'?'Not in cohort.':'Source unreadable: fail closed, treated as off.')});
    var decl=c.surfaces.indexOf(surf)>=0;
    rows.push({n:7,g:'h',name:'Declared for this surface',st:decl?'pass':'fail',short:'not declared',msg:decl?'Manifest lists '+SN[surf]+'.':'Manifest does not list '+SN[surf]+'.'});
    rows.push({n:8,g:'h',name:'User permission',st:S.perm?'pass':'fail',short:'no permission',msg:(S.perm?'Holds: ':'Missing: ')+c.ability+'. Checked on every call; no flag relaxes it.'});
    var ap='auto',apst='pass',apmsg='Not required (write_risk none).';
    if(c.risk==='high'){ if(CAN_ASK[surf]){ap='required';apmsg='Required before every fresh call (write_risk high). No flag relaxes it.'}else{apst='fail';apmsg='Approval is required but '+SN[surf]+' cannot ask for it.'} }
    rows.push({n:9,g:'h',name:'Approval requirement',st:apst,short:'cannot approve',msg:apmsg});
    rows.push({n:10,g:'h',name:'Tenant isolation',st:'pass',short:'',msg:'Run scoped to '+t.name+'. No cross-tenant memory.'});
    var fails=rows.filter(function(r){return r.st==='fail'});
    return {rows:rows,on:fails.length===0,approval:ap,fails:fails,cfgOn:rows.filter(function(r){return r.g==='c'&&r.st==='fail'}).length===0};
  }
  var PILL={pass:'good',fail:'bad',skip:'idle'};
  function renderOut(){
    var r=resolve(),c=CAPS[S.cap],h='';
    h+='<div class="verdict" role="status"><span class="big">'+(r.on?'Enabled':'Disabled')+'</span><span class="pill '+(r.on?'good':'bad')+'">'+SN[S.surf]+' · '+TEN[S.ten].name+'</span>';
    if(r.on)h+='<span class="pill '+(r.approval==='required'?'warn':'idle')+'">approval: '+r.approval+'</span>';
    h+='<span class="fine" style="flex-basis:100%">'+esc(c.label)+' · '+(r.on?'every tier passed':r.fails.length+' said no: '+r.fails.map(function(f){return f.name}).join(', '))+'</span></div>';
    var row=function(x){return '<li><span><span class="pill '+PILL[x.st]+'">'+x.st+'</span></span><span><b>'+x.n+'. '+x.name+'</b><span class="why">'+esc(x.msg)+'</span></span></li>'};
    h+='<p class="grp">Config tiers: deny at 1 or 2 is absolute, then most specific wins</p><ul class="rules">'+r.rows.filter(function(x){return x.g==='c'}).map(row).join('')+'</ul>';
    h+='<p class="grp">Hard gates: no flag can relax these</p><ul class="rules">'+r.rows.filter(function(x){return x.g==='h'}).map(row).join('')+'</ul>';
    var hard=r.fails.filter(function(f){return f.g==='h'});
    if(r.cfgOn&&hard.length)h+='<p class="note warn" style="margin-top:12px"><b>Every flag says on, and it is still disabled.</b> '+hard.map(function(f){return f.name}).join(' and ')+' is a hard gate; config cannot override it.</p>';
    else if(r.on&&r.approval==='required')h+='<p class="note" style="margin-top:12px"><b>Enabled, but not unattended.</b> The flag turned the capability on; approval is still required for each fresh call.</p>';
    else if(!r.on&&!r.cfgOn)h+='<p class="note" style="margin-top:12px">Fix the first failing config tier, then re-check the hard gates: enabling one does not skip the other.</p>';
    $('pg-out').innerHTML=h;
  }
  function renderCfg(){
    var y='platform:\n  kill_switch: '+S.kill+'\ntenants:\n  '+S.ten+':\n    '+S.cap+':\n      default: '+(S.tdef==='inherit'?'inherit   # capability default: '+(CAPS[S.cap].def?'on':'off'):S.tdef)+'\n';
    y+=S.ovr==='inherit'?'      surfaces: {}\n':'      surfaces:\n        '+S.surf+': '+S.ovr+'\n';
    y+='rollout:\n  '+S.cap+': '+(S.flag==='in'?'in-cohort':(S.flag==='out'?'not-in-cohort':'unreadable  # fails closed'))+'\n';
    y+='# not config: abilities, write_risk and approval live in the capability manifest\n';
    $('pg-cfg').textContent=y;
  }
  function sync(){
    $('pg-cap').value=S.cap;$('pg-ten').value=S.ten;$('pg-ovr').value=S.ovr;$('pg-tdef').value=S.tdef;$('pg-flag').value=S.flag;$('pg-kill').checked=S.kill;$('pg-perm').checked=S.perm;
    [].forEach.call($('pg-surf').children,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-s')===S.surf?'true':'false')});
  }
  function all(){sync();renderOut();renderCfg()}
  $('pg-cap').innerHTML=Object.keys(CAPS).map(function(k){return '<option value="'+k+'">'+k+'</option>'}).join('');
  $('pg-ten').innerHTML=Object.keys(TEN).map(function(k){return '<option value="'+k+'">'+TEN[k].name+' · '+TEN[k].plan+' · '+(TEN[k].int.length?TEN[k].int.join(' + ')+' linked':'no chat links')+'</option>'}).join('');
  $('pg-surf').innerHTML=SURF.map(function(s){return '<button type="button" data-s="'+s+'" aria-pressed="false">'+SN[s]+'</button>'}).join('');
  $('pg-surf').addEventListener('click',function(e){var b=e.target.closest('button');if(b){S.surf=b.getAttribute('data-s');all()}});
  $('pg-cap').addEventListener('change',function(e){S.cap=e.target.value;S.ovr='inherit';S.tdef='inherit';all()});
  $('pg-ten').addEventListener('change',function(e){S.ten=e.target.value;all()});
  $('pg-ovr').addEventListener('change',function(e){S.ovr=e.target.value;all()});
  $('pg-tdef').addEventListener('change',function(e){S.tdef=e.target.value;all()});
  $('pg-flag').addEventListener('change',function(e){S.flag=e.target.value;all()});
  $('pg-kill').addEventListener('change',function(e){S.kill=e.target.checked;all()});
  $('pg-perm').addEventListener('change',function(e){S.perm=e.target.checked;all()});
  $('pg-all').addEventListener('click',function(){S.kill=false;S.ovr='on';S.tdef='on';S.flag='in';all()});
  $('pg-reset').addEventListener('click',function(){S=JSON.parse(JSON.stringify(D));all()});
  all();

  var env={v:1,capability:'incident.summarize',run:'run_demo',parts:[
    {type:'heading',text:'INC-1042 · API latency spike',severity:'SEV2'},
    {type:'facts',items:[{k:'Status',v:'Investigating'},{k:'Commander',v:'A. Rivera'},{k:'Impact',v:'Checkout p95 +900 ms'}]},
    {type:'bullets',title:'What we know',items:['Deploy 4821 finished at 13:58 UTC','Error rate on /checkout tripled after it']},
    {type:'approval',label:'Set status to Mitigated',capability:'incident.set_status'}]};
  var bl=[
    {type:'header',text:{type:'plain_text',text:'SEV2 · INC-1042 · API latency spike'}},
    {type:'section',fields:env.parts[1].items.map(function(i){return {type:'mrkdwn',text:'*'+i.k+'*\n'+i.v}})},
    {type:'section',text:{type:'mrkdwn',text:'*What we know*\n• '+env.parts[2].items.join('\n• ')}},
    {type:'actions',elements:[{type:'button',text:{type:'plain_text',text:'Request approval'},action_id:'approve:incident.set_status'}]}];
  $('pl-json').textContent=JSON.stringify(env,null,1);
  $('pl-bk').textContent=JSON.stringify(bl,null,1);
})();
