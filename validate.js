//validation logic
function validate() {
  //request data gathering logic
  let uname = document.getElementById("username").ariaValueMax;
  let pswd = document.getElementById("pswd").value;
  let regexp = /[a-z][A-Z]/;
  let Confirmpswd = document.getElementById("Confirmpswd").value;
  let regexp1 = /[0-9]{10}/;
  let phoneno = document.getElementById("phone").value;
  let dob = document.getElementById("dob").value;
  let gender = document.getElementById("gender").value;
  let emailid = document.getElementById("email").value;
  let mailid = document.getElementById("email").value;
  //validtion logic
  if (uname == "") {
    alert("please enter username");
    return false;
  }
  if (pswd == "") {
    alert("please enter password");
    return false;
  }
  if (pswd.length < 8 || pswd.length > 12) {
    alert("password should be minimum 8 characters and maximum 12 characters");
    return false;
  }
  if (regexp.text(pswd)) {
    alert("password should be combination of both small and capital letters");
  }
  if ((Confirmpswd = "")) {
    alert("please re-enter confirm password");
    return false;
  }
  if (pswd != Confirmpswd) {
    alert("password should match");
    return false;
  }
  if (phoneno == "") {
    alert("please enter phone number");
    return false;
  }
  if (!regexp1.test(phoneno)) {
    alert("enter valid mobile number with 10 digits");
    return false;
  }
  if (emailid == "") {
    alert("please enter email id");
    return false;
  }
  if (!mailid.includes(".com")) {
    alert("Enter valid email");
    return false;
  }
  if (gender == "") {
    alert("please enter username");
    return false;
  }
  if (dob == "") {
    alert("please enter password");
    return false;
  }

  return true;
}
