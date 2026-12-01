// POSTS ARRAY
const posts = [];

const titleInput = document.getElementById("post-title");
const textInput = document.getElementById("post-text");
const createPostButton = document.getElementById("btn-submit");

// CREATE A POST BUTTON EVENT
createPostButton.addEventListener("click", (e) => {
  e.preventDefault();
  const id = Date.now();
  const title = titleInput.value.trim()[0].toUpperCase() + titleInput.value.trim().slice(1);
  const text = textInput.value.trim()[0].toUpperCase() + textInput.value.trim().slice(1);
  const date = new Date(id);
  if (!title || !text) {
    return;
  }

  posts.push({ id: id, title: title, text: text, date: date.toLocaleString() });

  console.log(posts);
  titleInput.value = "";
  textInput.value = "";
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
  cardHeader.classList.add("card-header", "post__header");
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
  const deleteButton = document.createElement("button");
  editButton.classList.add("btn", "btn-primary", "btn-edit");
  editButton.textContent = "Edit";
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("btn", "btn-danger", "btn-delete");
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
  const postsContainer = document.querySelector(".posts-container");
  postsContainer.innerHTML = "";

  posts.forEach((post) => createPost(post));
}
