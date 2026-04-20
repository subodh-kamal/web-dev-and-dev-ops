// fetch("https://jsonplaceholder.typicode.com/posts/1")
//   .then((res) =>  res.json())
//   .then((data) => console.log(data));

async function getData() {
  console.log("Start");

  await fetch("https://example.com");

  console.log("End");
}

getData();
