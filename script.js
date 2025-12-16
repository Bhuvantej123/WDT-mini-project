// Data Storage
let books = [
    { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '978-0-7432-7356-5', category: 'Fiction', status: 'Available' },
    { id: '2', title: '1984', author: 'George Orwell', isbn: '978-0-452-28423-4', category: 'Fiction', status: 'Issued' },
    { id: '3', title: 'Clean Code', author: 'Robert C. Martin', isbn: '978-0-13-235088-4', category: 'Computer Science', status: 'Available' },
    { id: '4', title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', isbn: '978-0-262-03384-8', category: 'Computer Science', status: 'Available' },
    { id: '5', title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '978-0-14-143951-8', category: 'Fiction', status: 'Issued' },
    { id: '6', title: 'The Catcher in the Rye', author: 'J.D. Salinger', isbn: '978-0-316-76948-0', category: 'Fiction', status: 'Lost' }
];

let members = [
    { id: '1', name: 'John Doe', memberId: 'STU-2024-001', email: 'john.doe@college.edu', booksHeld: 2 },
    { id: '2', name: 'Jane Smith', memberId: 'STU-2024-002', email: 'jane.smith@college.edu', booksHeld: 1 },
    { id: '3', name: 'Michael Johnson', memberId: 'STU-2024-003', email: 'michael.j@college.edu', booksHeld: 0 },
    { id: '4', name: 'Dr. Sarah Williams', memberId: 'FAC-2024-001', email: 's.williams@college.edu', booksHeld: 3 },
    { id: '5', name: 'Emily Brown', memberId: 'STU-2024-004', email: 'emily.brown@college.edu', booksHeld: 1 },
    { id: '6', name: 'Prof. David Lee', memberId: 'FAC-2024-002', email: 'd.lee@college.edu', booksHeld: 5 }
];

let editingBookId = null;
let editingMemberId = null;
let transactions = [
    { time: '14:30', type: 'Issue', book: 'The Great Gatsby', member: 'John Doe', status: 'Completed' },
    { time: '13:15', type: 'Return', book: 'Pride and Prejudice', member: 'Emily Brown', status: 'Completed' },
    { time: '11:45', type: 'Issue', book: 'Clean Code', member: 'Jane Smith', status: 'Completed' },
    { time: '10:20', type: 'Return', book: 'Introduction to Algorithms', member: 'Michael Johnson', status: 'Completed' },
    { time: '09:00', type: 'Issue', book: '1984', member: 'Dr. Sarah Williams', status: 'Completed' }
];

// Navigation
function navigateTo(page) {
    // Update active page
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`${page}-page`).classList.add('active');

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.querySelector(`[data-page="${page}"]`).classList.add('active');

    // Update URL hash
    window.location.hash = page;
}

// Handle hash changes
window.addEventListener('hashchange', () => {
    const page = window.location.hash.slice(1) || 'dashboard';
    navigateTo(page);
});

// Initialize navigation
document.addEventListener('DOMContentLoaded', () => {
    const page = window.location.hash.slice(1) || 'dashboard';
    navigateTo(page);

    // Setup nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            navigateTo(page);
        });
    });

    // Initialize tables
    renderBooks();
    renderMembers();
    renderTransactions();
});

// Books Management
function renderBooks() {
    const tbody = document.getElementById('books-tbody');
    const searchQuery = document.getElementById('book-search').value.toLowerCase();
    
    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchQuery) ||
        book.author.toLowerCase().includes(searchQuery) ||
        book.isbn.toLowerCase().includes(searchQuery) ||
        book.category.toLowerCase().includes(searchQuery)
    );

    if (filteredBooks.length === 0) {
        tbody.innerHTML = '';
        document.getElementById('books-empty').style.display = 'block';
        return;
    }

    document.getElementById('books-empty').style.display = 'none';
    
    tbody.innerHTML = filteredBooks.map(book => `
        <tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.isbn}</td>
            <td>${book.category}</td>
            <td><span class="badge ${getStatusBadgeClass(book.status)}">${book.status}</span></td>
            <td>
                <button class="action-btn edit" onclick="editBook('${book.id}')" title="Edit">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                </button>
                <button class="action-btn delete" onclick="deleteBook('${book.id}')" title="Delete">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </td>
        </tr>
    `).join('');
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'Available': return 'badge-green';
        case 'Issued': return 'badge-blue';
        case 'Lost': return 'badge-red';
        default: return 'badge-gray';
    }
}

function filterBooks() {
    renderBooks();
}

function openBookModal(bookId = null) {
    editingBookId = bookId;
    const modal = document.getElementById('book-modal');
    const title = document.getElementById('book-modal-title');
    
    if (bookId) {
        const book = books.find(b => b.id === bookId);
        title.textContent = 'Edit Book';
        document.getElementById('book-title').value = book.title;
        document.getElementById('book-author').value = book.author;
        document.getElementById('book-isbn').value = book.isbn;
        document.getElementById('book-category').value = book.category;
        document.getElementById('book-status').value = book.status;
    } else {
        title.textContent = 'Add New Book';
        document.getElementById('book-form').reset();
    }
    
    modal.classList.add('active');
}

function closeBookModal() {
    document.getElementById('book-modal').classList.remove('active');
    editingBookId = null;
}

function editBook(id) {
    openBookModal(id);
}

function deleteBook(id) {
    if (confirm('Are you sure you want to delete this book?')) {
        books = books.filter(book => book.id !== id);
        renderBooks();
    }
}

function handleBookSubmit(e) {
    e.preventDefault();
    
    const bookData = {
        title: document.getElementById('book-title').value,
        author: document.getElementById('book-author').value,
        isbn: document.getElementById('book-isbn').value,
        category: document.getElementById('book-category').value,
        status: document.getElementById('book-status').value
    };

    if (editingBookId) {
        books = books.map(book => 
            book.id === editingBookId ? { ...bookData, id: book.id } : book
        );
    } else {
        const newBook = {
            ...bookData,
            id: String(books.length + 1)
        };
        books.push(newBook);
    }

    renderBooks();
    closeBookModal();
}

// Members Management
function renderMembers() {
    const tbody = document.getElementById('members-tbody');
    const searchQuery = document.getElementById('member-search').value.toLowerCase();
    
    const filteredMembers = members.filter(member =>
        member.name.toLowerCase().includes(searchQuery) ||
        member.memberId.toLowerCase().includes(searchQuery) ||
        member.email.toLowerCase().includes(searchQuery)
    );

    if (filteredMembers.length === 0) {
        tbody.innerHTML = '';
        document.getElementById('members-empty').style.display = 'block';
        return;
    }

    document.getElementById('members-empty').style.display = 'none';
    
    tbody.innerHTML = filteredMembers.map(member => `
        <tr>
            <td>${member.memberId}</td>
            <td>${member.name}</td>
            <td>${member.email}</td>
            <td><span class="badge ${member.booksHeld > 0 ? 'badge-blue' : 'badge-gray'}">${member.booksHeld}</span></td>
            <td>
                <button class="action-btn edit" onclick="editMember('${member.id}')" title="Edit">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                </button>
                <button class="action-btn delete" onclick="deleteMember('${member.id}')" title="Delete">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </td>
        </tr>
    `).join('');
}

function filterMembers() {
    renderMembers();
}

function openMemberModal(memberId = null) {
    editingMemberId = memberId;
    const modal = document.getElementById('member-modal');
    const title = document.getElementById('member-modal-title');
    
    if (memberId) {
        const member = members.find(m => m.id === memberId);
        title.textContent = 'Edit Member';
        document.getElementById('member-name').value = member.name;
        document.getElementById('member-id').value = member.memberId;
        document.getElementById('member-email').value = member.email;
        document.getElementById('member-phone').value = '';
        document.getElementById('member-books').value = member.booksHeld;
        
        const memberType = member.memberId.startsWith('STU') ? 'Student' : 'Faculty';
        document.getElementById('member-type').value = memberType;
        document.getElementById('member-type').disabled = true;
        
        document.getElementById('member-id-group').style.display = 'block';
        document.getElementById('member-books-group').style.display = 'block';
    } else {
        title.textContent = 'Add New Member';
        document.getElementById('member-form').reset();
        document.getElementById('member-type').disabled = false;
        document.getElementById('member-id-group').style.display = 'none';
        document.getElementById('member-books-group').style.display = 'none';
    }
    
    modal.classList.add('active');
}

function closeMemberModal() {
    document.getElementById('member-modal').classList.remove('active');
    editingMemberId = null;
}

function editMember(id) {
    openMemberModal(id);
}

function deleteMember(id) {
    if (confirm('Are you sure you want to delete this member?')) {
        members = members.filter(member => member.id !== id);
        renderMembers();
    }
}

function handleMemberSubmit(e) {
    e.preventDefault();
    
    const memberData = {
        name: document.getElementById('member-name').value,
        email: document.getElementById('member-email').value,
        booksHeld: editingMemberId ? parseInt(document.getElementById('member-books').value) : 0
    };

    if (editingMemberId) {
        members = members.map(member => 
            member.id === editingMemberId 
                ? { ...memberData, id: member.id, memberId: member.memberId } 
                : member
        );
    } else {
        const memberType = document.getElementById('member-type').value;
        const prefix = memberType === 'Student' ? 'STU' : 'FAC';
        const randomNum = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
        
        const newMember = {
            ...memberData,
            id: String(members.length + 1),
            memberId: `${prefix}-2024-${randomNum}`
        };
        members.push(newMember);
    }

    renderMembers();
    closeMemberModal();
}

// Transactions
function getCurrentTime() {
    const now = new Date();
    return now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
}

function handleIssueBook(e) {
    e.preventDefault();
    
    const memberId = document.getElementById('issue-member-id').value;
    const bookIsbn = document.getElementById('issue-book-isbn').value;
    const messageEl = document.getElementById('issue-message');

    if (!memberId || !bookIsbn) {
        showMessage(messageEl, 'Please fill in all fields', 'error');
        return;
    }

    // Find book and member details
    const book = books.find(b => b.isbn === bookIsbn);
    const member = members.find(m => m.memberId === memberId);

    const bookTitle = book ? book.title : `Book (${bookIsbn})`;
    const memberName = member ? member.name : memberId;

    // Add transaction to the list
    const newTransaction = {
        time: getCurrentTime(),
        type: 'Issue',
        book: bookTitle,
        member: memberName,
        status: 'Completed'
    };
    transactions.unshift(newTransaction);

    // Update book status if found
    if (book) {
        book.status = 'Issued';
        renderBooks();
    }

    // Update member books held if found
    if (member) {
        member.booksHeld++;
        renderMembers();
    }

    showMessage(messageEl, `Book issued successfully to ${memberId}`, 'success');
    
    document.getElementById('issue-member-id').value = '';
    document.getElementById('issue-book-isbn').value = '';

    // Update transactions table
    renderTransactions();

    setTimeout(() => {
        messageEl.style.display = 'none';
    }, 5000);
}

function handleReturnBook(e) {
    e.preventDefault();
    
    const bookIsbn = document.getElementById('return-book-isbn').value;
    const messageEl = document.getElementById('return-message');

    if (!bookIsbn) {
        showMessage(messageEl, 'Please enter a book ISBN', 'error');
        return;
    }

    // Find book details
    const book = books.find(b => b.isbn === bookIsbn);
    const bookTitle = book ? book.title : `Book (${bookIsbn})`;

    // Add transaction to the list
    const newTransaction = {
        time: getCurrentTime(),
        type: 'Return',
        book: bookTitle,
        member: 'Member',
        status: 'Completed'
    };
    transactions.unshift(newTransaction);

    // Update book status if found
    if (book) {
        book.status = 'Available';
        renderBooks();
    }

    showMessage(messageEl, 'Book returned successfully', 'success');
    
    document.getElementById('return-book-isbn').value = '';

    // Update transactions table
    renderTransactions();

    setTimeout(() => {
        messageEl.style.display = 'none';
    }, 5000);
}

function renderTransactions() {
    const tbody = document.querySelector('#transactions-page .card:last-child tbody');
    if (!tbody) return;

    tbody.innerHTML = transactions.map(transaction => `
        <tr>
            <td>${transaction.time}</td>
            <td><span class="badge ${transaction.type === 'Issue' ? 'badge-green' : 'badge-blue'}">${transaction.type}</span></td>
            <td>${transaction.book}</td>
            <td>${transaction.member}</td>
            <td><span class="badge badge-green">${transaction.status}</span></td>
        </tr>
    `).join('');
}

function showMessage(element, text, type) {
    element.textContent = text;
    element.className = `message ${type}`;
    element.style.display = 'flex';
}

// Close modals on outside click
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
        editingBookId = null;
        editingMemberId = null;
    }
});
