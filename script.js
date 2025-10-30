const searchBtn = document.getElementById("searchBtn");
const usernameInput = document.getElementById("username");
const profileDiv = document.getElementById("profile");

searchBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  if (username === "") {
    profileDiv.innerHTML = "<p>Please enter a GitHub username.</p>";
    return;
  }

  fetch(`https://api.github.com/users/${username}`)
    .then((res) => {
      if (!res.ok) {
        throw new Error("User not found");
      }
      return res.json();
    })
    .then((user) => {
      displayProfile(user);
    })
    .catch((error) => {
      profileDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
    });
});

function displayProfile(user) {
  fetch(user.repos_url)
    .then((res) => res.json())
    .then((repos) => {
      const repoList = repos
        .slice(0, 5)
        .map(
          (repo) =>
            `<a href="${repo.html_url}" target="_blank">${repo.name}</a>`
        )
        .join("");

      profileDiv.innerHTML = `
        <img src="${user.avatar_url}" alt="Profile Picture" />
        <h2>${user.name || user.login}</h2>
        <p>${user.bio || "No bio available"}</p>
        <div class="stats">
          <span>Followers: ${user.followers}</span>
          <span>Following: ${user.following}</span>
          <span>Repos: ${user.public_repos}</span>
        </div>
        <div class="repos">
          <h3>Top Repositories:</h3>
          ${repoList}
        </div>
      `;
    });
}
