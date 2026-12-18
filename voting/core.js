function insert_edition(element) {
    innerText = element.innerText;
    innerText = innerText.replaceAll("$(edition)", EDITION_NUMBER);
    element.innerText = innerText
}

Array.from(document.getElementsByClassName("add-edition")).forEach(insert_edition)

function escapeHtml(input) {
    return input
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;")
        .replaceAll(" ", "+");
}

async function sendVote() {
    document.getElementById("submit").disabled = true;
    
    voteName = escapeHtml(document.getElementById("name").value);
    country = escapeHtml(document.getElementById("country_selector").value);
    evlID = escapeHtml(document.getElementById("evl_id").value);

    if (evlID == "") {
        evlID = "N/A";
    }

    vote = escapeHtml(getVotingString());

    if (vote == "") {
        document.getElementById("submit").disabled = false;
        return;
    }

    await fetch("https://docs.google.com/forms/d/e/1FAIpQLSeMhA56LLaj9y5XVF1tyD5yESR6A6Wki-sfF8Uhil_HwGUpGA/formResponse", {
        "headers": {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        "referrer": "https://docs.google.com/forms/d/e/1FAIpQLSeMhA56LLaj9y5XVF1tyD5yESR6A6Wki-sfF8Uhil_HwGUpGA/viewform",
        "body": "entry.1143445106=" + voteName + "&entry.941551294=" + country + "&entry.1730771277=" + vote + "&entry.1893829710=" + evlID,
        "method": "POST",
        "mode": "no-cors"
    }).then((response) => {
        document.location.href = "./result.html";
    });
}

function make_country_dropdown() {
    COUNTRY_DROPDOWN = document.getElementById("country_selector");

    for (const [code, name] of Object.entries(DROPDOWN_MAIN)) {
        newElement = document.createElement("option");
        newElement.setAttribute("value", code);
        newElement.innerText = name;
        COUNTRY_DROPDOWN.appendChild(newElement);
    }
}

if (document.getElementById("country_selector") != null) {
    make_country_dropdown();
}