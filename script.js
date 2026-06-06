const players = [
  { pos:'GK', name:'Mehedi Hasan Srabon', club:'Bashundhara Kings', caps:3, goals:0, age:20 },
  { pos:'GK', name:'Sujon Hossain', club:'Mohammedan SC', caps:1, goals:0, age:29 },
  { pos:'GK', name:'Mitul Marma', club:'Dhaka Abahani', caps:20, goals:0, age:22 },

  { pos:'DF', name:'Shakil Ahad Topu', club:'Mohammedan SC', caps:11, goals:0, age:20 },
  { pos:'DF', name:'Tariq Kazi', club:'Paro FC', caps:37, goals:2, age:25 },
  { pos:'DF', name:'Zayyan Ahmed', club:'Rimal Al-Sahra SC', caps:6, goals:0, age:22 },
  { pos:'DF', name:'Abdullah Omar Sajib', club:'Fortis FC', caps:0, goals:0, age:31 },
  { pos:'DF', name:'Md Saad Uddin', club:'Bashundhara Kings', caps:48, goals:2, age:27 },
  { pos:'DF', name:'Bishwanath Ghosh', club:'Bashundhara Kings', caps:45, goals:0, age:26 },
  { pos:'DF', name:'Rahmat Mia', club:'Mohammedan SC', caps:39, goals:0, age:26 },

  { pos:'MF', name:'Mohammad Ridoy', club:'Bashundhara Kings', caps:27, goals:0, age:24 },
  { pos:'MF', name:'Jamal Bhuyan', club:'Brothers Union', caps:93, goals:1, age:36, captain:true },
  { pos:'MF', name:'Shekh Morsalin', club:'Dhaka Abahani', caps:23, goals:7, age:21 },
  { pos:'MF', name:'Hamza Choudhury', club:'Leicester City', caps:9, goals:4, age:28 },
  { pos:'MF', name:'Sohel Rana', club:'Bashundhara Kings', caps:80, goals:1, age:31 },
  { pos:'MF', name:'Syed Quazem Shah', club:'Dhaka Abahani', caps:7, goals:0, age:27 },
  { pos:'MF', name:'Shamit Shome', club:'Free Agent', caps:7, goals:1, age:28 },

  { pos:'FW', name:'Shahriar Emon', club:'Bashundhara Kings', caps:12, goals:0, age:25 },
  { pos:'FW', name:'Foysal Ahmed Fahim', club:'Bashundhara Kings', caps:32, goals:1, age:24 },
  { pos:'FW', name:'Arman Foysal Akash', club:'PWD SC', caps:1, goals:0, age:22 },
  { pos:'FW', name:'Fahamedul Islam', club:'Olbia Calcio', caps:6, goals:0, age:19 },
  { pos:'FW', name:'Sumon Reza', club:'Mohammedan SC', caps:29, goals:1, age:30 },
  { pos:'FW', name:'Mirajul Islam', club:'Dhaka Abahani', caps:3, goals:0, age:19 }
];

let active = "ALL";

function render() {

  const grid = document.getElementById("grid");

  const filtered =
    active === "ALL"
      ? players
      : players.filter(player => player.pos === active);

  grid.innerHTML = filtered.map(player => `
    <div class="card">

      <span class="pos-badge pos-${player.pos}">
        ${player.pos}
      </span>

      <p class="player-name ${player.captain ? 'captain' : ''}">
        ${player.captain ? '© ' : ''}
        ${player.name}
      </p>

      <p class="player-club">${player.club}</p>

      <div class="player-meta">

        <div class="meta-item">
          <span class="meta-val">${player.caps}</span>
          <span class="meta-key">Caps</span>
        </div>

        <div class="meta-item">
          <span class="meta-val">${player.goals}</span>
          <span class="meta-key">Goals</span>
        </div>

        <div class="meta-item">
          <span class="meta-val">${player.age}</span>
          <span class="meta-key">Age</span>
        </div>

      </div>

    </div>
  `).join("");
}

document.querySelectorAll(".tab").forEach(btn => {

  btn.addEventListener("click", () => {

    document.querySelectorAll(".tab")
      .forEach(tab => tab.classList.remove("active"));

    btn.classList.add("active");

    active = btn.dataset.pos;

    render();
  });

});

render();