const result = document.getElementById("result");
const loading = document.getElementById("loading");
const battleResult = document.getElementById("battleResult");

function formatDate(dateString){
    const date = new Date(dateString);
    return date.toDateString();
}

// Search Single User
async function searchUser(){
    const username = document.getElementById("username").value.trim();

    if(username === "") return;

    loading.innerHTML = "Loading...";
    result.innerHTML = "";

    try{
        const response = await fetch(`https://api.github.com/users/${username}`);

        if(!response.ok){
            throw new Error("User Not Found");
        }

        const user = await response.json();

        const repoRes = await fetch(user.repos_url);
        const repos = await repoRes.json();

        loading.innerHTML = "";

        result.innerHTML = `
            <div class="card">
                <img src="${user.avatar_url}">
                <h2>${user.name || user.login}</h2>
                <p>${user.bio || "No bio available"}</p>
                <p>Joined: ${formatDate(user.created_at)}</p>
                <p><a href="${user.blog}" target="_blank">${user.blog || "No Website"}</a></p>

                <div class="repo-list">
                    <h3>Latest Repositories</h3>
                    <ul>
                        ${repos.slice(0,5).map(repo =>
                            `<li><a href="${repo.html_url}" target="_blank">${repo.name}</a></li>`
                        ).join("")}
                    </ul>
                </div>
            </div>
        `;

    }catch(error){
        loading.innerHTML = "";
        result.innerHTML = `<div class="card">❌ User Not Found</div>`;
    }
}


// Battle Mode
async function battleUsers(){

    const user1 = document.getElementById("user1").value.trim();
    const user2 = document.getElementById("user2").value.trim();

    if(user1 === "" || user2 === "") return;

    battleResult.innerHTML = "Loading Battle...";

    try{

        const [res1,res2] = await Promise.all([
            fetch(`https://api.github.com/users/${user1}`),
            fetch(`https://api.github.com/users/${user2}`)
        ]);

        const data1 = await res1.json();
        const data2 = await res2.json();

        let winner = data1.followers > data2.followers ? data1 : data2;
        let loser = data1.followers > data2.followers ? data2 : data1;

        battleResult.innerHTML = `
            <div class="card winner">
                <img src="${winner.avatar_url}">
                <h2>🏆 Winner: ${winner.login}</h2>
                <p>Followers: ${winner.followers}</p>
            </div>

            <div class="card loser">
                <img src="${loser.avatar_url}">
                <h2>❌ Loser: ${loser.login}</h2>
                <p>Followers: ${loser.followers}</p>
            </div>
        `;

    }catch(error){
        battleResult.innerHTML = `<div class="card">Something went wrong</div>`;
    }
}