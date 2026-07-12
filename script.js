const quotes = [
    {
        quote: "Success is the sum of small efforts, repeated day in and day out.",
        author: "Robert Collier"
    },
    {
        quote: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        quote: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        quote: "The future depends on what you do today.",
        author: "Mahatma Gandhi"
    },
    {
        quote: "Stay hungry. Stay foolish.",
        author: "Steve Jobs"
    },
    {
        quote: "Every accomplishment starts with the decision to try.",
        author: "John F. Kennedy"
    }
];

const quote = document.getElementById("quote");
const author = document.getElementById("author");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {

    const random = Math.floor(Math.random() * quotes.length);

    quote.textContent = `"${quotes[random].quote}"`;
    author.textContent = `— ${quotes[random].author}`;

});