var userInput = document.getElementById("todoInput");

function addTodo() {
  if (userInput.value === "") {
    alert("Empty Input");
  } else {
    var todoList = document.getElementById("list");
    var liElement = document.createElement("li");
    var liText = document.createTextNode(userInput.value);
    liElement.appendChild(liText);
    todoList.appendChild(liElement);

    // delete button

    var delBtnElement = document.createElement("button");
    var delBtnText = document.createTextNode("Delete");

    delBtnElement.appendChild(delBtnText);

    delBtnElement.setAttribute("class", "btn btn-sm btn-danger me-1");
    delBtnElement.setAttribute("onclick", "deleteSingleItem(this)");

    // Edit button

    var btnDiv = document.createElement('div');
    var editBtnElement = document.createElement("button");
    var editBtnText = document.createTextNode("Edit");

    editBtnElement.appendChild(editBtnText);

    editBtnElement.setAttribute("class", "btn btn-sm btn-primary");
    editBtnElement.setAttribute("onclick", "editSingleItem(this)");

    btnDiv.appendChild(delBtnElement);
    btnDiv.appendChild(editBtnElement);
    liElement.appendChild(btnDiv);

    userInput.value = "";
  }
  console.log(liElement);
}

function deleteAll() {
  var list = document.getElementById("list");

  list.innerHTML = "";
}

function deleteSingleItem(btn) {
  btn.parentNode.parentNode.remove();
}

function editSingleItem(btn) {
  var updatedValue = prompt("enter updated Value");

  btn.parentNode.parentNode.childNodes[0].data = updatedValue;
}


// CRUD Operation


// C = create
// R = read
// U = update
// D = delete