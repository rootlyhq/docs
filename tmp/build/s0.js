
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
