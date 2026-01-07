//apply method
const student_info = {
  student_details: function (qualification, branch) {
    return (
      this.Roll_no + " " + this.s_name + " " + qualification + " " + branch
    );
  },
};
const student = {
  Roll_no: 229,
  s_name: "M.sowmya",
};
console.log(student_info.student_details.apply(student, ["B.Tech", "CSE"]));
