const churchData = {
    immaculate: {
        name: "Immaculate Conception Parish Church",
        location: "Poblacion, Los Baños, Laguna",
        history: "Founded in 1613, the Immaculate Conception Parish Church is one of the oldest churches in Laguna. It is known for its devotion to Nuestra Señora de Aguas Santas and its important role in the religious history of Los Baños.",
        image: "images/immaculate.jpg"
    },

    therese: {
        name: "Diocesan Shrine of St. Therese of the Child Jesus",
        location: "Batong Malake, Los Baños, Laguna",
        history: "The shrine serves as a center of devotion to St. Therese of the Child Jesus. It welcomes pilgrims, students, and residents seeking spiritual guidance and reflection.",
        image: "images/therese.jpg"
    },

    antonio: {
        name: "San Antonio de Padua Parish Church",
        location: "Batong Malake, Los Baños, Laguna",
        history: "The parish is dedicated to St. Anthony of Padua and actively serves the growing Catholic community of Los Baños through worship, outreach programs, and community activities.",
        image: "images/antonio.jpg"
    }
};

function showChurch(churchKey) {
    const church = churchData[churchKey];

    document.getElementById("modalTitle").textContent = church.name;
    document.getElementById("modalLocation").textContent = church.location;
    document.getElementById("modalHistory").textContent = church.history;
    document.getElementById("modalImage").src = church.image;

    document.getElementById("churchModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("churchModal").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("churchModal");

    if (event.target === modal) {
        closeModal();
    }
};