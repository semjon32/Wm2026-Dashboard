const API_KEY = "6be038c7f6874f2984980eeb9093c1b4";

async function ladeWM() {
    const response = await fetch(
        "https://api.football-data.org/v4/competitions/WC/standings",
        {
            headers: {
                "X-Auth-Token": API_KEY
            }
        }
    );

    const data = await response.json();

    console.log(data);

    const table = document.getElementById("tabelle");

    data.standings.forEach(gruppe => {

        gruppe.table.forEach(team => {

            table.innerHTML += `
            <tr>
                <td>${team.position}</td>
                <td>${team.team.name}</td>
                <td>${team.points}</td>
            </tr>
            `;

        });

    });
}

ladeWM();