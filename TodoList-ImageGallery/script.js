// Hamburger menu toggle
    const hamburger = document.getElementById('ham-burger');
    const navLinks = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

// todo list functionality

const todInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

function addTask(){
  if(todInput.value === ''){  
    alert("Please Enter a Task"); 
    return;
  }
  else{
    let li = document.createElement('li');
    let span = document.createElement('span');
    li.innerHTML = todInput.value;
    span.innerHTML = "\u00d7";
    li.appendChild(span); 
    todoList.appendChild(li);
  } 
  todInput.value = '';
  saveData()
}

todoList.addEventListener("click", function(e){
  if(e.target.tagName === "LI"){
    e.target.classList.toggle("checked");
    saveData()
  }
  else if(e.target.tagName === "SPAN"){
    e.target.parentElement.remove();
    saveData()
  }
}, false);

const gallery = document.getElementById('gallery');
const imgInput = document.getElementById('image-input');
const uploadButton = document.getElementById('upload-btn');

uploadButton.addEventListener('click', uploadImage);

function uploadImage(e) {
  e.preventDefault();

  if (imgInput.files.length === 0) {
    alert("Please select an image");
    return;
  }

  const file = imgInput.files[0];
  const reader = new FileReader();

  reader.onload = function (e) {
    // Create container
    const imgContainer = document.createElement('div');
    imgContainer.classList.add('img-container');

    // Create image
    const img = document.createElement('img');
    img.src = e.target.result;
    img.alt = "Uploaded Image";
    img.classList.add('gallery-img');

    // Create cross button
    const deleteBtn = document.createElement('span');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.innerHTML = '&times;';

    // Delete functionality
    deleteBtn.addEventListener('click', () => {
      imgContainer.remove();
      saveData();
    });

    // Append image and delete button
    imgContainer.appendChild(img);
    imgContainer.appendChild(deleteBtn);
    gallery.appendChild(imgContainer);
    saveData();
  };

  reader.readAsDataURL(file);
}





// local storage functions
function saveData(){
  localStorage.setItem("data", todoList.innerHTML);
}

function showTask(){
  todoList.innerHTML = localStorage.getItem("data")
}
showTask(); 