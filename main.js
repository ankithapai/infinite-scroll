const container = document.getElementById('item-container');
const sentinel = document.getElementById('sentinel');
let page = 1;

// 1. Function to fetch and render data
async function loadItems() {
    // Simulate an API call
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`);
    const data = await response.json();

    data.forEach(item => {
        const div = document.createElement('div');
        div.className = 'item';
        div.innerHTML = `<h3>${item.title}</h3><p>${item.body}</p>`;
        container.appendChild(div);
    });

    page++; // Increment for the next fetch
}

// 2. The Observer Logic
const observer = new IntersectionObserver((entries) => {
    console.log("Observer triggered:", entries);
    // entries[0] is the sentinel
    if (entries[0].isIntersecting) {
        console.log("Sentinel visible! Loading data...");
        loadItems();
    }
}, {
    threshold: 0.1 // Trigger when 10% of the sentinel is visible
});

// 3. Start observing
observer.observe(sentinel);