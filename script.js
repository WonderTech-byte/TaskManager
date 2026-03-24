
let taskList = document.querySelector("#task-list ul");



taskList.addEventListener("click", (e) => {

    if(e.target.textContent == "delete"){

       let istrue = confirm("are you sure you want to delete it!")
        if (istrue)e.target.parentElement.parentElement.remove();
    }

    if(e.target.textContent == "save"){
        const content = e.target.parentElement.parentElement
        let input = content.querySelector("input")
        input.readOnly = true;
        input.style.border = "transparent"

        const editBtn = e.target.parentElement
        const edit =  editBtn.querySelector('.edit')
        const save =  editBtn.querySelector('.save')
        edit.style.display = "block"
        save.style.display = "none"

    }

    if (e.target.textContent == "edit") {
        const content = e.target.parentElement.parentElement
        let input = content.querySelector("input")
        input.readOnly = false;
        input.focus()
        input.style.border = "1px solid grey"
        const editBtn = e.target.parentElement
        const edit =  editBtn.querySelector('.edit')
        const save =  editBtn.querySelector('.save')
        edit.style.display = "none"
        save.style.display = "block"
    }
})





const form = document.querySelector("#add-task");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    if(document.querySelector('h2').innerHTML = "Task list empty")document.querySelector('h2').innerHTML = "Tasks to Do"
    let valueOf = form.querySelector('input').value
    const val = valueOf;
    if(valueOf=== "") {alert("Please enter a value") ; return;}
    taskList.innerHTML += ` <li>
                  <span class="name"><input  id = "" type="text" value="${val}" readonly name="task"></span>
                    <div class="buttons">
                        <span class="edit" style="background: green">edit</span>
                        <span class="save" style="background: green">save</span>
                        <span class="delete">delete</span>
                    </div>
                </li>`
    form.querySelector('input').value = "";


})



const searchForm = document.querySelector("#search-tasks")
searchForm.addEventListener("input", (e) => {
    const searchInput = searchForm.querySelector("input").value.toLowerCase();
    const List = document.querySelectorAll("li");
    if(List.length === 0) document.querySelector('h2').innerHTML = "Task list empty"
    let count  = 0
    List.forEach(
        (li)=> { const text = li.querySelector("input").value.toLowerCase()
            if(text.includes(searchInput)){
                li.style.display = "flex"
                count +=1;
            }else {
                li.style.display = "none"
            }
        }
    )
    if (searchInput === "") {
        document.querySelector('h2').innerHTML = "Task to Do.";
    } else if (count === 0) {
        document.querySelector('h2').innerHTML = "Task not found.";
    }
})
