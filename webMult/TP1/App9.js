let posts = fetch("https://jsonplaceholder.typicode.com/posts").then (res => res.json()).then(data => {
	for (let i = 0; i<5; i++) {
		console.log(data[i].title);
	}
}
)