var els={},ch;function el(id){return els[id]||(els[id]={id:id,innerHTML:"",textContent:"",addEventListener:function(n,f){if(id==="pg-case")ch=f},value:""})}
global.document={getElementById:el,querySelector:function(s){return el(s)},querySelectorAll:function(){return []}};global.window=global;

(function(){
  var SHA='8c81596327976a2d6cca622a6dac3d42af46ada8',BASE='https://github.com/rootlyhq/rootly/';
  var CM={
 "CONTRACT.md":"docs/ai-sre-design/CONTRACT.md","agent/sre.rb":"app/services/ai/agent/sre.rb","agent/sse_streamer.rb":"app/services/ai/agent/sse_streamer.rb",
 "agents/assistant.rb":"app/services/ai/agents/assistant.rb","agents/orchestrator.rb":"app/services/ai/agents/orchestrator.rb","ai/sre.rb":"app/services/ai/sre.rb",
 "api_ai_chat_gating.rb":"app/controllers/concerns/api_ai_chat_gating.rb","assistant.rb":"app/services/ai/agents/assistant.rb","braintrust_logger.rb":"app/services/ai/braintrust_logger.rb",
 "client.rb":"app/services/ai/client.rb","confirmation_checkpoint.rb":"app/services/ai/confirmation_checkpoint.rb","cost_ledger.rb":"app/services/ai/cost_ledger.rb",
 "facts_query.rb":"app/services/ai/facts_query.rb","guardrails.yml":"config/ai/guardrails.yml","inference_telemetry.rb":"app/services/ai/inference_telemetry.rb",
 "metric_result.rb":"app/services/ai/surface_renderers/metric_result.rb","mobile/agent/sse_streamer.rb":"app/services/mobile/agent/sse_streamer.rb",
 "model_gateway.rb":"app/services/ai/agent/model_gateway.rb","native_fallbacks.rb":"app/services/ai/agent/model_gateway/native_fallbacks.rb","phase_job.rb":"app/jobs/ai/agent/phase_job.rb",
 "phase_run.rb":"app/models/ai/agent/phase_run.rb","prompt_registry.rb":"app/services/ai/prompt_registry.rb","public_verdict.rb":"app/services/ai/sre/public_verdict.rb",
 "run_broadcast.rb":"app/services/ai/sre/run_broadcast.rb","scorer_registry.rb":"app/services/ai/eval/scorer_registry.rb","slack_projection.rb":"app/services/ai/sre/slack_projection.rb",
 "slack_webhook.rb":"app/models/webhooks/incoming/slack_webhook.rb","sre/render.rb":"app/services/ai/sre/render.rb","sre/toolbelt.rb":"app/services/ai/agent/sre/toolbelt.rb",
 "start_investigation_job.rb":"app/jobs/ai/sre/start_investigation_job.rb","streaming_events.rb":"app/services/ai/streaming_events.rb","surface_formatter.rb":"app/services/ai/surface_formatter.rb",
 "surface_renderer.rb":"app/services/ai/surface_renderer.rb","tenant_isolation_error.rb":"app/services/ai/tenant_isolation_error.rb","tools/base.rb":"app/services/ai/tools/base.rb",
 "tools/registry.rb":"app/services/ai/tools/registry.rb","v2_presentation.rb":"app/services/ai/sre/v2_presentation.rb","web_chat.rb":"app/services/ai/features/web_chat.rb",
 "resource_stream_filter.rb":"app/services/ai/resource_stream_filter.rb","features/web_chat.rb":"app/services/ai/features/web_chat.rb","eval/scorer_registry.rb":"app/services/ai/eval/scorer_registry.rb",
 "jobs/google_chat/agent_job.rb":"app/jobs/google_chat/agent_job.rb","config/ai/tiers.yml":"config/ai/tiers.yml","docs/ai/adding-tools.md":"docs/ai/adding-tools.md",
 "tools/catalog.rb":"app/services/ai/tools/catalog.rb","builders/ai_sre/investigating_message.rb":"app/builders/ai_sre/investigating_message.rb","sre/run_broadcast.rb":"app/services/ai/sre/run_broadcast.rb","render.rb":"app/services/ai/sre/render.rb","sse_streamer.rb":"app/services/ai/agent/sse_streamer.rb",
 "sre/v2_presentation.rb":"app/services/ai/sre/v2_presentation.rb","sre/slack_projection.rb":"app/services/ai/sre/slack_projection.rb"
  };
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
  function one(t){
    t=t.trim();
    var m=/^(.*?)(?::([\d,\-]+))?$/.exec(t),path=m[1],ln=m[2],full=CM[path]||(/^(app|config|docs|lib)\//.test(path)?path:null);
    if(!full)return esc(t);
    var url,dir=/\/$/.test(full);
    if(dir)url=BASE+'tree/'+SHA+'/'+full.replace(/\/$/,'');
    else{url=BASE+'blob/'+SHA+'/'+full;if(ln){var r=ln.split(',')[0].split('-');url+='#L'+r[0]+(r[1]?'-L'+r[1]:'')}}
    return '<a class="cite" href="'+url+'" target="_blank" rel="noopener noreferrer" title="Open '+esc(full)+' at 8c81596327 (GitHub, repo access needed)">'+esc(t)+'</a>';
  }
  window.CL=function(txt){return String(txt).split(/\s·\s/).map(one).join(' · ')};
  window.CLALL=function(root){
    [].forEach.call((root||document).querySelectorAll('span.cite'),function(s){
      var a=document.createElement('span');a.innerHTML=window.CL(s.textContent);
      while(a.firstChild)s.parentNode.insertBefore(a.firstChild,s);
      s.parentNode.removeChild(s);
    });
  };
})();


(function(){
  var P={v:'<span class="pill good">verified</span>',h:'<span class="pill idle">historical</span>',u:'<span class="pill warn">not established</span>',r:'<span class="pill new">proposal</span>'};
  var L=[
   {name:'Ingress',st:'Parallel',
    f:{t:'Per-surface entry points: Slack and Google Chat jobs wrap the assistant; web, API, mobile and home chat each have a stream controller feeding an SSE streamer.',c:['app/jobs/slack/agent_job.rb:3-7','app/jobs/google_chat/agent_job.rb:3','app/controllers/account/ai/chat/stream_controller.rb:6','app/controllers/api/v1/ai/chat_stream_controller.rb:8','app/controllers/mobile/v1/ai/chat_stream_controller.rb:10','app/controllers/account/ai/home_chat/stream_controller.rb:11'],tg:'v'},
    s:{t:'Triggers create an Investigation and enqueue a job that starts a scheduler. A separate job still routes through the assistant-based Investigator.',c:['app/jobs/ai/sre/start_investigation_job.rb:38-42','app/jobs/ai/sre/investigation_job.rb:15,510','app/services/ai/agent/scheduler.rb:3'],tg:'v'},
    n:'Which engine serves which trigger in production is not established.',nt:'u'},
   {name:'Identity and tenant',st:'Core shared, forked on top',
    f:{t:'Team is passed explicitly: the gate takes <code>team:</code>, sessions belong to a team, tool allowlists resolve per team, facts reads are scoped per query.',c:['app/services/ai/agents/assistant.rb:112','app/models/ai/session.rb:27-29','app/services/ai/tool_access/allowlist.rb:4','app/services/ai/facts_query.rb:11-12','app/services/ai/tenant_isolation_error.rb:10'],tg:'v'},
    s:{t:'Same convention: the execution carries a team and the toolbelt runs the same allowlist for it.',c:['app/services/ai/agent/sre/toolbelt.rb:25-26'],tg:'v'},
    n:'Tenant is a convention passed by hand; no single request-context object was found in the code searched. Tenant scoping of context_notes is not established.',nt:'u'},
   {name:'Gateway and model client',st:'Core shared, forked on top',
    f:{t:'<code>Ai::Client</code>: tier selection, PII scrubbing, Braintrust gateway, cross-provider fallback model.',c:['app/services/ai/client.rb:5-7','app/services/ai/client.rb:105','app/services/ai/client.rb:249,278'],tg:'v'},
    s:{t:'V2 phases use <code>Ai::Agent::ModelGateway</code>, a RubyLLM::Chat subclass with a 150 s timeout, feature name <code>ai_sre_v2</code>, Braintrust headers, rate-limit retry, continuation recovery and native fallbacks. Only context triage and the narrator call <code>Ai::Client</code>.',c:['app/services/ai/agent/model_gateway.rb:5-30','app/services/ai/agent/model_gateway/rate_limit_retry.rb:3','app/services/ai/agent/model_gateway/native_fallbacks.rb','app/services/ai/sre/context_triage.rb:38','app/services/ai/sre/narrator.rb:80'],tg:'v'},
    b:{t:'Both read model tiers from <code>config/ai/tiers.yml</code> (tiers include <code>sre_investigation</code>, <code>sre_rendering</code>).',c:['config/ai/tiers.yml:11-62','app/models/concerns/ai/model_configurable.rb:69'],tg:'v'}},
   {name:'Agent loop',st:'Parallel',
    f:{t:'<code>Orchestrator</code> is a surface-agnostic loop with a 25 tool-call cap, a missing-field retry budget and confirmation checkpoints.',c:['app/services/ai/agents/orchestrator.rb:14,17','app/services/ai/confirmation_checkpoint.rb:21'],tg:'v'},
    s:{t:'Declarative phases: known facts, triage (repeat up to 3), draft hypotheses, investigate each (concurrency 6), score, attribute, challenge, verdict, discuss. Each phase runs as a job with a lease.',c:['app/services/ai/agent/sre.rb:10-25','app/jobs/ai/agent/phase_job.rb:11,13'],tg:'v'},
    n:'This divergence is intentional and is the domain pack: keep it. Variants under agent/sre (generic, progressive, mycelium, inquest, claude, dingdong, signal) exist; which is default per trigger is not established.',nt:'r'},
   {name:'Prompts',st:'Core shared, forked on top',
    f:{t:'Three layers: shared guardrails, a per-surface formatting block, then rules and instructions, assembled from YAML; 55 entries in <code>config/ai/prompts</code>.',c:['app/services/ai/README.md:44-60','config/ai/guardrails.yml:13,87'],tg:'v'},
    s:{t:'Investigator uses the YAML prompt <code>sre_investigation</code>; V2 phase instructions are Ruby classes under <code>agent/sre/*/instructions</code>.',c:['app/services/ai/sre/investigator.rb:14','app/services/ai/agent/sre/generic/instructions/measure_excursion.rb'],tg:'v'},
    n:'Prompts share a mechanism, but V2 instruction text lives in code, so prose profiles cannot be swapped by config there.',nt:'v'},
   {name:'Tools and MCP',st:'Shared',
    f:{t:'<code>Registry.for_context</code> filters by surface, runtime gate, MCP connection, access mode, ability and team allowlist.',c:['app/services/ai/tools/registry.rb:121-179','app/services/ai/tools/base.rb:225-236'],tg:'v'},
    s:{t:'The toolbelt composes native, SRE-only, knowledge-graph, remote MCP and private-connect tools, then applies the same <code>Allowlist</code>.',c:['app/services/ai/agent/sre/toolbelt.rb:7-34'],tg:'v'},
    b:{t:'Shared and healthy. Weak spot: <code>SURFACE_ALIASES</code> maps web, mobile, api and others onto <code>:general</code>, so exposure is inferred; new read tools stay invisible in web chat until added to <code>READ_ONLY_TOOLS</code>.',c:['app/services/ai/tools/base.rb:225-236','app/services/ai/features/web_chat.rb:31','docs/ai/adding-tools.md:100-104'],tg:'v'}},
   {name:'Context and memory',st:'Parallel',
    f:{t:'Prompt context is assembled and compacted per request.',c:['app/services/ai/context_manager.rb:30','app/services/ai/context_assembly.rb:3','app/services/ai/compaction.rb:3'],tg:'v'},
    s:{t:'Evidence engine with archive and readback, an investigation memory, and phase-scoped context.',c:['app/services/ai/agent/sre/memory.rb:12','docs/ai-sre-continuous-investigation.md'],tg:'v'},
    n:'Two context systems. Keep tenant-scoped, per-run memory in both; share only the interface.',nt:'r'},
   {name:'Workflow state and jobs',st:'Parallel',
    f:{t:'<code>Ai::Session</code> plus a Redis-based mutex around the Slack agent job.',c:['app/models/ai/session.rb:20','app/jobs/slack/agent_job.rb:3'],tg:'v'},
    s:{t:'<code>Investigation</code> with <code>PhaseRun</code> rows: lease (1 hour), lease generation, recovery job, and an idempotency key on start.',c:['app/models/ai/sre/investigation.rb:3','app/models/ai/agent/phase_run.rb:57,73-78','app/jobs/ai/agent/phase_job.rb:20','app/services/ai/sre.rb:131'],tg:'v'},
    n:'AI-SRE already has durable, resumable runs; the assistant does not need them for chat but would gain them for long capabilities.',nt:'r'},
   {name:'Events and streams',st:'Parallel',
    f:{t:'A typed, surface-agnostic event vocabulary (text, thinking, tool start, result and progress, plan and task, status, error) consumed by the Slack streamer and an SSE streamer with a 15 s heartbeat.',c:['app/services/ai/streaming_events.rb:9-28','app/services/slack/agent/streamer.rb:19','app/services/ai/agent/sse_streamer.rb:13,28'],tg:'v'},
    s:{t:'Turbo Stream broadcasts into regions of the web thread, and a Slack stream that tees the live snapshot (web is the system of record, Slack a projection).',c:['app/services/ai/sre/run_broadcast.rb:13-15','app/services/ai/sre/slack_stream.rb:12'],tg:'v'},
    n:'Mobile has its own near-identical SSE streamer; the file says a cleanup can unify it. AI-SRE code references StreamingEvents in 0 files.',nt:'v'},
   {name:'Surface adapters',st:'Parallel',
    f:{t:'The model embeds <code>%%%type:{json}%%%</code> sentinels; a registry maps (resource, surface) to a renderer; a formatter normalises Slack markdown. 16 renderer files.',c:['app/services/ai/resource_stream_filter.rb:9','app/services/ai/surface_renderer.rb:30,38','app/services/ai/surface_formatter.rb:21,37'],tg:'v'},
    s:{t:'A <code>%%%sre_verdict:{json}%%%</code> sentinel (contract v3), then presentation and Slack projection classes plus Block Kit builders.',c:['app/services/ai/sre/render.rb:4,9','docs/ai-sre-design/CONTRACT.md:1,19','app/services/ai/sre/v2_presentation.rb:5','app/services/ai/sre/slack_projection.rb:31','app/builders/ai_sre/investigating_message.rb:12'],tg:'v'},
    n:'Same idea twice: structured payload, per-surface render. The clearest unification candidate, and it matches the accepted KB direction.',nt:'r'},
   {name:'Flags and gating',st:'Parallel',
    f:{t:'A per-surface <code>case</code> picks a different team column per surface; API, mobile and home add their own gating concerns with LaunchDarkly flags.',c:['app/services/ai/agents/assistant.rb:112-137','app/controllers/concerns/api_ai_chat_gating.rb:6-7','app/models/webhooks/incoming/slack_webhook.rb:310'],tg:'v'},
    s:{t:'Own team column, a Flipper flag plus column for agents, and onboarding for the surface. Cost-limit mode is a LaunchDarkly variation.',c:['app/services/ai/sre.rb:32,38,44','app/jobs/ai/sre/start_investigation_job.rb:52'],tg:'v'},
    n:'Three flag systems with precedence encoded in code. No single resolver or why-disabled API was found.',nt:'u'},
   {name:'Evals, observability, cost',st:'Core shared, forked on top',
    f:{t:'72 eval files (scorers, golden sets), Braintrust logging and feedback, cost ledger and credits.',c:['app/services/ai/eval/','app/services/ai/braintrust_logger.rb','app/services/ai/cost_ledger.rb:18','app/services/ai/inference_telemetry.rb'],tg:'v'},
    s:{t:'89 AI-SRE eval files, V2 Braintrust headers, and an enforce-or-warn cost-limit check against the monthly credit allowance.',c:['app/services/ai/sre/eval/','app/services/ai/agent/model_gateway.rb:13-16','app/jobs/ai/sre/start_investigation_job.rb:52-60'],tg:'v'},
    n:'Shared Braintrust and credits; no common contract test that every capability must pass on every surface.',nt:'u'}
  ];
  function cites(a){return (a||[]).map(function(c){return window.CL(c)}).join(' · ')}
  var rows='';
  L.forEach(function(l,i){
    rows+='<tr><td>'+(i+1)+'. '+l.name+'</td><td>'+P[l.f.tg]+' '+l.f.t+'<br>'+cites(l.f.c)+'</td><td>'+P[l.s.tg]+' '+l.s.t+'<br>'+cites(l.s.c)+(l.b?'<br><b>Shared:</b> '+l.b.t+'<br>'+cites(l.b.c):'')+(l.n?'<br>'+P[l.nt]+' '+l.n:'')+'</td><td>'+l.st+'</td></tr>';
  });
  document.querySelector('#tbl-layers tbody').innerHTML=rows;
})();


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
  var SC=[
    {l:'Approved write on Slack, everything on',s:{cap:'incident.set_status',ten:'acme',surf:'slack',kill:false,ovr:'inherit',tdef:'on',flag:'in',perm:true}},
    {l:'Same write on the API, which cannot ask for approval',s:{cap:'incident.set_status',ten:'acme',surf:'api',kill:false,ovr:'on',tdef:'on',flag:'in',perm:true}},
    {l:'Every flag on, user lacks the ability',s:{cap:'incident.set_status',ten:'acme',surf:'web',kill:false,ovr:'on',tdef:'on',flag:'in',perm:false}},
    {l:'Rollout flag source unreadable',s:{cap:'incident.summarize',ten:'acme',surf:'web',kill:false,ovr:'inherit',tdef:'inherit',flag:'err',perm:true}},
    {l:'Kill switch engaged',s:{cap:'incident.summarize',ten:'acme',surf:'slack',kill:true,ovr:'on',tdef:'on',flag:'in',perm:true}},
    {l:'AI-SRE pack through the same resolver',s:{cap:'ai_sre.investigate',ten:'acme',surf:'slack',kill:false,ovr:'inherit',tdef:'inherit',flag:'in',perm:true}}
  ];
  var S=SC[0].s;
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
  function all(){renderOut();renderCfg()}
  $('pg-case').innerHTML=SC.map(function(x,i){return '<option value="'+i+'">'+x.l+'</option>'}).join('');
  $('pg-case').addEventListener('change',function(e){S=SC[+e.target.value].s;all()});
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

function sum(){return String(els["pg-out"].innerHTML).replace(/<[^>]+>/g," ").replace(/\s+/g," ").slice(0,90)}
for(var i=0;i<6;i++){ch({target:{value:String(i)}});console.log(i,sum())}
