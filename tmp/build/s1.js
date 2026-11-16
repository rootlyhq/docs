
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
