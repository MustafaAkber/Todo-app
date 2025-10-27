var firebaseConfig = {
  apiKey: "AIzaSyA1yCIxvEG-EP7J-1Rp54PmDMtBIlh1iRM",
  authDomain: "todo-19fa8.firebaseapp.com",
  projectId: "todo-19fa8",
  storageBucket: "todo-19fa8.firebasestorage.app",
  messagingSenderId: "743388414723",
  appId: "1:743388414723:web:864cef7c7dec32178b9f36"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);

var userInput = document.getElementById("todoInput");

firebase.
database().ref("tasks").on("child_added", function (data) {
  console.log(data.val());
    var todoList = document.getElementById("list");
    var liElement = document.createElement("li");
    var liText = document.createTextNode(data.val().value);
    liElement.appendChild(liText);
    todoList.appendChild(liElement);
    
    // delete button

    var delBtnElement = document.createElement("button");
    var delBtnText = document.createTextNode("Delete");

    delBtnElement.appendChild(delBtnText);

    delBtnElement.setAttribute("id", data.val().key);
    delBtnElement.setAttribute("class", "btn btn-sm btn-danger me-1");
    delBtnElement.setAttribute("onclick", "deleteSingleItem(this)");

    // Edit button
    
    var btnDiv = document.createElement('div');
    var editBtnElement = document.createElement("button");
    var editBtnText = document.createTextNode("Edit");
    
    editBtnElement.appendChild(editBtnText);
    
    editBtnElement.setAttribute("id", data.val().key);
    editBtnElement.setAttribute("class", "btn btn-sm btn-primary");
    editBtnElement.setAttribute("onclick", "editSingleItem(this)");
    
    btnDiv.appendChild(delBtnElement);
    btnDiv.appendChild(editBtnElement);
    liElement.appendChild(btnDiv);
  });
  
  
  function addTodo() {
  if (userInput.value === "") {
    alert("Empty Input");
  } else {
    var database = firebase.database().ref("tasks");
    var key = database.push().key
    var todo = {
      value: userInput.value,
      key : key,
    }
    database.child(key).set(todo);
    userInput.value = "";

  }
}

function deleteAll() {
  var list = document.getElementById("list");

  list.innerHTML = "";
}

function deleteSingleItem(btn) {
  firebase.database().ref("tasks").child(btn.id).remove();
  btn.parentNode.parentNode.remove();
  
}

function editSingleItem(btn) {
  var updatedValue = prompt("enter updated Value");
  var newValue = {
    value: updatedValue,
    key: btn.id,
  }
  firebase.database().ref("tasks").child(btn.id).set(newValue);
  btn.parentNode.parentNode.childNodes[0].data = updatedValue;
}


// CRUD Operation


// C = create
// R = read
// U = update
// D = delete