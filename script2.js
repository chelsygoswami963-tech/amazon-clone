function openPanel() {
    document.getElementById("sidePanel").classList.add("active");
    document.getElementById("overlay").classList.add("active");
}

function closePanel() {
    document.getElementById("sidePanel").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");
}

function showDiv(divNumber) {
    // Hide all content divs
    const divs = document.querySelectorAll('.content-div');
    divs.forEach(div => {
        div.style.display = 'none';
    });

    // Show the selected div
    const selectedDiv = document.getElementById('div' + divNumber);
    if (selectedDiv) {
        selectedDiv.style.display = 'block';
    }

    // Update active button state
    const buttons = document.querySelectorAll('.btnx');
    buttons.forEach(button => {
        button.classList.remove('active');
    });

    // Determine which button corresponds to the divNumber
    // Assuming buttons are in order or have IDs like btnx1, btnx2, etc.
    const selectedButton = document.getElementById('btnx' + divNumber);
    if (selectedButton) {
        selectedButton.classList.add('active');
    }
}

// Initialize the first div (Home) on page load
document.addEventListener('DOMContentLoaded', () => {
    showDiv(1);

    // Check for logged-in user
    const currentUser = JSON.parse(localStorage.getItem('amazon_current_user'));
    if (currentUser) {
        // Update Navbar Greeting
        const navGreeting = document.querySelector('.nav-sign .n1 span a');
        if (navGreeting) {
            navGreeting.textContent = `Hello, ${currentUser.name}`;
        }

        // Update Side Panel Greeting
        const panelGreeting = document.querySelector('.panel-head h2');
        if (panelGreeting) {
            panelGreeting.textContent = `Hello, ${currentUser.name}`;
        }
    }

    // FAQ Data (Reduced to 5)
    const faqData = [
        { q: "What is Amazon Prime?", a: "Amazon Prime is a subscription service that offers members access to a variety of perks, including free two-day shipping on eligible items, access to Prime Video, Prime Music, and more." },
        { q: "How do I return an item?", a: "To return an item, go to 'Your Orders' and select 'Return or Replace Items'. Follow the prompts to choose your return method and print your return label." },
        { q: "Can I track my order?", a: "Yes, you can track your order by going to 'Your Orders' and clicking on 'Track Package' next to the order you want to track." },
        { q: "What payment methods are accepted?", a: "Amazon accepts a variety of payment methods, including credit cards (Visa, MasterCard, American Express), debit cards, and Amazon Gift Cards." },
        { q: "How do I contact customer service?", a: "You can contact customer service by going to the 'Help' section and selecting 'Need more help?' then 'Contact Us'." }
    ];

    const list_element = document.getElementById('faq-content');
    const pagination_element = document.getElementById('faq-pagination');

    let current_page = 1;
    let rows = faqData.length; // Show all items

    function displayList(items, wrapper, rows_per_page, page) {
        wrapper.innerHTML = "";
        page--;

        let start = rows_per_page * page;
        let end = start + rows_per_page;
        let paginatedItems = items.slice(start, end);

        for (let i = 0; i < paginatedItems.length; i++) {
            let item = paginatedItems[i];

            let item_element = document.createElement('div');
            item_element.classList.add('faq-item');

            let question = document.createElement('div');
            question.classList.add('faq-question');
            // Using innerHTML to include icon
            question.innerHTML = `<span>${item.q}</span> <i class="fa-solid fa-chevron-down"></i>`;

            let answer = document.createElement('div');
            answer.classList.add('faq-answer');
            answer.innerText = item.a;
            answer.style.display = 'none'; // Hidden by default

            // Accordion Toggle
            question.addEventListener('click', () => {
                const isVisible = answer.style.display === 'block';
                // Close all others
                wrapper.querySelectorAll('.faq-answer').forEach(el => el.style.display = 'none');
                wrapper.querySelectorAll('.faq-question i').forEach(el => el.style.transform = 'rotate(0deg)');

                if (!isVisible) {
                    answer.style.display = 'block';
                    question.querySelector('i').style.transform = 'rotate(180deg)';
                }
            });

            item_element.appendChild(question);
            item_element.appendChild(answer);
            wrapper.appendChild(item_element);
        }
    }

    function setupPagination(items, wrapper, rows_per_page) {
        wrapper.innerHTML = "";

        let page_count = Math.ceil(items.length / rows_per_page);

        // If only one page, hide pagination
        if (page_count <= 1) return;

        // Previous Button
        let prevBtn = paginationButton(current_page - 1, items, "Previous");
        prevBtn.disabled = current_page === 1;
        wrapper.appendChild(prevBtn);

        // Page Numbers
        for (let i = 1; i < page_count + 1; i++) {
            let btn = paginationButton(i, items, i);
            wrapper.appendChild(btn);
        }

        // Next Button
        let nextBtn = paginationButton(current_page + 1, items, "Next");
        nextBtn.disabled = current_page === page_count;
        wrapper.appendChild(nextBtn);
    }

    function paginationButton(page, items, text) {
        let button = document.createElement('button');
        button.innerText = text;
        button.classList.add('page-btn');

        if (typeof text === 'number') {
            if (current_page == page) button.classList.add('active');
        }

        button.addEventListener('click', function () {
            if (typeof text === 'number') {
                current_page = page;
            } else if (text === "Previous") {
                current_page--;
            } else if (text === "Next") {
                current_page++;
            }

            displayList(items, list_element, rows, current_page);
            setupPagination(items, pagination_element, rows);
        });

        return button;
    }

    // Initialize FAQ
    if (list_element && pagination_element) {
        displayList(faqData, list_element, rows, current_page);
        setupPagination(faqData, pagination_element, rows);
    }
});
