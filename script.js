const quote = document.getElementById("quote");
const author = document.getElementById("author");
const btn = document.getElementById("btn");

async function getQuote() {
    try {
        btn.disabled = true;
        btn.textContent = "Loading...";

        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok) {
            throw new Error("Failed to fetch quote.");
        }

        const data = await response.json();

        quote.textContent = `"${data.quote}"`;
        author.textContent = `— ${data.author}`;
    } catch (error) {
        quote.textContent = "Something went wrong. Please try again.";
        author.textContent = "";
        console.error(error);
    } finally {
        btn.disabled = false;
        btn.textContent = "New Quote";
    }
}

btn.addEventListener("click", getQuote);

// Load a quote when the page first opens
getQuote();