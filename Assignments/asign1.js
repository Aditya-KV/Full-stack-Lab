
console.log("Welcome! The HTML, CSS, and JS files are connected successfully.");


const title = document.querySelector('h2');

if(title) {
    title.addEventListener('click', () => {
        alert("You clicked the topic title!");
    });
}