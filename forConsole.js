/* DOM Manipulation Practice */

// 1. Create a new element and add it to the DOM
const newDiv = document.createElement("div");
newDiv.textContent = "Hello, I am a new div!";
document.body.appendChild(newDiv);

// 2. Change the text of an existing element
const heading = document.createElement("h1");
heading.textContent = "Original Heading";
document.body.appendChild(heading);
heading.textContent = "Updated Heading";

// 3. Set styles on an element
newDiv.style.backgroundColor = "lightblue";
newDiv.style.padding = "10px";

// 4. Add a class to an element
newDiv.classList.add("highlight");

// 5. Remove an element from the DOM
const removeBtn = document.createElement("button");
removeBtn.textContent = "Remove Div";
document.body.appendChild(removeBtn);
removeBtn.onclick = () => {
  newDiv.remove();
};

// 6. Toggle visibility
const toggleBtn = document.createElement("button");
toggleBtn.textContent = "Toggle Heading";
document.body.appendChild(toggleBtn);
toggleBtn.onclick = () => {
  heading.style.display = heading.style.display === "none" ? "block" : "none";
};

// 7. Create a list and add items dynamically
const ul = document.createElement("ul");
document.body.appendChild(ul);
for (let i = 1; i <= 3; i++) {
  const li = document.createElement("li");
  li.textContent = `Item ${i}`;
  ul.appendChild(li);
}

// 8. Change an attribute
const img = document.createElement("img");
img.src = "https://via.placeholder.com/100";
img.alt = "Placeholder Image";
document.body.appendChild(img);
img.setAttribute("width", "150");

// 9. Query and log elements
console.log(document.querySelectorAll("div, h1, ul, img, button"));

// Real-time form example: Create a form, add inputs, and handle submit

const form = document.createElement("form");
form.style.margin = "20px";
form.innerHTML = `
  <label>
    Name:
    <input type="text" name="name" required>
  </label>
  <br>
  <label>
    Email:
    <input type="email" name="email" required>
  </label>
  <br>
  <button type="submit">Submit</button>
`;

document.body.appendChild(form);

form.onsubmit = function (event) {
  event.preventDefault(); // Prevent page reload
  const name = form.elements.name.value;
  const email = form.elements.email.value;
  alert(`Submitted!\nName: ${name}\nEmail: ${email}`);
};

window.onload = () => {
  const heading = document.createElement("h2");
  const date = document.createTextNode(new Date().toLocaleString());
  heading.appendChild(date);
  document.body.appendChild(heading);
};

// Real-time example of classList

const box = document.createElement("div");
box.textContent = "Click to highlight me!";
box.style.padding = "15px";
box.style.margin = "10px";
box.style.border = "1px solid #333";
document.body.appendChild(box);

// Toggle 'active' class on click
box.onclick = () => {
  box.classList.toggle("active");
};

// Add some CSS for the 'active' class
const style = document.createElement("style");
style.textContent = `
  .active {
    background-color: yellow;
    color: red;
    font-weight: bold;
    border: 2px solid orange;
  }
`;
document.head.appendChild(style);

// Modal example
const openModalBtn = document.createElement("button");
openModalBtn.textContent = "Open Modal";
document.body.appendChild(openModalBtn);

openModalBtn.addEventListener("click", () => {
  const modal = document.createElement("div");
  modal.textContent = "This is a modal!";
  modal.style.background = "#fff";
  modal.style.border = "1px solid #333";
  modal.style.padding = "20px";
  modal.style.position = "fixed";
  modal.style.top = "50%";
  modal.style.left = "50%";
  modal.style.transform = "translate(-50%, -50%)";
  document.body.appendChild(modal);
});

// Real-life examples of dblclick event

// 1. Edit text on double click
const editableDiv = document.createElement("div");
editableDiv.textContent = "Double-click to edit me!";
editableDiv.style.padding = "10px";
editableDiv.style.border = "1px solid #888";
editableDiv.style.margin = "10px";
document.body.appendChild(editableDiv);

editableDiv.addEventListener("dblclick", () => {
  const input = document.createElement("input");
  input.value = editableDiv.textContent;
  editableDiv.replaceWith(input);
  input.focus();
  input.addEventListener("blur", () => {
    editableDiv.textContent = input.value;
    input.replaceWith(editableDiv);
  });
});

// 2. Zoom image on double click
const zoomImg = document.createElement("img");
zoomImg.src = "/project images/bird.jpg";
zoomImg.alt = "Double-click to zoom";
zoomImg.style.cursor = "pointer";
zoomImg.style.margin = "10px";
document.body.appendChild(zoomImg);

zoomImg.addEventListener("dblclick", () => {
  zoomImg.style.width = zoomImg.style.width === "300px" ? "100px" : "300px";
});

// 3. Toggle background color on double click
const colorBox = document.createElement("div");
colorBox.textContent = "Double-click to change color!";
colorBox.style.width = "200px";
colorBox.style.height = "50px";
colorBox.style.background = "#eee";
colorBox.style.textAlign = "center";
colorBox.style.lineHeight = "50px";
colorBox.style.margin = "10px";
document.body.appendChild(colorBox);

colorBox.addEventListener("dblclick", () => {
  colorBox.style.background =
    colorBox.style.background === "yellow" ? "#eee" : "yellow";
});

const canvas = document.createElement("canvas");
canvas.width = 200;
canvas.height = 100;
canvas.style.border = "1px solid #333";
canvas.style.margin = "10px";
document.body.appendChild(canvas);

let isDrawing = false;
canvas.addEventListener("mousedown", () => {
  isDrawing = true;
});
canvas.addEventListener("mouseup", () => {
  isDrawing = false;
});
canvas.addEventListener("mousemove", (e) => {
  if (isDrawing) {
    const ctx = canvas.getContext("2d");
    ctx.fillRect(e.offsetX, e.offsetY, 2, 2);
  }
});

const dropdown = document.querySelector(".dropdown");
const dropdownMenu = dropdown.querySelector(".dropdown-menu");

dropdown.addEventListener("mouseenter", () => {
  dropdownMenu.style.display = "block";
});

dropdown.addEventListener("mouseleave", () => {
  dropdownMenu.style.display = "none";
});

const followerDot = document.getElementById("follower-dot");

document.addEventListener("mousemove", (e) => {
  // Update the position of the dot to follow the mouse cursor
  followerDot.style.left = e.clientX + "px";
  followerDot.style.top = e.clientY + "px";
});

const cards = document.querySelectorAll(".card");

for (const card of cards) {
  card.addEventListener("mouseover", () => {
    card.classList.add("highlight");
  });

  card.addEventListener("mouseout", () => {
    card.classList.remove("highlight");
  });
}

const targetBox = document.getElementById("target-box");
const customMenu = document.getElementById("custom-menu");

targetBox.addEventListener("contextmenu", (event) => {
  // Prevent the default browser context menu from appearing
  event.preventDefault();
  // Show the custom menu at the mouse position
  customMenu.style.display = "block";
  customMenu.style.left = event.clientX + "px";
  customMenu.style.top = event.clientY + "px";
});

document.addEventListener("click", (event) => {
  // Hide the custom menu if the click is outside the menu
  if (!customMenu.contains(event.target)) {
    customMenu.style.display = "none";
  }
});

const input = document.getElementById("search");
const result = document.getElementById("result");

input.addEventListener("keyup", function (event) {
  result.textContent = "You typed: " + event.target.value;
});
const userName = document.getElementById("username");

userName.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    alert("Form submitted with username: " + input.value);
  }
});

document.addEventListener("keydown", function (event) {
  document.getElementById("output").textContent =
    "Key pressed: " + event.key + " | Code: " + event.code;
});

const inputN = document.getElementById("onlyNumbers");

inputN.addEventListener("keydown", function (event) {
  // Allow only digits, Backspace, Delete, Arrow keys
  if (
    !/[0-9]/.test(event.key) &&
    event.key !== "Backspace" &&
    event.key !== "Delete" &&
    !event.key.startsWith("Arrow")
  ) {
    event.preventDefault();
    // Block the key
  }
});

const inputTyp = document.getElementById("username");
const liveTyp = document.getElementById("live");

// Fires on every keystroke
inputTyp.addEventListener("input", () => {
  liveTyp.textContent = "Typing: " + input.value;
});

// Fires only when leaving the field
inputTyp.addEventListener("change", () => {
  alert("Final value: " + input.value);
});

const emailF = document.getElementById("email");
emailF.addEventListener("focus", () => {
  emailF.style.border = "2px solid red";
});

emailF.addEventListener("blur", () => {
  emailF.style.border = "2px solid green";
});

const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");

// Helper: Show file names
function displayFiles(files) {
  fileList.innerHTML = "";
  for (const file of files) {
    const li = document.createElement("div");
    li.textContent = `📄 ${file.name} (${Math.round(file.size / 1024)} KB)`;
    fileList.appendChild(li);
  }
}

// Click on drop zone opens file dialog
dropZone.addEventListener("click", () => fileInput.click());

// Handle normal file input selection
fileInput.addEventListener("change", () => {
  displayFiles(fileInput.files);
});

// Drag Events
dropZone.addEventListener("dragenter", (e) => {
  e.preventDefault();
  dropZone.classList.add("dragover");
});

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("dragover");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("dragover");
});

// Drop Event
dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("dragover");

  const files = e.dataTransfer.files;
  displayFiles(files);

  // Example: send to server (commented for demo)
  // const formData = new FormData();
  // for (const file of files) {
  //   formData.append("files[]", file);
  // }
  // fetch("/upload", { method: "POST", body: formData });
});
const url = "https://randomfox.ca/floof/";
    const container = document.getElementById("container1");

    async function loadImages(numImages = 6) {
      for (let i = 0; i < numImages; i++) {
        const res = await fetch(url);
        const data = await res.json();
        const img = document.createElement("img");
        img.src = data.image; // ✅ correct way
        container.appendChild(img);
      }
    }

    // Load initial images
    loadImages();

    // Infinite scroll
    window.addEventListener("scroll", () => {
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 50) {
        loadImages();
      }
    });