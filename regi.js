function validateForm() {
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let phone = document.getElementById("phone").value;
  let dob = document.getElementById("dob").value;
  let gender = document.querySelector('input[name="gender"]:checked');
  let course = document.getElementById("course").value;
  let comment = document.getElementById("comment").value.trim();
  let agree = document.getElementById("agree").checked;

  // Username
  if (username === "") {
    alert("Username is required");
    return false;
  }

  // Password
  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return false;
  }

  // Confirm Password
  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return false;
  }

  // Phone number (10 digits)
  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Enter valid 10 digit phone number");
    return false;
  }

  // DOB empty
  if (dob === "") {
    alert("Please select Date of Birth");
    return false;
  }

  let today = new Date();
  let selectedDate = new Date(dob);
  let age = today.getFullYear() - selectedDate.getFullYear();

  if (selectedDate > today) {
    alert("Date of Birth cannot be in future");
    return false;
  }

  if (age < 18) {
    alert("You must be at least 18 years old");
    return false;
  }

  // Gender
  if (gender == null) {
    alert("Please select gender");
    return false;
  }

  // Course
  if (course === "") {
    alert("Please select a course");
    return false;
  }

  // Comment
  if (comment === "") {
    alert("Please enter comment");
    return false;
  }

  // Agree checkbox
  if (!agree) {
    alert("You must agree to terms and conditions");
    return false;
  }

  // Success
  alert(
    "Registration Successful!\n\n" +
      "Username: " +
      username +
      "\n" +
      "Gender: " +
      gender.value +
      "\n" +
      "Course: " +
      course
  );

  return true;
}
