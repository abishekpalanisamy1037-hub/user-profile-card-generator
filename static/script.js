
const form = document.getElementById("profileForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const profileData = {
        name: document.getElementById("name").value,
        bio: document.getElementById("bio").value,
        image: document.getElementById("image").value
    };

    try {
        const response = await fetch("/generate-profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(profileData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        const profile = data.profile || data;

        document.getElementById("profileResult").innerHTML = `
            <div class="profile-card">
                <img src="${profile.image}" alt="Profile picture">
                <h2>${escapeHTML(profile.name)}</h2>
                <p>${escapeHTML(profile.bio)}</p>
            </div>
        `;

    } catch (error) {
        alert(error.message);
    }

});

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}
