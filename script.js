const myLibrary = [];

function Book(title, author, pages, read) {
  this.id = self.crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = true;
}

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  return myLibrary.push(newBook);
}

function displayLibrary() {
  return myLibrary.forEach((book) => {
    const card = document.createElement("div");
    card.textContent = book.title;
    card.dataset.id = book.id;
    document.body.appendChild(card);

    const readStatus = document.createElement("button");
    readStatus.textContent = "read?";
    document.body.appendChild(readStatus);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Borrar";
    document.body.appendChild(deleteBtn);

    deleteBtn.addEventListener("click", () => {
      deleteBookById(card);
      readStatus.remove();
      deleteBtn.remove();
    });
  });
}

function deleteBookById(book) {
  return book.remove();
}

const $btnNewBook = document.querySelector("#btn-new-book");
const $dialogElem = document.querySelector("#dialog");
const $btnEnter = document.querySelector("#btn-enter");
const $btnCancel = document.querySelector("#btn-cancel");
const $titleInput = document.querySelector("#title");
const $authorInput = document.querySelector("#author");
const $pagesInput = document.querySelector("#pages");
const $readInput = document.querySelector("#read");

$btnNewBook.addEventListener("click", () => {
  $dialogElem.showModal();
});

$btnEnter.addEventListener("click", (e) => {
  e.preventDefault();

  const title = $titleInput.value;
  const author = $authorInput.value;
  const pages = $pagesInput.value;
  const read = $readInput.value;

  addBookToLibrary(title, author, pages, read);
  $dialogElem.close();
  displayLibrary();
});

$btnCancel.addEventListener("click", (e) => {
  e.preventDefault();
  $dialogElem.close();
});

displayLibrary();
