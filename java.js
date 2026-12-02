function validateForm(event) {
event.preventDefault();   // Stop page reload
let x = document.forms["myForm"]["full_name"].value;


  if (x === "") {
    alert("Name must be filled out");
    return;

  
  }
  console.log(x);
}

