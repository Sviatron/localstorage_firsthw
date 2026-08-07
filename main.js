let linkList = JSON.parse(localStorage.getItem("links")) || [];

const bookMarkContainer = document.querySelector("#bookmarkApp");
const bookMarkInput = document.querySelector("#bookmarkInput");
const bookMarkAddBtn = document.querySelector("#addBookmarkBtn");
const bookMarkList = document.querySelector("#bookmarkList");
renderBookMarks();

function renderBookMarks() {
  bookMarkList.innerHTML = "";

  linkList.forEach((link, index) => {
    let li = document.createElement("li");
    li.innerHTML = `<a href="${link}" target="_blank">${link}</a>`;

    bookMarkList.append(li);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    li.append(deleteBtn);

    deleteBtn.addEventListener("click", () => {
      linkList.splice(index, 1);
      localStorage.setItem("links", JSON.stringify(linkList));
      renderBookMarks();
    });
  });
}

bookMarkAddBtn.addEventListener("click", (e) => {
  e.preventDefault();
  let link = bookMarkInput.value.trim();

  if (link === "") {
    alert("Ви ні чого не ввели!");
    return;
  }

  linkList.push(link);
  localStorage.setItem("links", JSON.stringify(linkList));

  bookMarkInput.value = "";

  renderBookMarks();
});

let loginList = JSON.parse(localStorage.getItem("logins")) || [];

const formApp = document.querySelector("#formApp");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const saveBtn = document.querySelector("#saveBtn");
const passwordList = document.querySelector("#passwordList");
renderLogins();

function renderLogins() {
  passwordList.innerHTML = "";

  if (loginList.length > 0) {
    (usernameInput.value = loginList[0].username),
      (passwordInput.value = loginList[0].password);

    loginList.forEach((user) => {
      let li = document.createElement("li");
      li.innerHTML = `<p>${user.username} , ${user.password}</p>`;
      passwordList.append(li);
    });
  }
}

saveBtn.addEventListener("click", (e) => {
  e.preventDefault();
  let us = usernameInput.value.trim();
  let ps = passwordInput.value.trim();

  const info = { username: us, password: ps };

  if (us === "" || ps === "") {
    alert("Ви не ввели логін або пароль!");
    return;
  }

  loginList.push(info);
  localStorage.setItem("logins", JSON.stringify(loginList));

  (usernameInput.value = ""), (passwordInput.value = "");

  renderLogins();
});
