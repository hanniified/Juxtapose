const toggle=document.getElementById("xpMenuToggle"),menu=document.getElementById("xpMenu"),progress=document.getElementById("xpProgress");
function closeMenu(){if(!toggle||!menu)return;toggle.setAttribute("aria-expanded","false");toggle.querySelector("span").textContent="+";menu.hidden=true}
if(toggle&&menu){toggle.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")==="true";toggle.setAttribute("aria-expanded",String(!open));toggle.querySelector("span").textContent=open?"+":"×";menu.hidden=open});menu.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});document.addEventListener("click",e=>{if(!menu.hidden&&!menu.contains(e.target)&&!toggle.contains(e.target))closeMenu()})}
function updateProgress(){if(!progress)return;const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+"%"}
window.addEventListener("scroll",updateProgress,{passive:true});window.addEventListener("resize",updateProgress);updateProgress();const year=document.getElementById("xpYear");if(year)year.textContent=new Date().getFullYear();

const registrationTabs=[...document.querySelectorAll("[data-register-tab]")];
const registrationPanels=[...document.querySelectorAll("[data-register-panel]")];
function activateRegistration(tab,moveFocus=false){
  const name=tab.dataset.registerTab;
  registrationTabs.forEach(item=>{
    const selected=item===tab;
    item.setAttribute("aria-selected",String(selected));
    item.tabIndex=selected?0:-1;
  });
  registrationPanels.forEach(panel=>{panel.hidden=panel.dataset.registerPanel!==name});
  if(moveFocus)tab.focus();
}
registrationTabs.forEach((tab,index)=>{
  tab.addEventListener("click",()=>activateRegistration(tab));
  tab.addEventListener("keydown",event=>{
    let next=index;
    if(event.key==="ArrowRight")next=(index+1)%registrationTabs.length;
    else if(event.key==="ArrowLeft")next=(index+registrationTabs.length-1)%registrationTabs.length;
    else if(event.key==="Home")next=0;
    else if(event.key==="End")next=registrationTabs.length-1;
    else return;
    event.preventDefault();
    activateRegistration(registrationTabs[next],true);
  });
});
document.querySelectorAll("[data-registration-form]").forEach(form=>{
  form.addEventListener("submit",event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const type=form.dataset.registrationForm;
    const lines=["Rung Reet Sequel — "+type+" registration",""];
    for(const [label,value] of new FormData(form).entries()){
      const cleanValue=String(value).trim();
      if(cleanValue)lines.push(label+": "+cleanValue);
    }
    const subject="Rung Reet Sequel "+type+" registration";
    window.location.href="mailto:live.juxtapose@gmail.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(lines.join("\n"));
  });
});
