"use strict";
(() => {
  const $=id=>document.getElementById(id);
  const el=(tag,text="",cls="")=>{const n=document.createElement(tag);n.textContent=text;n.className=cls;return n;};
  const btn=(text,fn,cls="")=>{const b=el("button",text,cls);b.type="button";b.onclick=fn;return b;};
  const block=(cls,...kids)=>{const n=el("div","",cls);n.append(...kids);return n;};
  const tabs=[...document.querySelectorAll("[data-tab]")];
  let team,log,tab,selected;
  const status=a=>el("small",a.status,["Blocked","Submitted"].includes(a.status)?"warn":"ok");
  function reset(){
    team=[
      {name:"Atlas",tool:"Claude Code",job:"Check the checkout page",status:"Submitted",note:"All 12 checkout checks passed. The mobile receipt now shows the order number.",access:"Read test reports",spent:36,limit:80},
      {name:"Sage",tool:"Gemini",job:"Compare supplier prices",status:"Blocked",note:"One supplier quote is missing. Ask the buyer for the May price list.",access:"Read price lists",spent:19,limit:50},
      {name:"Finch",tool:"Custom agent",job:"Summarize feedback",status:"In progress",note:"Grouped 24 of 35 comments by topic.",access:"Read survey responses",spent:28,limit:40}
    ];
    log=team.map(a=>[a.name,a.note]);tab=0;selected=0;draw();
  }
  function decide(a,next){
    a.status=next;
    log.unshift(["You · "+a.name,next+" — "+a.job]);
    a.note=next==="Changes requested"?"Please include a screenshot of the mobile receipt.":next==="Assigned"?"Assigned again for follow-up.":a.note;
    tab=1;draw();
  }
  function draw(){
    const stage=$("stage"),a=team[selected];
    tabs.forEach((b,i)=>{b.setAttribute("aria-pressed",String(i===tab));b.onclick=()=>{tab=i;draw();};});
    stage.replaceChildren();
    if(tab===1){
      stage.append(block("line",el("strong","Team Room"),el("small","Latest first")));
      for(const [name,note] of log.slice(0,5))stage.append(block("event",el("strong",name),el("p",note)));
      const input=el("input");input.placeholder="Post a sample update";input.maxLength=180;input.setAttribute("aria-label","Sample message");
      const post=()=>{if(input.value.trim()){log.unshift(["You",input.value.trim()]);draw();}};
      input.onkeydown=e=>{if(e.key==="Enter")post();};
      stage.append(block("line",input,btn("Post",post,"bright")));return;
    }
    const review=team.filter(x=>["Submitted","Blocked","Changes requested"].includes(x.status)).length;
    stage.append(block("stats",...[[3,"Agents"],[review,"Need review"],["$83","Spent"]].map(([v,t])=>block("",el("strong",String(v)),el("small",t)))));
    team.forEach((x,i)=>{
      const b=btn("",()=>{selected=i;draw();},"person");
      b.setAttribute("aria-pressed",String(i===selected));
      b.append(el("span",x.name[0],"avatar"),block("identity",el("strong",tab?x.job:x.name),el("small",tab?x.name:x.tool)),status(x));stage.append(b);
    });
    const detail=block("detail",el("strong",a.job),el("p",a.note));
    if(!tab){
      const meter=el("progress");meter.max=a.limit;meter.value=a.spent;meter.setAttribute("aria-label","Reported spend toward limit");
      detail.append(block("line",el("small",a.access),el("small","$"+a.spent+" / $"+a.limit)),meter,
        btn(a.status==="Submitted"?"Review result →":"View assignment →",()=>{tab=2;draw();},"bright"));
    }else if(a.status==="Submitted")detail.append(block("line",btn("Approve",()=>decide(a,"Completed"),"bright"),btn("Request changes",()=>decide(a,"Changes requested"))));
    else if(a.status==="Completed")detail.append(el("small","Approved · See Team Room"));
    else{const next=["Paused","Blocked"].includes(a.status)?"Assigned":"Paused";detail.append(btn(next==="Assigned"?"Return to queue":"Pause",()=>decide(a,next),"bright"));}
    stage.append(detail);
  }
  reset();
  if($("providers")){
    const groups=[
      ["ChatGPT","chat"],["Claude","chat"],["Gemini","chat"],["Grok","chat"],["Copilot","chat"],
      ["Claude Code","code"],["Codex","code"],["Cursor","code"],["Local models","chat"],
      ["LangGraph","api"],["CrewAI","api"],["Custom agents","api"]
    ];
    const methods={
      chat:"Copy the task and its completion criteria into a conversation. Record the reply as a result or blocker, then review it in Agent Desk.",
      code:"Give the coding agent a downloaded task file. Ask it to fill out the reply object with its result and test notes. Paste the reply into the matching assignment for review.",
      api:"Run the Python adapter beside your agent, or use the HTTP API. It checks for saved assignments, sends progress and returns a result for review. You control which tools the agent can request."
    };
    const choose=i=>{
      const [name,type]=groups[i];
      $("providerName").textContent=name;$("method").textContent=methods[type];
      [...$("providers").children].forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
    };
    groups.forEach(([name],i)=>$("providers").append(btn(name,()=>choose(i))));
    choose(0);
  }
})();
