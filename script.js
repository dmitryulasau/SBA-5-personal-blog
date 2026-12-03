// POSTS ARRAY
let posts = [];
console.log(posts);

const postForm = document.getElementById("post-form");
const titleInput = document.getElementById("post-title");
const errorTitle = document.getElementById("title-error");
const textInput = document.getElementById("post-text");
const errorText = document.getElementById("text-error");
const createPostButton = document.getElementById("btn-submit");
const postsContainer = document.querySelector(".posts-container");
const postsPlaceholder = document.querySelector(".posts-placeholder");

// LOCAL STORAGE
const storageKey = "blogPosts";

function savePosts() {
  localStorage.setItem(storageKey, JSON.stringify(posts));
}

function getPosts() {
  const storedPosts = localStorage.getItem(storageKey);

  if (storedPosts === null) {
    return [];
  }

  try {
    return JSON.parse(storedPosts);
  } catch {
    return [];
  }
}

// FORM SUBMIT
postForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = Date.now();
  const title = titleInput.value.trim();
  const text = textInput.value.trim();
  const date = new Date(id);

  if (!formValidation(title, text)) {
    return;
  }

  if (editingId !== null) {
    const postToEdit = posts.find((post) => post.id === editingId);

    postToEdit.title = title[0].toUpperCase() + title.slice(1);
    postToEdit.text = text[0].toUpperCase() + text.slice(1);

    resetForm();
  } else {
    posts.unshift({
      id: id,
      title: title[0].toUpperCase() + title.slice(1),
      text: text[0].toUpperCase() + text.slice(1),
      date: date.toLocaleString(),
    });
  }

  // TO LOCAL STORAGE
  savePosts();

  console.log(posts);
  postForm.reset();
  titleInput.focus();

  renderPosts();
});

// CREATE A POST
function createPost(post) {
  const postsContainer = document.querySelector(".posts-container");
  const card = document.createElement("div");
  card.classList.add("post", "card");
  card.dataset.id = post.id;
  const cardHeader = document.createElement("div");
  cardHeader.classList.add("card-header", "post__header", "border-0");
  const cardBody = document.createElement("div");
  cardBody.classList.add("card-body");
  // POST TITLE
  const h3 = document.createElement("h3");
  h3.classList.add("post__title", "fw-bold");
  h3.textContent = post.title;
  // POST TEXT
  const p = document.createElement("p");
  p.classList.add("mb-1");
  p.textContent = post.text;
  // POST DATE
  const span = document.createElement("span");
  span.classList.add("post__date", "bs-tertiary-color", "d-block", "mb-2");
  span.textContent = post.date;
  // ACTION BUTTONS
  const actionButtonsContainer = document.createElement("div");
  actionButtonsContainer.classList.add("d-flex", "justify-content-between");
  const editButton = document.createElement("button");
  editButton.classList.add("btn", "btn-primary", "btn-edit");
  editButton.textContent = "Edit";
  editButton.type = "button";
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("btn", "btn-danger", "btn-delete");
  deleteButton.type = "button";

  // DOM POST
  postsContainer.append(card);
  card.append(cardHeader);
  card.append(cardBody);
  cardBody.append(h3);
  cardBody.append(p);
  cardBody.append(span);
  cardBody.append(actionButtonsContainer);
  actionButtonsContainer.append(editButton);
  actionButtonsContainer.append(deleteButton);
}

// RENDER ALL POSTS
function renderPosts() {
  postsContainer.innerHTML = "";

  posts.forEach((post) => createPost(post));

  postsPlaceholder.classList.toggle("d-none", posts.length > 0);
}

// ERRORS VALIDATION
function formValidation(title, text) {
  let isFormValid = true;

  errorTitle.textContent = "";
  errorText.textContent = "";

  if (title === "") {
    errorTitle.textContent = "Please enter a Post Title.";
    isFormValid = false;
  }

  if (text === "") {
    errorText.textContent = "Please enter some text for your Post.";
    isFormValid = false;
  }

  return isFormValid;
}

// DELETE POST
console.log(postsContainer);
postsContainer.addEventListener("click", (e) => {
  if (!e.target.classList.contains("btn-delete")) {
    return;
  }

  const postCard = e.target.closest(".post");
  console.log(postCard);

  const id = Number(postCard.dataset.id);

  posts = posts.filter((post) => post.id !== id);

  savePosts();
  renderPosts();
});

// EDIT POST
let editingId = null;

postsContainer.addEventListener("click", (e) => {
  if (!e.target.classList.contains("btn-edit")) {
    return;
  }

  const postCard = e.target.closest(".post");
  const id = Number(postCard.dataset.id);
  const post = posts.find((post) => post.id === id);

  titleInput.value = post.title;
  textInput.value = post.text;
  createPostButton.textContent = "Update Post";
  createPostButton.classList.toggle("btn-success");
  errorTitle.textContent = "";
  errorText.textContent = "";
  editingId = id;
  e.target.classList.toggle("btn-success");
  titleInput.focus();
});

// RESET FORM AFTER POST UPDATE
function resetForm() {
  editingId = null;
  createPostButton.textContent = "Create a Post";
  createPostButton.classList.remove("btn-success");
  createPostButton.classList.add("btn-primary");
}

posts = getPosts();
renderPosts();
