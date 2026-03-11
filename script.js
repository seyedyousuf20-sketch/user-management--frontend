const api = "http://localhost:8080";

window.onload = function(){
    loadUsers();
}

function addUser(){

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let age = document.getElementById("age").value.trim();

if(name === "" || email === "" || age === ""){
    alert("Please fill all fields");
    return;
}

fetch(api + "/insert",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name:name,
email:email,
age:parseInt(age)
})

})
.then(res => res.text())
.then(data => {
    alert(data);
    clearForm();
    loadUsers();
})
.catch(error => {
    console.error("Error:",error);
});

}

function loadUsers(){

fetch(api + "/getall")

.then(res => res.json())

.then(data => {

let table = "";

data.forEach(user => {

table += `
<tr>
<td>${user.id}</td>
<td>${user.name}</td>
<td>${user.email}</td>
<td>${user.age}</td>

<td>
<button onclick="editUser(${user.id},'${user.name}','${user.email}',${user.age})">Edit</button>
<button onclick="deleteUser(${user.id})">Delete</button>
</td>

</tr>
`;

});

document.getElementById("tableBody").innerHTML = table;

})
.catch(error => {
console.error("Error:",error);
});

}

function deleteUser(id){

if(!confirm("Are you sure to delete?")){
return;
}

fetch(api + "/delete/" + id,{
method:"DELETE"
})

.then(res => res.text())
.then(data => {
alert(data);
loadUsers();
})
.catch(error => {
console.error("Error:",error);
});

}

function editUser(id,name,email,age){

document.getElementById("id").value = id;
document.getElementById("name").value = name;
document.getElementById("email").value = email;
document.getElementById("age").value = age;

}

function updateUser(){

let id = document.getElementById("id").value;

if(id === ""){
alert("Click Edit before Update");
return;
}

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let age = document.getElementById("age").value.trim();

if(name === "" || email === "" || age === ""){
alert("Please fill all fields");
return;
}

fetch(api + "/update",{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
id:parseInt(id),
name:name,
email:email,
age:parseInt(age)
})

})
.then(res => res.text())
.then(data => {
alert(data);
clearForm();
loadUsers();
})
.catch(error => {
console.error("Error:",error);
});

}

function clearForm(){

document.getElementById("id").value = "";
document.getElementById("name").value = "";
document.getElementById("email").value = "";
document.getElementById("age").value = "";

}