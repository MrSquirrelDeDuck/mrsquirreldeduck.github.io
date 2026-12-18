function getVotingString() {
    const songElements = document.getElementById("song-list");
    var result = "";
    
    for (var index = 0; index < songElements.children.length; index++) {
        var childElement = songElements.children[index];
        var points = 0;

        if (index < POINT_RANGE.length) {
            points = POINT_RANGE[index];
        }

        result += childElement.id + ":" + points + ",";
    }

    return result;
}

function addSong(data) {
    song_list = document.getElementById("song-list");
    
    const li = document.createElement("li");
    li.setAttribute("draggable", "true");
    li.classList.add("item");
    li.id = data.code;

    const div = document.createElement("div");
    div.classList.add("cont");
    
    // TODO: Implement country flags.
    // if (data.youtube != null) {
    //     const img = document.createElement("img");
    //     img.setAttribute("src", "https://img.youtube.com/vi/" + data.youtube + "/maxresdefault.jpg");
    //     img.classList.add("song-image")
    //     div.appendChild(img);
    // }
    
    const span = document.createElement("span");
    
    span.innerText = data.artist + " - " + data.name;

    // if (data.submitter != null) {
    //     const i = document.createElement("i");
    //     i.innerText = " (" + data.submitter + ")";
    //     span.appendChild(i);
    // }
    
    div.appendChild(span);
    li.appendChild(div);
    song_list.appendChild(li);
}

function addPointValue(amount) {
    div = document.getElementById("point-list");

    const p = document.createElement("p");
    p.innerText = amount;
    p.classList.add("cont")

    div.appendChild(p);
}

function checkSubmittable() {
    canSubmit = true;

    if (document.getElementById("country_selector").value == "none") {
        canSubmit = false;
    }

    if (document.getElementById("name").value == "") {
        canSubmit = false;
    }

    submitButton = document.getElementById("submit")
    submitButton.disabled = !canSubmit;

    return canSubmit;
}

checkSubmittable();

SONG_LIST.forEach(addSong);
POINT_RANGE.forEach(addPointValue);

const sortableList = document.querySelector(".sortable-list");
const items = sortableList.querySelectorAll(".item");
const emptyElement = document.getElementById('empty');

items.forEach(item => {
    // Add dragging class to item on dragstart event
    item.addEventListener("dragstart", (e) => {
        e.dataTransfer.setDragImage(emptyElement, 0, 0);
        setTimeout(() => {
            item.classList.add("dragging")
        }, 0);
    });

    // Remove dragging class from item on dragend event
    item.addEventListener("dragend", () => {
        item.classList.remove("dragging")
    });
});

const initSortableList = (e) => {
    e.preventDefault();
    const draggingItem = document.querySelector(".dragging");

    // Select all items except currently dragging and making an array of them
    let siblings = [...sortableList.querySelectorAll(".item:not(.dragging)")];

    // Find the sibling after which the dragging item would be placed
    let nextSibling = siblings.find(sibling => {
        return e.clientY <= sibling.offsetTop + sibling.offsetHeight / 2 - window.scrollY;
    });

    // Insert the dragging item before the found sibling
    sortableList.insertBefore(draggingItem, nextSibling);
}

// Attach event handlers to sortable list
sortableList.addEventListener("dragover", initSortableList);
sortableList.addEventListener("dragenter", e => e.preventDefault());