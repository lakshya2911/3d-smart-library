// Exact JS implementation of library_function.java classes + visual metadata & event hooks

const BOOK_PALETTES = [
    { cover: '#1e3a5f', accent: '#60a5fa', spine: '#152c4a', foil: '#e2e8f0' },
    { cover: '#5b1f31', accent: '#fb7185', spine: '#421523', foil: '#fde68a' },
    { cover: '#164e3f', accent: '#34d399', spine: '#0f382d', foil: '#d1fae5' },
    { cover: '#4c2c69', accent: '#c084fc', spine: '#371e4d', foil: '#f3e8ff' },
    { cover: '#713f12', accent: '#fbbf24', spine: '#522c0a', foil: '#fef3c7' },
    { cover: '#1e293b', accent: '#38bdf8', spine: '#0f172a', foil: '#bae6fd' },
    { cover: '#7c2d12', accent: '#fb923c', spine: '#581f0b', foil: '#ffedd5' },
    { cover: '#1f3f58', accent: '#2dd4bf', spine: '#132a3c', foil: '#ccfbf1' }
];

export function paletteForBookId(bookID) {
    const idx = Math.abs(Number(bookID) || 0) % BOOK_PALETTES.length;
    return BOOK_PALETTES[idx];
}

export class Book {
    constructor(name, bookID, availability, author, publication) {
        this.name = String(name);
        this.bookID = Number(bookID);
        this.availability = Boolean(availability);
        this.author = String(author);
        this.publication = String(publication);
        this.palette = paletteForBookId(this.bookID);
    }

    displayDetailsLines() {
        return [
            `Book Name: ${this.name}`,
            `Book ID: ${this.bookID}`,
            `Availability: ${this.availability}`,
            `Author: ${this.author}`,
            `Publication: ${this.publication}`,
            '-------------------------'
        ];
    }
}

export class Member {
    constructor(Mname, MID, MNoOfBooks = 0) {
        this.Mname = String(Mname);
        this.MID = Number(MID);
        this.MNoOfBooks = Number(MNoOfBooks);
        this.borrowedBookIDs = [];
    }

    issueBook(bookID) {
        this.borrowedBookIDs.push(Number(bookID));
        this.MNoOfBooks++;
    }

    returnBook(bookID) {
        const idx = this.borrowedBookIDs.indexOf(Number(bookID));
        if (idx !== -1) {
            this.borrowedBookIDs.splice(idx, 1);
            this.MNoOfBooks--;
            return true;
        }
        return false;
    }

    displayMemberDetailsLines() {
        return [
            `Name: ${this.Mname}`,
            `Member ID: ${this.MID}`,
            `Books Issued: ${this.MNoOfBooks}`
        ];
    }
}

export class Student extends Member {
    constructor(Mname, MID, MNoOfBooks, enrNO, studentName) {
        super(Mname, MID, MNoOfBooks);
        this.enrNO = Number(enrNO);
        this.studentName = String(studentName);
        this.type = 'Student';
    }

    displayMemberDetailsLines() {
        return [
            ...super.displayMemberDetailsLines(),
            `Enrollment Number: ${this.enrNO}`,
            `Student Name: ${this.studentName}`
        ];
    }
}

export class Staff extends Member {
    constructor(Mname, MID, MNoOfBooks, staffID, StaffName) {
        super(Mname, MID, MNoOfBooks);
        this.staffID = Number(staffID);
        this.StaffName = String(StaffName);
        this.type = 'Staff';
    }

    displayMemberDetailsLines() {
        return [
            ...super.displayMemberDetailsLines(),
            `Staff ID: ${this.staffID}`,
            `Staff Name: ${this.StaffName}`
        ];
    }
}

export class Librarian {
    constructor(librarianID, librarianName, NoOfLibrarian, password) {
        this.librarianID = Number(librarianID);
        this.librarianName = String(librarianName);
        this.NoOfLibrarian = Number(NoOfLibrarian);
        this.password = String(password);
    }

    login(uname, pass) {
        return uname === this.librarianName && pass === this.password;
    }
}

export class Transaction {
    constructor(transactionID, bookID, memberID) {
        this.transactionID = Number(transactionID);
        this.bookID = Number(bookID);
        this.memberID = Number(memberID);
        this.returned = false;
        this.timestamp = new Date().toLocaleTimeString();
    }

    displayTransactionLines() {
        return [
            `Transaction ID: ${this.transactionID}`,
            `Book ID: ${this.bookID}`,
            `Member ID: ${this.memberID}`,
            `Returned: ${this.returned}`,
            '-------------------------'
        ];
    }
}

export class LibraryEngine {
    constructor() {
        this.books = [];
        this.students = [];
        this.staff = [];
        this.librarians = [];
        this.transactions = [];
        this.transactionCount = 1;
        this.loggedInLibrarian = null;
        this.consoleLines = [];
        this.listeners = new Set();

        const admin = new Librarian(1, 'admin', 1, 'admin123');
        this.librarians.push(admin);
        this.defaultAdmin = admin;
        this.log('Librarian added successfully!');
    }

    subscribe(fn) {
        this.listeners.add(fn);
        return () => this.listeners.delete(fn);
    }

    emit(event) {
        for (const fn of this.listeners) {
            fn(event, this);
        }
    }

    log(text, level = 'info') {
        const entry = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            time: new Date().toLocaleTimeString([], { hour12: false }),
            text,
            level
        };
        this.consoleLines.unshift(entry);
        if (this.consoleLines.length > 80) {
            this.consoleLines.length = 80;
        }
    }

    seedDemoData() {
        this.books = [];
        this.students = [];
        this.staff = [];
        this.transactions = [];
        this.transactionCount = 1;

        const sampleBooks = [
            new Book('Clean Code', 101, true, 'Robert C. Martin', 'Prentice Hall'),
            new Book('Java Complete Reference', 102, true, 'Herbert Schildt', 'McGraw-Hill'),
            new Book('Intro to Algorithms', 103, true, 'T. H. Cormen', 'MIT Press'),
            new Book('Design Patterns', 104, true, 'Erich Gamma', 'Addison-Wesley'),
            new Book('Operating Systems', 105, true, 'Silberschatz', 'Wiley'),
            new Book('Database Internals', 106, true, 'Alex Petrov', 'O\'Reilly')
        ];
        this.books.push(...sampleBooks);

        const s1 = new Student('Aarav Sharma', 201, 0, 2024001, 'Aarav Sharma');
        const s2 = new Student('Maya Verma', 202, 0, 2024002, 'Maya Verma');
        const st1 = new Staff('Dr. R. Kapoor', 301, 0, 9001, 'Dr. R. Kapoor');
        this.students.push(s1, s2);
        this.staff.push(st1);

        const b104 = this.books.find(b => b.bookID === 104);
        if (b104) {
            b104.availability = false;
            s1.issueBook(104);
            this.transactions.push(new Transaction(this.transactionCount++, 104, 201));
        }

        this.log('Demo catalog loaded (6 books, 3 members, 1 active loan).', 'system');
        this.emit({ type: 'SYNC_ALL' });
    }

    clearAll() {
        this.books = [];
        this.students = [];
        this.staff = [];
        this.transactions = [];
        this.transactionCount = 1;
        this.log('Library catalog cleared.', 'warn');
        this.emit({ type: 'SYNC_ALL' });
    }

    addBook({ name, bookID, author, publication }) {
        const id = Number(bookID);
        if (!name?.trim() || !author?.trim() || !publication?.trim() || !Number.isInteger(id) || id <= 0) {
            const msg = 'Please enter valid Book Name, positive numeric Book ID, Author, and Publication.';
            this.log(msg, 'error');
            return { ok: false, message: msg };
        }
        if (this.books.some(b => b.bookID === id)) {
            const msg = 'Book ID already exists!';
            this.log(msg, 'error');
            return { ok: false, message: msg };
        }
        const b = new Book(name.trim(), id, true, author.trim(), publication.trim());
        this.books.push(b);
        const msg = 'Book added successfully!';
        this.log(msg, 'success');
        this.emit({ type: 'ADD_BOOK', book: b });
        return { ok: true, message: msg, book: b };
    }

    displayAllBooks() {
        if (this.books.length === 0) {
            this.log('No books available!', 'warn');
            return { ok: false, message: 'No books available!', books: [] };
        }
        this.books.forEach(b => b.displayDetailsLines().forEach(l => this.log(l, 'info')));
        this.emit({ type: 'DISPLAY_BOOKS' });
        return { ok: true, message: `Displayed ${this.books.length} books.`, books: this.books };
    }

    searchBook(id) {
        const numId = Number(id);
        const found = this.books.find(b => b.bookID === numId);
        if (found) {
            this.log('Book found!', 'success');
            found.displayDetailsLines().forEach(l => this.log(l, 'info'));
            this.emit({ type: 'SEARCH_BOOK', book: found });
            return { ok: true, message: `Book found: ${found.name}`, book: found };
        }
        this.log('Book not found!', 'error');
        this.emit({ type: 'NOT_FOUND', target: 'book', id: numId });
        return { ok: false, message: 'Book not found!' };
    }

    updateBook(id, { name, author, publication }) {
        const numId = Number(id);
        const idx = this.books.findIndex(b => b.bookID === numId);
        if (idx === -1) {
            this.log('Book not found!', 'error');
            return { ok: false, message: 'Book not found!' };
        }
        if (!name?.trim() || !author?.trim() || !publication?.trim()) {
            const msg = 'Name, author, and publication are required.';
            this.log(msg, 'error');
            return { ok: false, message: msg };
        }
        const existing = this.books[idx];
        const updated = new Book(name.trim(), numId, existing.availability, author.trim(), publication.trim());
        this.books[idx] = updated;
        this.log('Book updated successfully!', 'success');
        this.emit({ type: 'UPDATE_BOOK', book: updated });
        return { ok: true, message: 'Book updated successfully!', book: updated };
    }

    deleteBook(id) {
        const numId = Number(id);
        const idx = this.books.findIndex(b => b.bookID === numId);
        if (idx === -1) {
            this.log('Book not found!', 'error');
            return { ok: false, message: 'Book not found!' };
        }
        const target = this.books[idx];
        if (!target.availability) {
            this.log('Book is currently issued!', 'error');
            this.emit({ type: 'ERROR_PULSE', book: target });
            return { ok: false, message: 'Book is currently issued!' };
        }
        this.books.splice(idx, 1);
        this.log('Book deleted successfully!', 'success');
        this.emit({ type: 'DELETE_BOOK', book: target });
        return { ok: true, message: 'Book deleted successfully!', book: target };
    }

    addStudent({ Mname, MID, enrNO, studentName }) {
        const mid = Number(MID);
        const enr = Number(enrNO);
        if (!Mname?.trim() || !studentName?.trim() || !Number.isInteger(mid) || mid <= 0 || !Number.isInteger(enr) || enr <= 0) {
            const msg = 'Please enter valid Member Name, positive Member ID, Enrollment No, and Student Name.';
            this.log(msg, 'error');
            return { ok: false, message: msg };
        }
        if (this.searchMember(mid)) {
            this.log('Member ID already exists!', 'error');
            return { ok: false, message: 'Member ID already exists!' };
        }
        const s = new Student(Mname.trim(), mid, 0, enr, studentName.trim());
        this.students.push(s);
        this.log('Student registered successfully!', 'success');
        this.emit({ type: 'REGISTER_MEMBER', member: s });
        return { ok: true, message: 'Student registered successfully!', member: s };
    }

    addStaff({ Mname, MID, staffID, StaffName }) {
        const mid = Number(MID);
        const sid = Number(staffID);
        if (!Mname?.trim() || !StaffName?.trim() || !Number.isInteger(mid) || mid <= 0 || !Number.isInteger(sid) || sid <= 0) {
            const msg = 'Please enter valid Member Name, positive Member ID, Staff ID, and Staff Name.';
            this.log(msg, 'error');
            return { ok: false, message: msg };
        }
        if (this.searchMember(mid)) {
            this.log('Member ID already exists!', 'error');
            return { ok: false, message: 'Member ID already exists!' };
        }
        const st = new Staff(Mname.trim(), mid, 0, sid, StaffName.trim());
        this.staff.push(st);
        this.log('Staff registered successfully!', 'success');
        this.emit({ type: 'REGISTER_MEMBER', member: st });
        return { ok: true, message: 'Staff registered successfully!', member: st };
    }

    searchMember(id) {
        const numId = Number(id);
        return this.students.find(s => s.MID === numId) || this.staff.find(s => s.MID === numId) || null;
    }

    getAllMembers() {
        return [...this.students, ...this.staff];
    }

    displayMembers() {
        const all = this.getAllMembers();
        if (all.length === 0) {
            this.log('No members registered!', 'warn');
            return { ok: false, message: 'No members registered!', members: [] };
        }
        all.forEach(m => {
            m.displayMemberDetailsLines().forEach(l => this.log(l, 'info'));
            this.log('-------------------------', 'info');
        });
        return { ok: true, message: `Listed ${all.length} members.`, members: all };
    }

    issueBook(memberID, bookID) {
        const m = this.searchMember(memberID);
        if (!m) {
            this.log('Member not found!', 'error');
            return { ok: false, message: 'Member not found!' };
        }
        if (m.MNoOfBooks >= 3) {
            this.log('Maximum book limit reached!', 'error');
            return { ok: false, message: 'Maximum book limit reached! (Limit: 3)' };
        }
        const b = this.books.find(item => item.bookID === Number(bookID));
        if (!b) {
            this.log('Book not found!', 'error');
            return { ok: false, message: 'Book not found!' };
        }
        if (!b.availability) {
            this.log('Book is already issued!', 'error');
            return { ok: false, message: 'Book is already issued!' };
        }
        b.availability = false;
        m.issueBook(b.bookID);
        const t = new Transaction(this.transactionCount++, b.bookID, m.MID);
        this.transactions.push(t);
        this.log('Book issued successfully!', 'success');
        this.emit({ type: 'ISSUE_BOOK', book: b, member: m, transaction: t });
        return { ok: true, message: `Issued "${b.name}" to ${m.Mname}`, book: b, member: m, transaction: t };
    }

    returnBook(memberID, bookID) {
        const m = this.searchMember(memberID);
        if (!m) {
            this.log('Member not found!', 'error');
            return { ok: false, message: 'Member not found!' };
        }
        const bid = Number(bookID);
        if (!m.returnBook(bid)) {
            this.log('This member has not borrowed this book!', 'error');
            return { ok: false, message: 'This member has not borrowed this book!' };
        }
        const b = this.books.find(item => item.bookID === bid);
        if (b) {
            b.availability = true;
        }
        const tx = this.transactions.find(t => t.bookID === bid && t.memberID === m.MID && !t.returned);
        if (tx) {
            tx.returned = true;
        }
        this.log('Book returned successfully!', 'success');
        this.emit({ type: 'RETURN_BOOK', book: b, member: m, transaction: tx });
        return { ok: true, message: `Returned "${b ? b.name : 'Book #' + bid}" from ${m.Mname}`, book: b, member: m };
    }

    displayTransactions() {
        if (this.transactions.length === 0) {
            this.log('No transactions available!', 'warn');
            return { ok: false, message: 'No transactions available!', transactions: [] };
        }
        this.transactions.forEach(t => t.displayTransactionLines().forEach(l => this.log(l, 'info')));
        return { ok: true, message: `Showing ${this.transactions.length} transactions.`, transactions: this.transactions };
    }

    loginLibrarian(uname, pass) {
        const match = this.librarians.find(l => l.login(uname, pass));
        if (match) {
            this.loggedInLibrarian = match;
            this.log('Login successful!', 'success');
            this.emit({ type: 'LIBRARIAN_LOGIN', ok: true, librarian: match });
            return { ok: true, message: 'Login successful!', librarian: match };
        }
        this.log('Login unsuccessful!', 'error');
        this.emit({ type: 'LIBRARIAN_LOGIN', ok: false });
        return { ok: false, message: 'Login unsuccessful!' };
    }

    logoutLibrarian() {
        this.loggedInLibrarian = null;
        this.log('Librarian session locked.', 'info');
        this.emit({ type: 'LIBRARIAN_LOGOUT' });
    }
}
