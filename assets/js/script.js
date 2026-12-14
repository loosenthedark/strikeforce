import { renderSpinner } from "./spinner.js";

const logoContainer = document.querySelector(".container-logo");
const mainContent = document.getElementById("content-main");
const playerSearch = document.getElementById("player-search");
const playerMatchList = document.getElementById("player-match-list");
const clubSearch = document.getElementById("club-search");
const clubMatchList = document.getElementById("club-match-list");
const pillsPlayersTab = document.getElementById("pills-players-tab");
const pillsClubsTab = document.getElementById("pills-clubs-tab");
const animateNavToggler = document.getElementById("nav-toggler");
const navTogglerIcons = document.querySelectorAll(".nav-toggler-icon");

let scorers, clubID;

// Search local .json files and filter data

const searchScorers = async (playerSearchText) => {
  // Get matches to current text input
  let matches = scorers.players.filter((scorer) => {
    const regex = new RegExp(`^${playerSearchText}`, "gi");

    const scorerFirstAndLastNames = scorer.player.name.split(" ");

    // code block adapted from https://stackoverflow.com/questions/990904/remove-accents-diacritics-in-a-string-in-javascript
    return (
      scorerFirstAndLastNames.find((scorerName) =>
        scorerName
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[\u00d8]/g, "O")
          .replace(/[\u00f8]/g, "o")
          .match(regex),
      ) || scorer.player.club.name.replace(/^(AFC )/, "").match(regex)
    );
    // scorer.clubAcronym.match(regex)
  });

  if (matches.length === 0) {
    playerMatchList.innerHTML = "";
  }

  // Render alert message if user enters invalid scorer search string
  if (playerSearchText.length > 2 && matches.length === 0) {
    playerMatchList.innerHTML =
      "<div class='alert alert-warning text-center' role='alert'><span class='icon icon-warning'></span><br><p>Sorry, no scorers found.</p><p>Please try searching for someone else!</p></div>";
  } else if (playerSearchText.length > 2) {
    showScorers(matches);
  } else if (playerSearchText.length === 0) {
    matches = [];
    playerMatchList.innerHTML = "";
    logoContainer.classList.remove("no-top-margin");
    logoContainer.classList.add("mt-5");
    mainContent.classList.add("mt-4");
  }

  pillsClubsTab.addEventListener("click", () => {
    matches = [];
    playerMatchList.innerHTML = "";
    playerSearch.value = "";
  });
};

const searchClubs = async (clubSearchText) => {
  const clubRes = await fetch("assets/data/clubdata.json");
  const clubs = await clubRes.json();

  // Get matches to current text input
  let matches = clubs.filter((club) => {
    const regex_ = new RegExp(`^${clubSearchText}`, "gi");
    return club.clubname.match(regex_) || club.acronym.match(regex_);
  });

  if (matches.length === 0) {
    clubMatchList.innerHTML = "";
  }

  if (clubSearchText.length > 0 && matches.length === 0) {
    clubMatchList.innerHTML =
      "<div class='alert alert-warning text-center' role='alert'><span class='icon icon-warning'></span><br><p>Sorry, no clubs found.</p><p>Please try searching for another one!</p></div>";
  } else if (clubSearchText.length > 0) {
    showClubs(matches);
  } else if (clubSearchText.length === 0) {
    matches = [];
    clubMatchList.innerHTML = "";
    logoContainer.classList.remove("no-top-margin");
    logoContainer.classList.add("mt-5");
    mainContent.classList.add("mt-4");
  }
  pillsPlayersTab.addEventListener("click", () => {
    matches = [];
    clubMatchList.innerHTML = "";
    clubSearch.value = "";
  });
};

// Display list of scorers in HTML

const showScorers = (matches) => {
  if (matches.length > 0) {
    const scorerList = matches
      .map(
        (match) => `<div class="col-12 px-0"><div class="row px-3">
      <div class="statcard col-9 statcard-primary statcard-${match.player.club.name
        .replace(/\s/g, "")
        .replace("&", "and")
        .toLowerCase()} pl-2 py-2 pr-2 p-lg-3 mb-1">
        <h2 class="statcard-number">
          ${match.player.name}
        </h2>
        <span class="statcard-desc pt-1 statcard-desc-${match.player.club.name
          .replace(/\s/g, "")
          .replace("&", "and")
          .toLowerCase()}">${match.player.club.name}</span></div>
        <div class="statcard col-3 d-flex statcard-primary statcard-secondary-${match.player.club.name
          .replace(/\s/g, "")
          .replace("&", "and")
          .toLowerCase()} pr-2 py-2 mb-1">
        <a href="#" class="btn-strike-rate btn-strike-rate-${match.player.club.name
          .replace(/\s/g, "")
          .replace("&", "and")
          .toLowerCase()} mb-1 btn btn-outline-primary px-1" title="Load scorer dashboards"><span class="icon icon-bar-graph"></span></a>
      </div>
      </div>
    </div>`,
      )
      .join("");
    logoContainer.classList.add("no-top-margin");
    logoContainer.classList.remove("mt-5");
    mainContent.classList.remove("mt-4");
    playerMatchList.innerHTML = scorerList;
  }
};

// Display list of clubs in HTML

const showClubs = (matches) => {
  if (matches.length > 0) {
    const clubList = matches
      .map(
        (match) => `<div class="col-12 px-0"><div class="row px-3">
        <div class="statcard col-8 statcard-primary statcard-${match.clubname
          .replace(/\s/g, "")
          .replace("&", "and")
          .toLowerCase()} pl-2 py-2 pr-2 p-lg-3 mb-1">
          <h2 class="statcard-number statcard-number-clubs">
            ${match.clubname}
          </h2>
          <span class="statcard-desc pt-1 statcard-desc-${match.clubname
            .replace(/\s/g, "")
            .replace("&", "and")
            .toLowerCase()}">#${match.acronym}</span></div>
          <div class="statcard col-2 d-flex statcard-crest statcard-crest-${match.clubname
            .replace(/\s/g, "")
            .replace("&", "and")
            .toLowerCase()} pl-1 pr-2 py-2 mb-1">
          <img class="club-crest" src="${
            match.crestURL
          }" height="48px" width="auto">
        </div><div class="statcard col-2 d-flex px-0 mb-1 statcard-line-chart statcard-line-chart-${match.clubname
          .replace(/\s/g, "")
          .replace("&", "and")
          .toLowerCase()}">
        <a href="#" class="d-flex btn-strike-rate-club btn-strike-rate-club-${match.clubname
          .replace(/\s/g, "")
          .replace("&", "and")
          .toLowerCase()}" title="Load club dashboards"><i class="d-flex fas fa-chart-line"></i></a>
      </div></div>
      </div>`,
      )
      .join("");
    logoContainer.classList.add("no-top-margin");
    logoContainer.classList.remove("mt-5");
    mainContent.classList.remove("mt-4");
    clubMatchList.innerHTML = clubList;
  }
};

// Listen for Mason Mount (Easter egg) search input

playerSearch.addEventListener("input", () => {
  if (playerSearch.value.toLowerCase() === "mount") {
    $(playerMatchList).html(
      `<div class="col-12 statcard-img border-bottom-0 px-0"><img class="d-block mx-auto mt-4 mb-3" src="assets/images/mount.jpeg" alt="Mason Mount at Manchester United stats" height="auto" width="260"><div class="col-12 mb-4 px-0 border-top-0 statcard-img-name text-center"><h3>Mason Mount</h3></div></div><nav class="iconav mt-0 px-0 mb-0 col-12"><div class="iconav-slider row"><div class="col-12"><ul class="row nav nav-pills iconav-nav mx-0"><li class="nav-item px-0 col-4"><a class="nav-link active" href="#" title="Load summary dashboard" data-toggle="tooltip" data-placement="right" data-container="body"><span class="icon iconav-icon icon-list"></span><small class="iconav-nav-label">Summary</small></a></li><li class="nav-item px-0 col-4 ml-0"><a class="nav-link" href="#" title="Load StrikeRate dashboard" data-toggle="tooltip" data-placement="right" data-container="body"><span class="icon iconav-icon icon-circular-graph"></span><small class="iconav-nav-label">StrikeRate</small></a></li><li class="nav-item px-0 col-4 ml-0"><a class="nav-link" href="#" title="Load StrikeValue dashboard" data-toggle="tooltip" data-placement="right" data-container="body"><span class="icon iconav-icon icon-line-graph"></span><small class="iconav-nav-label">StrikeValue</small></a></li></ul></div></div></nav><div class="col-12 px-0 statcard-body-wrapper"><div class="row statcard-body-row mx-0"><div class="col-12 border-top-0 py-lg-2 statcard-body"><div class="row statcard-row statcard p-3 py-md-4 px-lg-4 px-xl-5"><div class="col-5 col-md-4 px-0 statcard-col text-center"><h4 class="statcard-stat statcard-number">27</h4><span class="statcard-desc">Age</span></div><div class="col-2 col-md-4 statcard-col"></div><div class="col-5 col-md-4 px-0 statcard-col text-center"><h4 class="statcard-stat statcard-number">0</h4><span class="statcard-desc">Premier League goals</span></div></div><div class="row statcard-row statcard px-3 py-md-2 py-lg-3"><div class="crest-box col-4 px-0 pl-lg-3 pl-xl-4 statcard-col d-flex"><i class="fa-solid fa-face-grin-squint-tears"></i></div><div class="user-box col-4 py-3 py-md-2 px-0 statcard-col d-flex"><span class="icon icon-user d-flex"></span></div><div style="transform: rotateX(180deg)" class="crest-box col-4 px-0 pr-lg-3 pr-xl-4 statcard-col d-flex"><i class="fa-solid fa-face-grin-squint-tears rotate"></i></div></div><div class="row statcard-row statcard p-3 py-md-4 px-lg-4 px-xl-5"><div class="col-5 col-md-4 px-0 statcard-col text-center"><h4 class="statcard-stat statcard-number">€25m</h4><span class="statcard-desc">Market Value</span></div><div class="col-2 col-md-4 statcard-col"></div><div class="col-5 col-md-4 px-0 statcard-col text-center"><h4 id="statcard-player-value-stat" class="statcard-stat statcard-number">03/06/26</h4><span class="statcard-desc">Value last updated</span></div></div></div></div></div>`,
    );
  }
  // search for scorers from user search input
  else {
    searchScorers(playerSearch.value);
  }
});

// Listen for club search input and search for clubs from user search input

clubSearch.addEventListener("input", () => searchClubs(clubSearch.value));

$(document).ready(function () {
  // Custom nav toggler icon animation on click - code block adapted from https://www.youtube.com/watch?v=g7v4BB9IMRw
  $(animateNavToggler).click(function () {
    $(navTogglerIcons).toggleClass("active");
    $(animateNavToggler).toggleClass("no-border");
  });
  // Ensure scorer search input field gets focus on page load (after timeout) by default

  fetch(
    "https://transfermarkt9.p.rapidapi.com/api/transfermarkt/v1/competition/top-scorers?competition_id=GB1&season=2026",
    {
      headers: {
        "x-rapidapi-host": "transfermarkt9.p.rapidapi.com",
        "x-rapidapi-key": "750dd332b2msh2ea2cd6530f8ce8p182023jsn0aa726d7814f",
      },
    },
  )
    .then((topScorersData) => topScorersData.json())
    .then((scorersData) => (scorers = scorersData));

  setTimeout(function () {
    playerSearch.focus();
  }, 1000);
});

// make API call to TransferMarket when user clicks on scorer StrikeRate button
$(document).on("click", ".btn-strike-rate", function () {
  let scorerHTMLName = $(this).parent().prev().children("h2").text().trim();
  let scorerName = $(this)
    .parent()
    .prev()
    .children("h2")
    .text()
    .trim()
    .split(" ")
    .join("%20");

  // function for rendering scorer summary data with main image + name in header pane, followed by tabinated nav with three data panels: Summary (static), StrikeRate (interactive) and StrikeValue (interactive)
  function scorerSummary(
    profile,
    value,
    goals,
    goalsPer90Mins,
    goalsMinusPensPer90Mins,
    goalsScoredPerGamePer10Million,
    goalsMinusPensScoredPerGamePer10Million,
  ) {
    return `<div class="col-12 statcard-img border-bottom-0 px-0">
    <img
        class="d-block mx-auto mt-4 mb-3"
        src="${profile.portraitUrl}"
        alt="${profile.name}"
        height="auto"
        width="180"
    />
    <div class="col-12 mb-4 px-0 border-top-0 statcard-img-name text-center"><h3>${profile.name}</h3></div>
</div>
<nav class="iconav mt-0 px-0 mb-0 col-12">
    <div class="iconav-slider row">
        <div class="col-12">
            <ul class="row nav nav-pills iconav-nav mx-auto" id="scorers-tab" role="tablist">
                <li class="nav-item px-0 col-4" role="presentation">
                    <a
                        class="nav-link nav-link-scorers active"
                        id="scorers-players-tab"
                        href="#scorers-players"
                        title="Load summary dashboard"
                        role="tab"
                        aria-controls="scorers-players"
                        aria-selected="true"
                        data-toggle="pill"
                        ><span class="icon iconav-icon icon-list"></span
                        ><small class="iconav-nav-label">Summary</small></a
                    >
                </li>
                <li class="nav-item ml-0 px-0 col-4" role="presentation">
                    <a
                        class="nav-link nav-link-scorers"
                        id="scorers-strikerate-tab"
                        href="#scorers-strikerate"
                        title="Load StrikeRate dashboard"
                        role="tab"
                        aria-controls="scorers-strikerate"
                        aria-selected="false"
                        data-toggle="pill"
                        ><span class="icon iconav-icon icon-circular-graph"></span
                        ><small class="iconav-nav-label">StrikeRate</small></a
                    >
                </li>
                <li class="nav-item ml-0 px-0 col-4" role="presentation">
                    <a
                        class="nav-link nav-link-scorers"
                        id="scorers-strikevalue-tab"
                        href="#scorers-strikevalue"
                        title="Load StrikeValue dashboard"
                        role="tab"
                        aria-controls="scorers-strikevalue"
                        aria-selected="false"
                        data-toggle="pill"
                        ><span class="icon iconav-icon icon-line-graph"></span
                        ><small class="iconav-nav-label">StrikeValue</small></a
                    >
                </li>
            </ul>
        </div>
    </div>
</nav>
<div class="col-12 px-0 tab-content statcard-body-wrapper" id="scorers-tab-content">
    <div
        class="row statcard-body-row mx-0 tab-pane fade show active"
        id="scorers-players"
        role="tabpanel"
        aria-labelledby="scorers-players-tab"
    >
        <div class="col-12 border-top-0 py-lg-2 statcard-body">
            <div class="row statcard-row statcard p-3 py-md-4 px-lg-4 px-xl-5">
                <div class="col-5 col-md-4 px-0 statcard-col text-center">
                    <h4 class="statcard-stat statcard-number">${profile.lifeDates.age}</h4>
                    <span class="statcard-desc">Age</span>
                </div>
                <div class="col-2 col-md-4 statcard-col"></div>
                <div class="col-5 col-md-4 px-0 statcard-col text-center">
                    <h4 class="statcard-stat statcard-number">${goals}</h4>
                    <span class="statcard-desc">Premier League Goals</span>
                </div>
            </div>
            <div class="row statcard-row statcard px-3 py-md-2 py-lg-3">
                <div class="crest-box col-4 px-0 pl-lg-3 pl-xl-4 statcard-col d-flex">
                    <img src="${profile.clubAssignments[0].club.image}" alt="${profile.clubAssignments[0].club.name} badge" width="50%" />
                </div>
                <div class="user-box col-4 py-3 py-md-2 px-0 statcard-col d-flex">
                    <span class="icon icon-user d-flex"></span>
                </div>
                <div class="crest-box col-4 px-0 pr-lg-3 pr-xl-4 statcard-col d-flex">
                    <img src="${profile.nationalityDetails.nationalities.nationality.image}" alt="${profile.nationalityDetails.nationalities.nationality.name} flag" width="40%" />
                </div>
            </div>
            <div class="row statcard-row statcard p-3 py-md-4 px-lg-4 px-xl-5">
                <div class="col-5 col-md-4 px-0 statcard-col text-center">
                    <h4 class="statcard-stat statcard-number">€${value / 1000000}m</h4>
                    <span class="statcard-desc">Market value</span>
                </div>
                <div class="col-2 col-md-4 statcard-col"></div>
                <div class="col-5 col-md-4 px-0 statcard-col text-center">
                    <h4 class="statcard-stat statcard-number" id="statcard-player-value-stat">
                        ${new Date(
                          profile.marketValueDetails.current.determined,
                        ).toLocaleDateString(undefined, {
                          day: "numeric",
                          month: "numeric",
                          year: "2-digit",
                        })}
                    </h4>
                    <span class="statcard-desc">Value last updated</span>
                </div>
            </div>
        </div>
    </div>
    <div
        class="statcard-body-container tab-pane fade show"
        id="scorers-strikerate"
        role="tabpanel"
        aria-labelledby="scorers-strikerate-tab"
    >
        <div class="row statcard-body-row mx-0">
            <button
                type="button"
                class="d-block px-md-4 py-md-2 mx-auto mt-3 mt-md-4 mb-2 mb-md-3 btn btn-sm btn-pill btn-warning"
                id="toggle-pens"
            >
                Exclude pens
            </button>
            <div class="col-12 border-top-0 statcard-body statcard-canvas px-4 pb-4 pt-1">
                <canvas id="myChart"></canvas>
            </div>
        </div>
    </div>
    <div
        class="statcard-body-container tab-pane fade show"
        id="scorers-strikevalue"
        role="tabpanel"
        aria-labelledby="scorers-strikevalue-tab"
    >
        <div class="row statcard-body-row mx-0">
            <button
                type="button"
                class="d-block px-md-4 py-md-2 mx-auto mt-3 mt-md-4 mb-2 mb-md-3 btn btn-sm btn-pill btn-secondary"
                id="toggle-penz"
            >
                Exclude pens
            </button>
            <div class="col-12 border-top-0 statcard-body statcard-canvas px-4 pb-4 pt-1">
                <canvas id="mySecondChart"></canvas>
            </div>
        </div>
    </div>
</div>
<script>var ctx = document.getElementById('myChart').getContext('2d');var chart = new Chart(ctx, {type: 'doughnut',data: {datasets: [{data: [${goalsPer90Mins.toFixed(2)}, 1.4 - ${goalsPer90Mins.toFixed(2)}],backgroundColor: ['#1bc98e', '#252830'],borderColor: ['#fff', '#252830'],borderAlign: 'inner'}]}, options: {responsive:true, cutoutPercentage: 60, maintainAspectRatio: false, title: {display: true,position: 'bottom',fontSize: 20, fontStyle: 'normal', text: '${goalsPer90Mins.toFixed(2)} goals per game (GPG)',fontColor: '#fff'}, legend: {display: false}, tooltips: {callbacks: {label: function(tooltipItem) {return tooltipItem.yLabel;}}}}}); var pensToggler = document.getElementById('toggle-pens'); function resetStrikeRatePane() {pensToggler.innerText = 'Exclude pens';pensToggler.classList.add('btn-warning'); pensToggler.classList.remove('btn-success'); chart.config.data.datasets[0].data = [${goalsPer90Mins.toFixed(2)}, 1.4 - ${goalsPer90Mins.toFixed(2)}]; chart.config.data.datasets[0].backgroundColor = ['#1bc98e', '#252830'];chart.config.options.title.text = '${goalsPer90Mins.toFixed(2)} goals per game (GPG)';chart.update();} let scorersPlayersTabsArray = document.querySelectorAll(".nav-link-scorers");scorersPlayersTabsArray.forEach(function(tab) {tab.addEventListener("click", resetStrikeRatePane);});pensToggler.addEventListener('click', function() {this.classList.toggle('btn-warning');this.classList.toggle('btn-success');if(this.classList.contains('btn-success')) {this.innerText = 'Include pens';chart.config.data.datasets[0].data = [${goalsMinusPensPer90Mins.toFixed(2)}, 1.4 - ${goalsMinusPensPer90Mins.toFixed(2)}];chart.config.data.datasets[0].backgroundColor = ['#e4d836', '#252830'];chart.config.options.title.text = '${goalsMinusPensPer90Mins.toFixed(2)} goals per game (GPG)';chart.update();} else {this.innerText = 'Exclude pens';chart.config.data.datasets[0].data = [${goalsPer90Mins.toFixed(2)}, 1.4 - ${goalsPer90Mins.toFixed(2)}];chart.config.data.datasets[0].backgroundColor = ['#1bc98e', '#252830'];chart.config.options.title.text = '${goalsPer90Mins.toFixed(2)} goals per game (GPG)';chart.update();};});var _ctx = document.getElementById('mySecondChart').getContext('2d'); var _chart = new Chart(_ctx, {type: 'doughnut',data: {datasets: [{data: [${goalsScoredPerGamePer10Million}, 1.35 - ${goalsScoredPerGamePer10Million}],backgroundColor: ['#9f86ff', '#252830'],borderColor: ['#fff', '#252830'],borderAlign: 'inner'}]},options: {responsive:true, cutoutPercentage: 60, maintainAspectRatio: false, title: {display: true,position: 'bottom',fontSize: 20,fontStyle: 'normal',text: '${goalsScoredPerGamePer10Million} GPG per €10m market value',fontColor: '#fff'}, legend: {display: false}, tooltips: {callbacks: {label: function(tooltipItem) {return tooltipItem.yLabel;}}}}});var penzToggler = document.getElementById('toggle-penz');function resetStrikeValuePane() {penzToggler.innerText = 'Exclude pens';penzToggler.classList.add('btn-secondary');penzToggler.classList.remove('btn-info');_chart.config.data.datasets[0].data = [${goalsScoredPerGamePer10Million}, 1.35 - ${goalsScoredPerGamePer10Million}];_chart.config.data.datasets[0].backgroundColor = ['#9f86ff', '#252830'];_chart.config.options.title.text = '${goalsScoredPerGamePer10Million} GPG per €10m market value';_chart.update();}scorersPlayersTabsArray.forEach(function(tab) {tab.addEventListener("click", resetStrikeValuePane);});penzToggler.addEventListener('click', function() {this.classList.toggle('btn-secondary');this.classList.toggle('btn-info');if(this.classList.contains('btn-info')) {this.innerText = 'Include pens';_chart.config.data.datasets[0].data = [${goalsMinusPensScoredPerGamePer10Million}, 1.35 - ${goalsMinusPensScoredPerGamePer10Million}];_chart.config.data.datasets[0].backgroundColor = ['#f5f5f5', '#252830'];_chart.config.options.title.text = '${goalsMinusPensScoredPerGamePer10Million} GPG per €10m market value';_chart.update();} else {this.innerText = 'Exclude pens';_chart.config.data.datasets[0].data = [${goalsScoredPerGamePer10Million}, 1.35 - ${goalsScoredPerGamePer10Million}];_chart.config.data.datasets[0].backgroundColor = ['#9f86ff', '#252830'];_chart.config.options.title.text = '${goalsScoredPerGamePer10Million} GPG per €10m market value';_chart.update();};});</script>`;
  }

  // Load custom spinner while data is being retrieved from scorer API endpoints
  renderSpinner();

  // Make calls to various API endpoints to get scorer data
  var getScorerInfo = function () {
    class scorerSettings {
      constructor() {
        this.async = true;
        this.crossDomain = true;
        this.url =
          "https://transfermarkt9.p.rapidapi.com/api/transfermarkt/v1/";
        this.method = "GET";
        this.headers = {
          "x-rapidapi-key":
            "750dd332b2msh2ea2cd6530f8ce8p182023jsn0aa726d7814f",
          "x-rapidapi-host": "transfermarkt9.p.rapidapi.com",
        };
      }
    }
    const getScorerID = new scorerSettings();
    getScorerID.url += `search/players?query=${scorerName}`;
    $.ajax(getScorerID).done(function (response) {
      var scorerID;
      if (response.count?.players === 0) {
        // Hide pill buttons while page is loading scorer data
        $("#pills-tab").addClass("d-none");
        playerMatchList.innerHTML = renderSpinner();
        setTimeout(() => {
          playerMatchList.innerHTML =
            "<div class='alert alert-danger text-center' role='alert'><span class='icon icon-warning'></span><br><p>We're sorry, but something's gone wrong.</p><p>Please refresh the page and try again!</p></div>";
          $("#pills-tab").removeClass("d-none");
        }, 5000);
        return false;
      } else {
        // Store scorer ID from initial API call in variable
        const scorer = response.players.find(
          (player) => player.name === scorerName.split("%20").join(" "),
        );
        scorerID = scorer.id;
      }

      // Use this scorer ID variable in two further API calls
      const getScorerValue = new scorerSettings();
      getScorerValue.url += `player/market-value?player_id=${scorerID}`;

      const getScorerProfile = new scorerSettings();
      getScorerProfile.url += `player/details?player_id=${scorerID}`;

      const getScorerStats = new scorerSettings();
      getScorerStats.url += `player/stats?player_id=${scorerID}&season=2026`;

      // Hide pill buttons while page is loading scorer data
      $("#pills-tab").addClass("d-none");

      // Show custom spinner while page is loading scorer data
      $(playerMatchList).html(renderSpinner());

      // Also make a further call to locally-stored .json file
      $.when(
        $.ajax(getScorerValue),
        $.ajax(getScorerProfile),
        $.ajax(getScorerStats),
      ).then(
        // function to handle responses from API calls
        function (responseValue, responseProfile, responseStats) {
          var goals,
            goalsPer90,
            goalsMinusPensPer90,
            goalsPerGamePer10Million,
            goalsMinusPensPerMillion;
          // code block adapted from https://stackoverflow.com/questions/31489413/remove-last-3-characters-of-string-or-number-in-javascript/45165923
          var currentMarketValue = responseValue[0].current.marketValue.value;

          var scorerProfile = responseProfile[0];

          goals =
            responseStats[0].performance[0].statistics.goalStatistics.goalsSum;
          var goalsMinusPens =
            responseStats[0].performance[0].statistics.goalStatistics.goalsSum -
            responseStats[0].performance[0].statistics.goalStatistics
              .penaltyShooterGoalsScored;
          goalsPer90 =
            (responseStats[0].performance[0].statistics.goalStatistics
              .goalsSum /
              responseStats[0].performance[0].statistics.playingTimeStatistics
                .playedMinutesSum) *
            90;
          goalsMinusPensPer90 =
            ((responseStats[0].performance[0].statistics.goalStatistics
              .goalsSum -
              responseStats[0].performance[0].statistics.goalStatistics
                .penaltyShooterGoalsScored) /
              responseStats[0].performance[0].statistics.playingTimeStatistics
                .playedMinutesSum) *
            90;
          var goalsPerGamePer10Million =
            goalsPer90 / (currentMarketValue / 10000000);
          goalsPerGamePer10Million = goalsPerGamePer10Million.toFixed(2);
          var goalsMinusPensPerGamePer10Million =
            goalsMinusPensPer90 / (currentMarketValue / 10000000);
          goalsMinusPensPerGamePer10Million =
            goalsMinusPensPerGamePer10Million.toFixed(2);

          // Unhide pill buttons once scorer data has been loaded
          $("#pills-tab").removeClass("d-none");

          // Push main input field and site logo up using negative margin to make way for scorer data dashboard display
          $("#content-main").removeClass("mt-4");

          $(playerMatchList).html(
            scorerSummary(
              scorerProfile,
              currentMarketValue,
              goals,
              goalsPer90,
              goalsMinusPensPer90,
              goalsPerGamePer10Million,
              goalsMinusPensPerGamePer10Million,
            ),
          );

          $(playerSearch).val("");
        },
        // function to handle any errors arising from API calls
        function (
          errorResponseValue,
          errorResponseProfile,
          errorResponseStats,
        ) {
          setTimeout(() => {
            playerMatchList.innerHTML =
              "<div class='alert alert-danger text-center' role='alert'><span class='icon icon-warning'></span><br><p>We're sorry, but something's gone wrong.</p><p>Please refresh the page and try again!</p></div>";
          }, 5000);
        },
      );
    });
  };
  // Call function to make API calls to scorer data endpoints
  getScorerInfo();
});
// make API call to TransferMarket when user clicks on club StrikeRate button
$(document).on("click", ".btn-strike-rate-club", function () {
  let clubHTMLName = $(this)
    .parent()
    .prev()
    .prev()
    .children("h2")
    .text()
    .trim();
  let clubName = $(this)
    .parent()
    .prev()
    .prev()
    .children("h2")
    .text()
    .trim()
    .split(" ")
    .join("%20");
  let clubNameAPI = $(this).parent().prev().prev().children("h2").attr("id");

  // function for rendering club summary data with club crest main image in header pane, followed by tabinated nav with three data panels: Summary (static), StrikeRate (interactive) and StrikeValue (interactive)
  function clubSummary(
    name,
    abbr,
    logo,
    size,
    age,
    position,
    _value,
    // value,
    points,
    games,
    // gp100m,
    // gmpp100m
    cppgp100m,
  ) {
    return `<div class="col-12 statcard-img statcard-img-${abbr.toLowerCase()} border-bottom-0 px-0">
    <img class="d-block mx-auto mt-4 mb-3" src="${logo}" alt="${name} club crest" height="auto" width="180">
    <div class="col-12 mb-4 px-0 border-top-0 statcard-img-name text-center">
        <h3 class="d-none d-sm-block">${name}</h3>
    </div>
</div>
<nav class="iconav mt-0 px-0 mb-0 col-12">
    <div class="iconav-slider row">
        <div class="col-12">
            <ul class="row nav nav-pills iconav-nav mx-auto" id="clubs-tab" role="tablist">
                <li class="nav-item px-0 col-4" role="presentation">
                    <a class="nav-link nav-link-clubs active" id="scorers-clubs-tab" href="#scorers-clubs" title="Load club summary dashboard" role="tab" aria-controls="scorers-clubs" aria-selected="true" data-toggle="pill">
                        <span class="icon iconav-icon icon-list"></span>
                        <small class="iconav-nav-label">Summary</small>
                    </a>
                </li>
                <li class="nav-item ml-0 px-0 col-4" role="presentation">
                    <a class="nav-link nav-link-clubs" id="clubs-strikerate-tab" href="#clubs-strikerate" title="Load club StrikeRate dashboard" role="tab" aria-controls="clubs-strikerate" aria-selected="false" data-toggle="pill">
                        <span class="icon iconav-icon icon-circular-graph"></span>
                        <small class="iconav-nav-label">StrikeRate</small>
                    </a>
                </li>
                <li class="nav-item ml-0 px-0 col-4" role="presentation">
                    <a class="nav-link nav-link-clubs" id="clubs-strikevalue-tab" href="#clubs-strikevalue" title="Load club StrikeValue dashboard" role="tab" aria-controls="clubs-strikevalue" aria-selected="false" data-toggle="pill">
                        <span class="icon iconav-icon icon-line-graph"></span>
                        <small class="iconav-nav-label">StrikeValue</small>
                    </a>
                </li>
            </ul>
        </div>
    </div>
</nav>
<div class="col-12 px-0 tab-content statcard-body-wrapper" id="clubs-tab-content">
    <div class="row statcard-body-row mx-0 tab-pane fade show active" id="scorers-clubs" role="tabpanel" aria-labelledby="scorers-clubs-tab">
        <div class="col-12 border-top-0 statcard-body py-lg-2">
            <div class="row statcard-row statcard p-3 py-md-4 px-lg-4 px-xl-5">
                <div class="col-5 col-xl-4 px-0 statcard-col text-center">
                    <h4 class="statcard-stat statcard-number">${age}</h4>
                    <span class="statcard-desc">Average player age</span>
                </div>
                <div class="col-2 col-xl-4 statcard-col"></div>
                <div class="col-5 col-xl-4 px-0 statcard-col text-center">
                    <h4 class="statcard-stat statcard-number">${position}</h4>
                    <span class="statcard-desc">Premier League position</span>
                </div>
            </div>
            <div class="row statcard-row statcard py-0 py-md-2 py-lg-3 px-2 px-md-3">
                <div class="col-4 statcard-col text-center"></div>
                <div class="user-box col-4 py-3 py-md-2 px-0 statcard-col d-flex">
                    <span class="icon icon-sports-club d-flex"></span>
                </div>
                <div class="col-4 statcard-col text-center"></div>
            </div>
            <div class="row statcard-row statcard p-3 py-md-4 px-lg-4 px-xl-5">
                <div class="col-5 col-xl-4 px-0 statcard-col text-center">
                    <h4 class="statcard-stat statcard-number">${points}</h4>
                    <span class="statcard-desc">Premier League points</span>
                </div>
                <div class="col-2 col-xl-4 statcard-col"></div>
                <div class="col-5 col-xl-4 px-0 statcard-col text-center">
                    <h4 class="statcard-stat statcard-number" id="statcard-value-stat">€${_value}m</h4>
                    <span class="statcard-desc">Average player value</span>
                </div>
            </div>
        </div>
    </div>
    <div class="statcard-body-container tab-pane fade show" id="clubs-strikerate" role="tabpanel" aria-labelledby="clubs-strikerate-tab">
        <div class="row statcard-body-row mx-0">
            <div class="col-12 border-top-0 statcard-body statcard-canvas px-4 pb-4 pt-1">
                <canvas id="myClubsChart"></canvas>
            </div>
        </div>
    </div>
    <div class="statcard-body-container tab-pane fade show" id="clubs-strikevalue" role="tabpanel" aria-labelledby="clubs-strikevalue-tab">
        <div class="row statcard-body-row mx-0">
            <div class="col-12 border-top-0 statcard-body statcard-canvas px-4 pb-4 pt-1">
                <canvas id="mySecondClubsChart"></canvas>
            </div>
        </div>
    </div>
</div><script>var config = document.getElementById('myClubsChart').getContext('2d');var clubsChart = new Chart(config, {type: 'doughnut',data: {datasets: [{data: [${(points / games).toFixed(2)}, 3 - ${(points / games).toFixed(2)}],backgroundColor: ['#1bc98e', '#252830'],borderColor: ['#fff', '#252830'],borderAlign: 'inner'}]},options: {responsive:true, cutoutPercentage: 60, maintainAspectRatio: false,title: {display: true,position: 'bottom',fontSize: 20,fontStyle: 'normal',text: '${(points / games).toFixed(2)} points per game (PPG)',fontColor: '#fff'}, legend: {display: false}, tooltips: {callbacks: {label: function(tooltipItem) {return tooltipItem.yLabel;}}}}});var _config = document.getElementById('mySecondClubsChart').getContext('2d');var _config = document.getElementById('mySecondClubsChart').getContext('2d');var _clubsChart = new Chart(_config, {type: 'doughnut',data: {datasets: [{data: [${cppgp100m.toFixed(2)}, 1 - ${cppgp100m.toFixed(2)}],backgroundColor: ['#9f86ff', '#252830'],borderColor: ['#fff', '#252830'],borderAlign: 'inner'}]},options: {responsive:true, cutoutPercentage: 60, maintainAspectRatio: false, title: {display: true,position: 'bottom',fontSize: 20,fontStyle: 'normal',text: '${cppgp100m.toFixed(2)} PPG per €100m squad value',fontColor: '#fff'}, legend: {display: false}, tooltips: {callbacks: {label: function(tooltipItem) {return tooltipItem.yLabel;}}}}});</script>`;
  }

  // Load custom spinner while data is being retrieved from club API endpoints
  renderSpinner();

  // Make calls to various API endpoints to get club data
  var getClubInfo = function () {
    class clubSettings {
      constructor() {
        this.async = true;
        this.crossDomain = true;
        this.url =
          "https://transfermarkt9.p.rapidapi.com/api/transfermarkt/v1/";
        this.method = "GET";
        this.headers = {
          "x-rapidapi-key":
            "750dd332b2msh2ea2cd6530f8ce8p182023jsn0aa726d7814f",
          "x-rapidapi-host": "transfermarkt9.p.rapidapi.com",
        };
      }
    }
    const getClubID = new clubSettings();
    getClubID.url += `search/clubs?query=${clubName}`;
    $.ajax(getClubID).done(function (response) {
      if (response.totalCount === 0) {
        // Hide pill buttons while page is loading scorer data
        $("#pills-tab").addClass("d-none");
        clubMatchList.innerHTML = renderSpinner();
        setTimeout(() => {
          clubMatchList.innerHTML =
            "<div class='alert alert-danger text-center' role='alert'><span class='icon icon-warning'></span><br><p>We're sorry, but something's gone wrong.</p><p>Please refresh the page and try again!</p></div>";
          $("#pills-tab").removeClass("d-none");
        }, 5000);
        return false;
      } else {
        // Store club ID from initial API call in variable
        clubID = response.clubs[0].id;
      }

      // Use this club ID variable in three further API calls
      const getClubProfile = new clubSettings();
      getClubProfile.url += `club/details?club_id=${clubID}`;

      const getClubPosition = new clubSettings();
      getClubPosition.url += `competition/table?competition_id=GB1&type=total&season=2026`;

      const getClubPositionFromLeagueTable = (tablesData) =>
        tablesData[0].clubs.map((club) => club.clubId).indexOf(clubID) + 1;
      const getClubPositionSuffix = (position) =>
        position === 1
          ? "st"
          : position === 2
            ? "nd"
            : position === 3
              ? "rd"
              : "th";
      const getClubPointsFromLeagueTable = (tablesData) => {
        const club = tablesData[0].clubs.find((club) => club.clubId === clubID);
        const clubPointsThisSeason = club.game.points;
        return clubPointsThisSeason;
      };

      const getClubGamesPlayedFromLeagueTable = (tablesData) => {
        const club = tablesData[0].clubs.find((club) => club.clubId === clubID);
        const clubGamesPlayedThisSeason = club.game.totalCount;
        return clubGamesPlayedThisSeason;
      };

      // Hide pill buttons while page is loading club data
      $("#pills-tab").addClass("d-none");

      // Show custom spinner while page is loading club data
      $(clubMatchList).html(renderSpinner());

      // Also make a further call to locally-stored .json file
      $.when($.ajax(getClubProfile), $.ajax(getClubPosition)).then(
        // function to handle responses from API calls
        function (responseClubProfile, responseClubPosition) {
          var clubPoints, clubPosition, clubGamesPlayed;

          var clubName = responseClubProfile[0].name;
          var clubAbbr = responseClubProfile[0].baseDetails.abbreviation;
          var clubLogo = responseClubProfile[0].crestUrl;

          var squadSize = responseClubProfile[0].squadDetails.squadSize;

          var avgAge = responseClubProfile[0].squadDetails.averageAgeDisplay;

          var leagueTables = responseClubPosition[0].tables;

          clubPosition = getClubPositionFromLeagueTable(leagueTables);
          clubPosition += getClubPositionSuffix(clubPosition);

          // var squad = responseSquadValue[0].squad;

          // // code block adapted from https://stackoverflow.com/questions/24806772/how-to-skip-over-an-element-in-map
          // var values = squad
          //   .filter(function (squadMember) {
          //     if (squadMember.marketValue.value === null) {
          //       return false; // skip
          //     }
          //     return true;
          //   })
          //   .map(getNumericalValues);

          // function getNumericalValues(_squad) {
          //   return parseInt(_squad.marketValue.value, 10);
          // }

          // var squadValue = values.reduce((a, b) => a + b, 0);

          // squadValue = (squadValue - (squadValue % 100000)) / 100000;

          // function insertDecimal(num) {
          //   return Number((num / 10).toFixed(1));
          // }

          // squadValue = insertDecimal(squadValue);

          // var avgValue = squadValue / squadSize;
          // var averagePlayerValue = avgValue.toFixed(1);

          // var roundedSquadValue = `${Math.round(squadValue)}`;
          // var _roundedSquadValue;

          // function insertBillionDecimal(num) {
          //   return Number((num / 1000).toFixed(2));
          // }
          // if (roundedSquadValue.length > 3) {
          //   _roundedSquadValue =
          //     insertBillionDecimal(roundedSquadValue) + "bn";
          // } else {
          //   _roundedSquadValue = roundedSquadValue + "m";
          // }

          // for (let i = 0; i < responseClubGoals[0].length; i++) {
          //   if (`${clubHTMLName}` === `${responseClubGoals[0][i].clubname}`) {
          //     clubGoals = responseClubGoals[0][i];
          //   }
          // }

          // Unhide pill buttons once club data has been loaded
          $("#pills-tab").removeClass("d-none");

          // // Push main input field and site logo up using negative margin to make way for club data dashboard display
          $("#content-main").removeClass("mt-4");

          clubPoints = getClubPointsFromLeagueTable(leagueTables);
          clubGamesPlayed = getClubGamesPlayedFromLeagueTable(leagueTables);
          const averagePlayerValue =
            responseClubProfile[0].squadDetails.averageMarketValue.compact.content.slice(
              0,
              -1,
            );
          const squadValue =
            responseClubProfile[0].squadDetails.currentMarketValue.value;
          const clubPointsPerGamePer100m =
            clubPoints / clubGamesPlayed.toFixed(2) / (squadValue / 100000000);

          $(clubMatchList).html(
            clubSummary(
              clubName,
              clubAbbr,
              clubLogo,
              squadSize,
              avgAge,
              clubPosition,
              averagePlayerValue,
              clubPoints,
              clubGamesPlayed,
              clubPointsPerGamePer100m,
            ),
          );

          $(clubSearch).val("");
        },
        // function to handle any errors arising from API calls
        function (
          errorResponseClubProfile,
          errorResponseClubPosition,
          errorResponseSquadValue,
          errorResponseClubPoints,
        ) {
          setTimeout(() => {
            clubMatchList.innerHTML =
              "<div class='alert alert-danger text-center' role='alert'><span class='icon icon-warning'></span><br><p>We're sorry, but something's gone wrong.</p><p>Please refresh the page and try again!</p></div>";
          }, 5000);
        },
      );
    });
  };
  // Call function to make API calls to club data endpoints
  getClubInfo();
});

