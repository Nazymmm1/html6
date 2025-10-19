console.log("Nazym, SE-2435");
alert("Hello,JavaScript world! ");

let name= "Nazym";
let age=19;
let message1="Hi gurls";
let message2="I am "

console.log(age);
let a=9;
let b=17;

let sum= a+b;
let difference=a-b;
let divide=b/a;
let product= a*b;

console.log("Sum : "+ sum);
console.log("difference : "+ difference);
console.log("Divide : "+ divide);
console.log("Product : "+ product);

console.log(message1+" "+message2+ name)

const button1= document.getElementById("button1");
const message= document.getElementById("message");

button1.addEventListener("click",function(){
    message.textContent="Thank you too for visiting us🌸";
});
const lightbtn= document.getElementById("light-mode");
const fontbtn= document.getElementById("cute-font");
const body= document.getElementsByClassName("To-Do")[0];
const header_text= document.getElementById("header-text");
lightbtn.addEventListener("click",function(){
    body.style.backgroundColor="#e4d8ebff";
    body.style.color="#32257a";
    header_text.style.color="#89b35dff";
});
fontbtn.addEventListener("click",function(){
    body.style.fontFamily="'Comic Sans MS', 'Comic Neue', cursive";
    body.style.fontSize="1.3rem";
})

const list=document.getElementById("todo-list");
const addButton=document.getElementById("add-item");
const removeButton=document.getElementById("remove-item");

addButton.addEventListener("click",function(){
    const newItem= document.createElement("li");
    newItem.textContent= "New Item " + (list.children.length+1);
    list.appendChild(newItem);
})
removeButton.addEventListener("click",function(){
    if(list.lastChild){
        list.removeChild(list.lastChild);
    }
    else{
        alert("The To-Do has no elements in it.");
    }
})

const box=document.getElementById("box");
box.addEventListener("mouseover",function(){
    box.style.backgroundColor="#d183a9";
    box.style.transform="scale(1.05)";
})
box.addEventListener("mouseout",function(){
    box.style.backgroundColor="lightblue";
    box.style.transform="scale(1)";
})

const liveInput=document.getElementById("live-input");
const displayInput=document.getElementById("display-text");

liveInput.addEventListener("keyup",function(){
    displayInput.textContent= "You typed: "+ liveInput.value;
})

const taskInput = document.getElementById("todo-item");
const addButton1 = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

let tasks = [];

function showTasks() {
  taskList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = tasks[i].text;
    if (tasks[i].done) {
      span.classList.add("completed");
    }

    span.onclick = () => {
      tasks[i].done = !tasks[i].done;
      showTasks();
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "btn btn-outline-danger btn-sm ms-2";
    delBtn.onclick = () => {
      tasks.splice(i, 1);
      showTasks();
    };

    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  }
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  const newTask = { text: text, done: false };
  tasks.push(newTask);
  taskInput.value = "";
  showTasks();
}

addButton1.onclick = addTask;
taskInput.onkeyup = (event) => {
  if (event.key === "Enter") addTask();
};
