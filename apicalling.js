//Api calling logic with async and await
const Todosdata = async () => {
  try {
    let result = await fetch("https://jsonplaceholder.typicode.com/todos");
    let data = await result.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
Todosdata();

