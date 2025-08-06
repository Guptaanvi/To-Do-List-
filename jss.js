const create=document.getElementById("create-button");
const input=document.getElementById("todo-input");
const items=document.getElementById("items");
const parent=document.getElementById("parent");


let counter=0;
let todoList = {task:[] , taskDone:[]};
let editIndex=-1;

// Load existing todo items from localStorage
const store = accessLocal() ;

if(store && Array.isArray(store.task) && Array.isArray(store.taskDone))
{
    store.task.forEach((element , index) =>
    {
        let done = store.taskDone[index] === "true";
        addingElements(element , done);
    });
}


//event listener when pressing the enter key
input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
    let value = input.value;
    if (validValue(value)) {
        if (create.innerText === "edit") {
            edit(value);
            create.innerText = "Add";
        } else {
            addingElements(value);
            LocalStorage(value , "false");
        }
    }
    input.value = "";
}

});


//function to add elements to the todo list on clicking tha add button
create.addEventListener("click",function(e)
{
    let value = input.value;
    if (validValue(value))
    {
        if(create.innerText === "edit")
        {
            edit(value);
            create.innerText = "Add";
        }
        else
        {
            addingElements(value);
            LocalStorage(value , "false");
        }
    }
    else
        {
            alert("Please enter a valid todo item.");
            return;
        }
    input.value = "";
});



    //function that work on clicking the delete button
    parent.addEventListener("click", function(e) {
            if (e.target.classList.contains("delete-button")) {
                editIndex=findIndex(e);
                let store =accessLocal();
                store.task.splice(editIndex, 1);
                store.taskDone.splice(editIndex, 1);
                localStorage.setItem("todo", JSON.stringify(store));
                let itemDiv = e.target.parentNode;
                itemDiv.remove();
            }
        });

        //function that work on clicking the edit button
parent.addEventListener("click", function(e) {
    if (e.target.classList.contains("edit-button"))
    {
        editIndex = findIndex(e);
        let store=accessLocal();
        let currentText = store.task[editIndex];
        input.value=currentText;
        create.innerText="edit";

    }
});

function accessLocal() {
    let store = localStorage.getItem("todo");
    return store ? JSON.parse(store) : { task: [], taskDone: [] };
}


function findIndex(e)
{
    let itemDiv = e.target.parentNode;
    editIndex = Array.from(parent.children).indexOf(itemDiv);
    return editIndex;
}
function edit(edited )
{
    let store=accessLocal();
    let itemDiv = parent.children[editIndex];
    if(edited!==null && edited !== "")
        {
            store.task.splice(editIndex, 1, edited);
            localStorage.setItem("todo", JSON.stringify(store));
            itemDiv.querySelector("p").innerText = edited;
        }
        else
        {
            store.task.splice(editIndex, 1);
            store.taskDone.splice(editIndex, 1);
            localStorage.setItem("todo", JSON.stringify(store));
            itemDiv.remove();
        }
        editIndex=-1;
}



//function to add data in local storage
function LocalStorage(value , str )
{
    let store = JSON.parse(localStorage.getItem("todo")) ||{ task: [] , taskDone:[]};
    store.task.push(value.trim());
    store.taskDone.push(str);
    let jsonData = JSON.stringify(store);
    localStorage.setItem("todo",jsonData );

}
//function to check if a value is valid or not
function validValue(value)
{
    if(value.trim() === "") {
        alert("Please enter a valid todo item.");
        return false;
    }
    return true;
}


//function when checkbox is clicked
parent.addEventListener("click" , function(e)
{
    let store=accessLocal();
    let itemDiv = e.target.parentNode;
    let index = Array.from(parent.children).indexOf(itemDiv);
    if (e.target.classList.contains("check-list"))
    {
        let check = itemDiv.querySelector("input");
        let para = itemDiv.querySelector("p");
        if(check.checked)
        {
            para.style.textDecoration = "line-through";
            store.taskDone[index]="true";
        }
        else
        {
            para.style.textDecoration = "none";
            store.taskDone[index]="false";
        }
    }
    localStorage.setItem("todo" , JSON.stringify(store));
})


        //function to add elements on the html page
function addingElements(value , done)
{
    let p =document.createElement("p");
    let div=document.createElement("div");
    let check = document.createElement("input");
    check.type = "checkbox";
    check.className="check-list";
    div.id=`item-${counter}`;
    counter++;
    check.checked = done; 

    if (done) {
        p.style.textDecoration = "line-through"; 
    }
    div.style.display="flex";
    div.style.alignItems="center";
    let dltbtn=document.createElement("button");
    dltbtn.innerText="Delete";
    dltbtn.className="delete-button button";

    let editbtn=document.createElement("button");
    editbtn.innerText="Edit";
    editbtn.className="edit-button button";

    p.innerText = value.trim();;
    div.append(check,p ,dltbtn,editbtn);
    parent.appendChild(div);
}
