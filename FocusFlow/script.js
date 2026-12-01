const $ = (id) => document.getElementById(id);
$("date").textContent = new Intl.DateTimeFormat(undefined, { weekday:"long", month:"long", day:"numeric" }).format(new Date());

let tasks = JSON.parse(localStorage.getItem("focusflow-tasks") || "[]");
function saveTasks(){ localStorage.setItem("focusflow-tasks", JSON.stringify(tasks)); }
function renderTasks(){
  $("tasks").innerHTML = "";
  tasks.forEach((task,index)=>{
    const li=document.createElement("li"); if(task.done) li.classList.add("done");
    const checkbox=document.createElement("input"); checkbox.type="checkbox"; checkbox.checked=task.done; checkbox.setAttribute("aria-label","Mark task complete");
    checkbox.addEventListener("change",()=>{tasks[index].done=checkbox.checked;saveTasks();renderTasks();});
    const span=document.createElement("span"); span.textContent=task.text;
    const remove=document.createElement("button"); remove.textContent="Delete"; remove.setAttribute("aria-label","Delete task");
    remove.addEventListener("click",()=>{tasks.splice(index,1);saveTasks();renderTasks();});
    li.append(checkbox,span,remove); $("tasks").append(li);
  });
  const remaining=tasks.filter(t=>!t.done).length;
  $("task-count").textContent=`${remaining} remaining · ${tasks.length} total`;
}
$("task-form").addEventListener("submit",e=>{
  e.preventDefault(); const text=$("task-input").value.trim(); if(!text)return;
  tasks.push({text,done:false}); saveTasks();renderTasks();$("task-input").value="";
});
renderTasks();

const notes=$("notes"); notes.value=localStorage.getItem("focusflow-notes")||"";
notes.addEventListener("input",()=>{localStorage.setItem("focusflow-notes",notes.value);$("save-status").textContent="Saved";});
let seconds=25*60, interval=null, isBreak=false;
function display(){ $("timer").textContent=`${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`; }
function resetTimer(){clearInterval(interval);interval=null;seconds=isBreak?5*60:25*60; $("start").textContent="Start";display();}
$("start").addEventListener("click",()=>{
  if(interval){clearInterval(interval);interval=null;$("start").textContent="Start";return;}
  $("start").textContent="Pause";
  interval=setInterval(()=>{
    seconds--;display();
    if(seconds<=0){clearInterval(interval);interval=null;isBreak=!isBreak;seconds=isBreak?5*60:25*60;$("start").textContent="Start";display();alert(isBreak?"Focus session complete! Take a 5-minute break.":"Break over! Ready to focus?");}
  },1000);
});
$("reset").addEventListener("click",resetTimer);
display();
