let selectedCategory = "web";

function setCategory(category) {
    selectedCategory = category;

    document.getElementById("message").innerText =
        "Selected Category: " + category.toUpperCase();
}

function searchWorld() {
    let query = document.getElementById("searchInput").value.trim();

    if (query === "") {
        alert("Please enter something to search!");
        return;
    }

    let searchURL = "";

    switch (selectedCategory) {

        case "web":
            searchURL = "https://www.bing.com/search?q=";
            break;

        case "images":
            searchURL = "https://www.bing.com/images/search?q=";
            break;

        case "videos":
            searchURL = "https://www.bing.com/videos/search?q=";
            break;

        case "news":
            searchURL = "https://www.bing.com/news/search?q=";
            break;

        case "wiki":
            searchURL = "https://en.wikipedia.org/w/index.php?search=";
            break;
    }

    window.open(searchURL + encodeURIComponent(query), "_blank");
}

document.getElementById("searchInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchWorld();
    }
});
