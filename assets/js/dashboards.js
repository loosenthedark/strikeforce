import { renderSpinner } from "./spinner.js";

$(document).ready(function () {
  const animateNavToggler = document.getElementById("nav-toggler");
  const navTogglerIcons = document.querySelectorAll(".nav-toggler-icon");

  const selectClubBox = $("#select-scorer-box-1 > .dropdown-item");
  const selectScorerBox = $("#select-scorer-box-2");

  const dropdownScorers = $("#dropdown-scorers");
  const dropdownClubs = $("#dropdown-clubs");
  const dropdownClubz = $("#dropdown-clubz");

  const playerMatchList = document.getElementById("player-match-list");
  const clubMatchList = document.getElementById("club-match-list");

  const scorersPane = $("#pills-players");
  const clubsPane = $("#pills-clubs");

  const dashboardTitles = $(".dashhead");

  const pillsScorersTabLink = $("#pills-players-tab");
  const pillsClubsTabLink = $("#pills-clubs-tab");
  const pillsTabLinks = $("#pills-tab .nav-link");

  const mainNavLinks = $("#nav-main a");
  const scorersDashboardsMainNavLink = $("#scorers-dashboards-menu-nav-link");
  const clubsDashboardsMainNavLink = $("#clubs-dashboards-menu-nav-link");

  if (window.location.href.indexOf("#player-match-list") > -1) {
    mainNavLinks.removeClass("active");
    scorersDashboardsMainNavLink.addClass("active");
    pillsTabLinks.removeClass("active");
    pillsScorersTabLink.addClass("active");
    clubsPane.removeClass("active");
    scorersPane.addClass("active");
  } else if (window.location.href.indexOf("#club-match-list") > -1) {
    mainNavLinks.removeClass("active");
    clubsDashboardsMainNavLink.addClass("active");
    pillsTabLinks.removeClass("active");
    pillsClubsTabLink.addClass("active");
    clubsPane.addClass("active");
    scorersPane.removeClass("active");
  }

  pillsTabLinks.click(function () {
    playerMatchList.innerHTML = "";
    clubMatchList.innerHTML = "";
    dashboardTitles.removeClass("d-none");
    dropdownClubs.removeClass("d-none");
    dropdownClubz.removeClass("d-none");
    dropdownScorers.addClass("d-none");
  });

  pillsClubsTabLink.click(function () {
    mainNavLinks.removeClass("active");
    clubsDashboardsMainNavLink.addClass("active");
  });

  pillsScorersTabLink.click(function () {
    mainNavLinks.removeClass("active");
    scorersDashboardsMainNavLink.addClass("active");
  });

  clubsDashboardsMainNavLink.click(function () {
    location.assign("#club-match-list");
    location.reload();
  });

  scorersDashboardsMainNavLink.click(function () {
    location.assign("#player-match-list");
    location.reload();
  });

  // Custom nav toggler icon animation on click - code block adapted from https://www.youtube.com/watch?v=g7v4BB9IMRw

  $(animateNavToggler).click(function () {
    $(navTogglerIcons).toggleClass("active");
    $(animateNavToggler).toggleClass("no-border");
  });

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
    .then((scorersData) => {
      const { players } = scorersData;

      var selectedScorers = [];
      var selectScorerBoxContent = "";

      var showSelectedScorer = function (scorer) {
        let scorerName = scorer.split(" ").join("%20");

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
    <img class="d-block mx-auto mt-4 mb-3" src="${profile.portraitUrl}" alt="${profile.name}" height="auto" width="180">
    <div class="col-12 mb-4 px-0 border-top-0 statcard-img-name text-center">
        <h3>${profile.name}</h3>
    </div>
</div>
<nav class="iconav mt-0 px-0 mb-0 col-12">
    <div class="iconav-slider row">
        <div class="col-12">
            <ul class="row nav nav-pills iconav-nav mx-auto" id="scorers-tab" role="tablist">
                <li class="nav-item px-0 col-4" role="presentation">
                    <a class="nav-link nav-link-scorers active" id="scorers-players-tab" href="#scorers-players" title="Load summary dashboard" role="tab" aria-controls="scorers-players" aria-selected="true" data-toggle="pill">
                        <span class="icon iconav-icon icon-list"></span>
                        <small class="iconav-nav-label">Summary</small>
                    </a>
                </li>
                <li class="nav-item ml-0 px-0 col-4" role="presentation">
                    <a class="nav-link nav-link-scorers" id="scorers-strikerate-tab" href="#scorers-strikerate" title="Load StrikeRate dashboard" role="tab" aria-controls="scorers-strikerate" aria-selected="false" data-toggle="pill">
                        <span class="icon iconav-icon icon-circular-graph"></span>
                        <small class="iconav-nav-label">StrikeRate</small>
                    </a>
                </li>
                <li class="nav-item ml-0 px-0 col-4" role="presentation">
                    <a class="nav-link nav-link-scorers" id="scorers-strikevalue-tab" href="#scorers-strikevalue" title="Load StrikeValue dashboard" role="tab" aria-controls="scorers-strikevalue" aria-selected="false" data-toggle="pill">
                        <span class="icon iconav-icon icon-line-graph"></span>
                        <small class="iconav-nav-label">StrikeValue</small>
                    </a>
                </li>
            </ul>
        </div>
    </div>
</nav>
<div class="col-12 px-0 tab-content statcard-body-wrapper" id="scorers-tab-content">
    <div class="row statcard-body-row mx-0 tab-pane fade show active" id="scorers-players" role="tabpanel" aria-labelledby="scorers-players-tab">
        <div class="col-12 border-top-0 py-lg-2 statcard-body">
            <div class="row statcard-row statcard p-3 py-md-4 px-lg-4 px-xl-5">
                <div class="col-5 col-md-4 px-0 statcard-col text-center">
                    <h4 class="statcard-stat statcard-number">${profile.lifeDates.age}</h4>
                    <span class="statcard-desc">Age</span>
                </div><div class="col-2 col-md-4 statcard-col"></div>
                <div class="col-5 col-md-4 px-0 statcard-col text-center">
                    <h4 class="statcard-stat statcard-number">${goals}</h4>
                    <span class="statcard-desc">Premier League goals</span>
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
    <div class="statcard-body-container tab-pane fade show" id="scorers-strikerate" role="tabpanel" aria-labelledby="scorers-strikerate-tab">
        <div class="row statcard-body-row mx-0">
            <button type="button" class='d-block px-md-4 py-md-2 mx-auto mt-3 mt-md-4 mb-2 mb-md-3 btn btn-sm btn-pill btn-warning' id="toggle-pens">Exclude pens</button>
            <div class="col-12 border-top-0 statcard-body statcard-canvas px-4 pb-4 pt-1">
                <canvas id="myChart"></canvas>
            </div>
        </div>
    </div>
    <div class="statcard-body-container tab-pane fade show" id="scorers-strikevalue" role="tabpanel" aria-labelledby="scorers-strikevalue-tab">
        <div class="row statcard-body-row mx-0">
            <button type="button" class='d-block px-md-4 py-md-2  mx-auto mt-3 mt-md-4 mb-2 mb-md-3 btn btn-sm btn-pill btn-secondary' id="toggle-penz">Exclude pens</button>
            <div class="col-12 border-top-0 statcard-body statcard-canvas px-4 pb-4 pt-1">
                <canvas id="mySecondChart"></canvas>
            </div>
        </div>
    </div>
</div><script>var ctx = document.getElementById('myChart').getContext('2d');var chart = new Chart(ctx, {type: 'doughnut',data: {datasets: [{data: [${goalsPer90Mins.toFixed(2)}, 1.4 - ${goalsPer90Mins.toFixed(2)}],backgroundColor: ['#1bc98e', '#252830'],borderColor: ['#fff', '#252830'],borderAlign: 'inner'}]}, options: {responsive:true, cutoutPercentage: 60, maintainAspectRatio: false, title: {display: true,position: 'bottom',fontSize: 20, fontStyle: 'normal', text: '${goalsPer90Mins.toFixed(2)} goals per game (GPG)',fontColor: '#fff'}, legend: {display: false}, tooltips: {callbacks: {label: function(tooltipItem) {return tooltipItem.yLabel;}}}}}); var pensToggler = document.getElementById('toggle-pens'); function resetStrikeRatePane() {pensToggler.innerText = 'Exclude pens';pensToggler.classList.add('btn-warning'); pensToggler.classList.remove('btn-success'); chart.config.data.datasets[0].data = [${goalsPer90Mins.toFixed(2)}, 1.4 - ${goalsPer90Mins.toFixed(2)}]; chart.config.data.datasets[0].backgroundColor = ['#1bc98e', '#252830'];chart.config.options.title.text = '${goalsPer90Mins.toFixed(2)} goals per game (GPG)';chart.update();} let scorersPlayersTabsArray = document.querySelectorAll(".nav-link-scorers");scorersPlayersTabsArray.forEach(function(tab) {tab.addEventListener("click", resetStrikeRatePane);});pensToggler.addEventListener('click', function() {this.classList.toggle('btn-warning');this.classList.toggle('btn-success');if(this.classList.contains('btn-success')) {this.innerText = 'Include pens';chart.config.data.datasets[0].data = [${goalsMinusPensPer90Mins.toFixed(2)}, 1.4 - ${goalsMinusPensPer90Mins.toFixed(2)}];chart.config.data.datasets[0].backgroundColor = ['#e4d836', '#252830'];chart.config.options.title.text = '${goalsMinusPensPer90Mins.toFixed(2)} goals per game (GPG)';chart.update();} else {this.innerText = 'Exclude pens';chart.config.data.datasets[0].data = [${goalsPer90Mins.toFixed(2)}, 1.4 - ${goalsPer90Mins.toFixed(2)}];chart.config.data.datasets[0].backgroundColor = ['#1bc98e', '#252830'];chart.config.options.title.text = '${goalsPer90Mins.toFixed(2)} goals per game (GPG)';chart.update();};});var _ctx = document.getElementById('mySecondChart').getContext('2d'); var _chart = new Chart(_ctx, {type: 'doughnut',data: {datasets: [{data: [${goalsScoredPerGamePer10Million}, 1.35 - ${goalsScoredPerGamePer10Million}],backgroundColor: ['#9f86ff', '#252830'],borderColor: ['#fff', '#252830'],borderAlign: 'inner'}]},options: {responsive:true, cutoutPercentage: 60, maintainAspectRatio: false, title: {display: true,position: 'bottom',fontSize: 20,fontStyle: 'normal',text: '${goalsScoredPerGamePer10Million} GPG per €10m market value',fontColor: '#fff'}, legend: {display: false}, tooltips: {callbacks: {label: function(tooltipItem) {return tooltipItem.yLabel;}}}}});var penzToggler = document.getElementById('toggle-penz');function resetStrikeValuePane() {penzToggler.innerText = 'Exclude pens';penzToggler.classList.add('btn-secondary');penzToggler.classList.remove('btn-info');_chart.config.data.datasets[0].data = [${goalsScoredPerGamePer10Million}, 1.35 - ${goalsScoredPerGamePer10Million}];_chart.config.data.datasets[0].backgroundColor = ['#9f86ff', '#252830'];_chart.config.options.title.text = '${goalsScoredPerGamePer10Million} GPG per €10m market value';_chart.update();}scorersPlayersTabsArray.forEach(function(tab) {tab.addEventListener("click", resetStrikeValuePane);});penzToggler.addEventListener('click', function() {this.classList.toggle('btn-secondary');this.classList.toggle('btn-info');if(this.classList.contains('btn-info')) {this.innerText = 'Include pens';_chart.config.data.datasets[0].data = [${goalsMinusPensScoredPerGamePer10Million}, 1.35 - ${goalsMinusPensScoredPerGamePer10Million}];_chart.config.data.datasets[0].backgroundColor = ['#f5f5f5', '#252830'];_chart.config.options.title.text = '${goalsMinusPensScoredPerGamePer10Million} GPG per €10m market value';_chart.update();} else {this.innerText = 'Exclude pens';_chart.config.data.datasets[0].data = [${goalsScoredPerGamePer10Million}, 1.35 - ${goalsScoredPerGamePer10Million}];_chart.config.data.datasets[0].backgroundColor = ['#9f86ff', '#252830'];_chart.config.options.title.text = '${goalsScoredPerGamePer10Million} GPG per €10m market value';_chart.update();};});</script>`;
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
                  goalsMinusPensPerGamePer10Million;
                // code block adapted from https://stackoverflow.com/questions/31489413/remove-last-3-characters-of-string-or-number-in-javascript/45165923
                var currentMarketValue =
                  responseValue[0].current.marketValue.value;

                var scorerProfile = responseProfile[0];

                goals =
                  responseStats[0].performance[0].statistics.goalStatistics
                    .goalsSum;
                var goalsMinusPens =
                  responseStats[0].performance[0].statistics.goalStatistics
                    .goalsSum -
                  responseStats[0].performance[0].statistics.goalStatistics
                    .penaltyShooterGoalsScored;
                goalsPer90 =
                  (responseStats[0].performance[0].statistics.goalStatistics
                    .goalsSum /
                    responseStats[0].performance[0].statistics
                      .playingTimeStatistics.playedMinutesSum) *
                  90;
                goalsMinusPensPer90 =
                  ((responseStats[0].performance[0].statistics.goalStatistics
                    .goalsSum -
                    responseStats[0].performance[0].statistics.goalStatistics
                      .penaltyShooterGoalsScored) /
                    responseStats[0].performance[0].statistics
                      .playingTimeStatistics.playedMinutesSum) *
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

                // $(playerSearch).val('');
              },
              // function to handle any errors arising from API calls
              function (errorResponse) {
                if (errorResponse.status === 404) {
                } else if (errorResponse.status === 403) {
                } else {
                }
              },
            );
          });
        };

        // Call function to make API calls to scorer data endpoints
        getScorerInfo();
      };

      var updateSelectScorerBox = function (scorers) {
        selectScorerBoxContent =
          '<h6 class="dropdown-header">Choose a scorer</h6>';

        for (let i = 0; i < scorers.length; i++) {
          selectScorerBoxContent +=
            '<a class="dropdown-item" href="#">' + scorers[i] + "</a>";
        }
        selectScorerBox.html(selectScorerBoxContent);
        const selectScorerBoxLink = $("#select-scorer-box-2 > .dropdown-item");
        selectScorerBoxLink.click(function () {
          // Hide pill buttons while page is loading scorer data
          $("#pills-tab").addClass("d-none");

          dashboardTitles.addClass("d-none");
          dropdownScorers.addClass("d-none");
          dropdownClubs.addClass("d-none");

          // Show custom spinner while page is loading scorer data
          $(playerMatchList).html(renderSpinner());

          var selectedScorer = this.text;
          showSelectedScorer(selectedScorer);
        });
      };

      selectClubBox.click(function () {
        var _selectedClub = this.innerHTML;
        var selectedClub = _selectedClub.replace(/&amp;/, "&");
        for (let i = 0; i < players.length; i++) {
          if (
            players[i].player.club.name.replace(
              /^(AFC )|( AFC)$|( FC)$/g,
              "",
            ) === selectedClub
          ) {
            selectedScorers.push(players[i].player.name);
          }
        }
        dropdownScorers.removeClass("d-none");

        pillsClubsTabLink.click(function () {
          dropdownScorers.addClass("d-none");
          dropdownClubs.removeClass("d-none");
          dashboardTitles.removeClass("d-none");
        });
        updateSelectScorerBox(selectedScorers);
        selectedScorers = [];
      });
    });

  $.get("assets/data/clubdata.json", function (data) {
    var showChosenClub = function (club, clubAPI) {
      let clubName = club.split(" ").join("%20");

      // function for rendering club summary data with club crest main image in header pane, followed by tabinated nav with three data panels: Summary (static), StrikeRate (interactive) and StrikeValue (interactive)
      function clubSummary(
        name,
        abbr,
        logo,
        size,
        age,
        position,
        _value,
        points,
        games,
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
</div>
<script>var config = document.getElementById('myClubsChart').getContext('2d');var clubsChart = new Chart(config, {type: 'doughnut',data: {datasets: [{data: [${(points / games).toFixed(2)}, 3 - ${(points / games).toFixed(2)}],backgroundColor: ['#1bc98e', '#252830'],borderColor: ['#fff', '#252830'],borderAlign: 'inner'}]},options: {responsive:true, cutoutPercentage: 60, maintainAspectRatio: false,title: {display: true,position: 'bottom',fontSize: 20,fontStyle: 'normal',text: '${(points / games).toFixed(2)} points per game (PPG)',fontColor: '#fff'}, legend: {display: false}, tooltips: {callbacks: {label: function(tooltipItem) {return tooltipItem.yLabel;}}}}});var _config = document.getElementById('mySecondClubsChart').getContext('2d');var _config = document.getElementById('mySecondClubsChart').getContext('2d');var _clubsChart = new Chart(_config, {type: 'doughnut',data: {datasets: [{data: [${cppgp100m.toFixed(2)}, 1 - ${cppgp100m.toFixed(2)}],backgroundColor: ['#9f86ff', '#252830'],borderColor: ['#fff', '#252830'],borderAlign: 'inner'}]},options: {responsive:true, cutoutPercentage: 60, maintainAspectRatio: false, title: {display: true,position: 'bottom',fontSize: 20,fontStyle: 'normal',text: '${cppgp100m.toFixed(2)} PPG per €100m squad value',fontColor: '#fff'}, legend: {display: false}, tooltips: {callbacks: {label: function(tooltipItem) {return tooltipItem.yLabel;}}}}});</script>`;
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
          var clubID;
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
            const club = tablesData[0].clubs.find(
              (club) => club.clubId === clubID,
            );
            const clubPointsThisSeason = club.game.points;
            return clubPointsThisSeason;
          };

          const getClubGamesPlayedFromLeagueTable = (tablesData) => {
            const club = tablesData[0].clubs.find(
              (club) => club.clubId === clubID,
            );
            const clubGamesPlayedThisSeason = club.game.totalCount;
            return clubGamesPlayedThisSeason;
          };

          // Show custom spinner while page is loading club data
          $(clubMatchList).html(renderSpinner());

          // Also make a further call to locally-stored .json file
          $.when($.ajax(getClubProfile), $.ajax(getClubPosition)).then(
            // function to handle responses from API calls
            function (responseClubProfile, responseClubPosition) {
              var clubPoints, clubPosition;

              var clubName = responseClubProfile[0].name;
              var clubAbbr = responseClubProfile[0].baseDetails.abbreviation;
              var clubLogo = responseClubProfile[0].crestUrl;

              var squadSize = responseClubProfile[0].squadDetails.squadSize;

              var avgAge =
                responseClubProfile[0].squadDetails.averageAgeDisplay;

              var leagueTables = responseClubPosition[0].tables;

              clubPosition = getClubPositionFromLeagueTable(leagueTables);
              clubPosition += getClubPositionSuffix(clubPosition);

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
                clubPoints /
                clubGamesPlayed.toFixed(2) /
                (squadValue / 100000000);

              // Unhide pill buttons once club data has been loaded
              $("#pills-tab").removeClass("d-none");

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
            },
            // function to handle any errors arising from API calls
            function (errorResponse) {
              if (errorResponse.status === 404) {
              } else if (errorResponse.status === 403) {
              } else {
              }
            },
          );
        });
      };

      // Call function to make API calls to club data endpoints
      getClubInfo();
    };
    const selectClubBoxLink = $("#select-club-box > .dropdown-item");
    selectClubBoxLink.click(function () {
      // Hide pill buttons while page is loading club data
      $("#pills-tab").addClass("d-none");

      dropdownClubz.addClass("d-none");
      dashboardTitles.addClass("d-none");
      $(clubMatchList).html(renderSpinner());
      var chosenClub = this.text;
      var chosenClubAPI = $(this).attr("id");
      showChosenClub(chosenClub, chosenClubAPI);
    });
  });
});
