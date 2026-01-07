//tis is used to take current value
const emp_info = {
  firstName: "Macharla",
  lastName: "Sowmya",
  emp_details: function () {
    return this.firstName + " " + this.lastName;
  },
};
console.log(emp_info.emp_details());
