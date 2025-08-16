const APIURL = "https://api.github.com/users/";
const main = document.getElementById("main");
const searchBox = document.querySelector("#search")
const getUser = async (username) => {
  const response = await fetch(APIURL + username);
  const data = await response.json();
  console.log(data);
  const card = `
        <div class="card">
            <div class="profile-background">
             <img
                 src="${data.avatar_url}"
                 alt="User Avatar"
                 class="avatar"
                 id="avatar"
                />
            </div>
            <div class="user-info">
                <h2 id="name">${data.name}</h2> 
                <p class="about" id="about">${data.bio}</p>
                <div class="stats">
                <div class="stat">
                <span id="repos">${data.public_repos}</span>
                <p>Repositories</p>
                </div>
                <div class="stat">
                <span id="followers">${data.followers}</span>
                <p>Followers</p>
                </div>
                </div>
                <a
                href="${data.html_url}"
                id="profile-link"
                target="_blank"
                class="github-btn"
                >View GitHub</a>
            </div>
        </div>
    `
    main.innerHTML = card;
};
// init call
getUser("octocat");


const formSubmit = () => {
    if(searchBox.value != "") {
        getUser(searchBox.value);
        searchBox.value = "";
        
    }
    return false;
}
searchBox.addEventListener(
    "focusout",
    function() {
        formSubmit();
    }
)