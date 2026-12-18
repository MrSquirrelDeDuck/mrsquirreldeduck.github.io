SONG_DROPDOWN = document.createElement("select")

SONG_LIST.forEach(element => {    
    child = document.createElement("option");
    child.setAttribute("value", element.code);
    child.innerText = element.artist + " - " + element.name // + (element.submitter != null ? " (" + element.submitter + ")" : "");
    child.classList.add("dropdown-style");
    SONG_DROPDOWN.appendChild(child);
});

function addPointValue(amount) {
    div = document.getElementById("point-list");
    song_list = document.getElementById("song-list");

    const p = document.createElement("p");
    p.innerText = amount;
    p.classList.add("cont")

    div.appendChild(p);
    
    const li = document.createElement("li");
    li.classList.add("item");
    const dropdown_div = document.createElement("div");
    dropdown_div.classList.add("cont");
    dropdown_div.classList.add("cont");

    new_dropdown = SONG_DROPDOWN.cloneNode(true);
    new_dropdown.classList.add(amount + "points");
    new_dropdown.classList.add("dropdown-style");
    new_dropdown.classList.add("song-dropdown");
    new_dropdown.value = "..."
    new_dropdown.onchange = checkSubmittable;

    dropdown_div.appendChild(new_dropdown);
    li.appendChild(dropdown_div);
    song_list.appendChild(li);
}

POINT_RANGE.forEach(addPointValue);

function checkSubmittable() {
    canSubmit = true;

    allDropdowns = Array.from(document.getElementsByClassName("song-dropdown"))
    
    for (const element of allDropdowns) {
        if (element.value == "" | element.value == "...") {
            canSubmit = false;
        }
    }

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

function getVotingString() {
    const songElements = document.getElementById("song-list");
    const status = document.getElementById("status");
    var data = {};
    
    for (const song of SONG_LIST) {
        data[song.code] = 0;
    }
    
    for (var index = 0; index < songElements.children.length; index++) {
        var element = songElements.children[index].children[0].children[0]
        var value = element.value;
        var points = POINT_RANGE[index];

        if (value == "") {
            console.log("Missing entry found!");
            return "";
        } else if (data[value] != 0) {
            console.log("Duplicate found! " + value);
            status.innerText = "A song is duplicated.";
            return "";
        } else {
            data[value] = points;
        }
    }
    
    var result = "";
    for (const [code, amount] of Object.entries(data)) {
        result += code + ":" + amount + ",";
    }

    status.innerText = "\u200b";
    return result;
}