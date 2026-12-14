$(document).ready(function () {
  const summaryTablesNavLink = document.getElementById(
    "summary-tables-nav-link",
  );
  const summaryTablesTab = document.getElementById("summary-tables-tab");
  const summaryTablesPane = document.getElementById("summary-tables");
  const strikerateTablesNavLink = document.getElementById(
    "strikerate-tables-nav-link",
  );
  const strikerateTablesTab = document.getElementById("strikerate-tables-tab");
  const strikerateTablesPane = document.getElementById("strikerate-tables");
  const strikevalueTablesNavLink = document.getElementById(
    "strikevalue-tables-nav-link",
  );
  const strikevalueTablesTab = document.getElementById(
    "strikevalue-tables-tab",
  );
  const strikevalueTablesPane = document.getElementById("strikevalue-tables");
  const leaderboardBody = document.getElementById("leaderboard-body");
  const leaderboardBodyStrikeRate = document.getElementById(
    "leaderboard-body-strikerate",
  );
  const leaderboardBodyStrikeValue = document.getElementById(
    "leaderboard-body-strikevalue",
  );
  const animateNavToggler = document.getElementById("nav-toggler");
  const navTogglerIcons = document.querySelectorAll(".nav-toggler-icon");

  class tableSettings {
    constructor() {
      this.async = true;
      this.crossDomain = true;
      this.url = "https://transfermarkt9.p.rapidapi.com/api/transfermarkt/v1/";
      this.method = "GET";
      this.headers = {
        "x-rapidapi-key": "750dd332b2msh2ea2cd6530f8ce8p182023jsn0aa726d7814f",
        "x-rapidapi-host": "transfermarkt9.p.rapidapi.com",
      };
    }
  }

  const getTableData = new tableSettings();
  getTableData.url += `competition/table?competition_id=GB1&type=total&season=2026`;

  const getTopScorersData = new tableSettings();
  getTopScorersData.url += `competition/top-scorers?competition_id=GB1&season=2026`;

  // Custom nav toggler icon animation on click - code block adapted from https://www.youtube.com/watch?v=g7v4BB9IMRw

  $(animateNavToggler).click(function () {
    $(navTogglerIcons).toggleClass("active");
    $(animateNavToggler).toggleClass("no-border");
  });

  if (window.location.href.indexOf("#strikerate-tables") > -1) {
    $(summaryTablesTab).removeClass("active");
    $(summaryTablesPane).removeClass("active");
    $(strikevalueTablesTab).removeClass("active");
    $(strikevalueTablesPane).removeClass("active");
    $(strikerateTablesTab).addClass("active");
    $(strikerateTablesPane).addClass("active");
    $("#nav-main a").removeClass("active");
    $("#strikerate-tables-nav-link").addClass("active");
  } else if (window.location.href.indexOf("#strikevalue-tables") > -1) {
    $(summaryTablesTab).removeClass("active");
    $(summaryTablesPane).removeClass("active");
    $(strikerateTablesTab).removeClass("active");
    $(strikerateTablesPane).removeClass("active");
    $(strikevalueTablesTab).addClass("active");
    $(strikevalueTablesPane).addClass("active");
    $("#nav-main a").removeClass("active");
    $("#strikevalue-tables-nav-link").addClass("active");
  } else if (window.location.href.indexOf("#summary-tables") > -1) {
    $(summaryTablesTab).addClass("active");
    $(summaryTablesPane).addClass("active");
    $(strikevalueTablesTab).removeClass("active");
    $(strikevalueTablesPane).removeClass("active");
    $(strikerateTablesTab).removeClass("active");
    $(strikerateTablesPane).removeClass("active");
  } else {
    $(summaryTablesTab).addClass("active");
    $(summaryTablesPane).addClass("active");
    $(strikevalueTablesTab).removeClass("active");
    $(strikevalueTablesPane).removeClass("active");
    $(strikerateTablesTab).removeClass("active");
    $(strikerateTablesPane).removeClass("active");
  }

  $(strikerateTablesNavLink).click(function () {
    $(summaryTablesTab).removeClass("active");
    $(summaryTablesPane).removeClass("active");
    $(strikevalueTablesTab).removeClass("active");
    $(strikevalueTablesPane).removeClass("active");
    $(strikerateTablesTab).addClass("active");
    $(strikerateTablesPane).addClass("active");
  });

  $(strikevalueTablesNavLink).click(function () {
    $(summaryTablesTab).removeClass("active");
    $(summaryTablesPane).removeClass("active");
    $(strikerateTablesTab).removeClass("active");
    $(strikerateTablesPane).removeClass("active");
    $(strikevalueTablesTab).addClass("active");
    $(strikevalueTablesPane).addClass("active");
  });

  $(summaryTablesNavLink).click(function () {
    $(summaryTablesTab).addClass("active");
    $(summaryTablesPane).addClass("active");
    $(strikevalueTablesTab).removeClass("active");
    $(strikevalueTablesPane).removeClass("active");
    $(strikerateTablesTab).removeClass("active");
    $(strikerateTablesPane).removeClass("active");
  });

  $("#nav-main a").click(function () {
    $("#nav-main a").removeClass("active");
    $(this).addClass("active");
    $(navTogglerIcons).toggleClass("active");
    $(animateNavToggler).toggleClass("no-border");
  });

  $(".nav-link-leaderboards-tab").click(function () {
    if (
      $(
        "#custom-switch-summary.custom-switch-label-status .custom-switch-input:checked",
      )
    ) {
      $(
        "#custom-switch-summary.custom-switch-label-status .custom-switch-input",
      ).prop("checked", false);
    }
    if (
      $(
        "#custom-switch-strikerate.custom-switch-label-status .custom-switch-input:checked",
      )
    ) {
      $(
        "#custom-switch-strikerate.custom-switch-label-status .custom-switch-input",
      ).prop("checked", false);
    }
    if (
      $(
        "#custom-switch-strikevalue.custom-switch-label-status .custom-switch-input:checked",
      )
    ) {
      $(
        "#custom-switch-strikevalue.custom-switch-label-status .custom-switch-input",
      ).prop("checked", false);
    }

    leaderboardBody.innerHTML = "";
    leaderboardBodyStrikeRate.innerHTML = "";
    leaderboardBodyStrikeValue.innerHTML = "";
    $("#my-table, #my-second-table, #my-third-table").tablesorter({
      // prevent first column from being sortable - code block adapted from https://stackoverflow.com/questions/437290/exclude-a-column-from-being-sorted-using-jquery-tablesorter
      headers: {
        0: { sorter: false },
        1: { sorter: "last-name" },
        2: { sorter: false },
      }, // apply custom widget - code block adapted from https://stackoverflow.com/questions/437290/exclude-a-column-from-being-sorted-using-jquery-tablesorter
      widgets: ["numbering"],
    });

    setTimeout(() => {
      $("#nav-toggleable-md").removeClass("show");
      $("#nav-toggleable-md").addClass("collapse");
    }, 300);
  });

  $(strikerateTablesTab).click(function () {
    window.location.replace("leaderboards.html#strikerate-tables");
    location.reload();
    setTimeout(() => {
      $("#nav-main a").removeClass("active");
      $(strikerateTablesNavLink).addClass("active");
    }, 300);
  });

  $(strikevalueTablesTab).click(function () {
    window.location.replace("leaderboards.html#strikevalue-tables");
    location.reload();
    setTimeout(() => {
      $("#nav-main a").removeClass("active");
      $(strikevalueTablesNavLink).addClass("active");
    }, 300);
  });

  $(summaryTablesTab).click(function () {
    window.location.replace("leaderboards.html#summary-tables");
    location.reload();
    setTimeout(() => {
      $("#nav-main a").removeClass("active");
      $(summaryTablesNavLink).addClass("active");
    }, 300);
  });

  $.when($.ajax(getTopScorersData), $.get("assets/data/playerdata.json")).then(
    (topScorersData, playerData) => {
      const { players: data } = topScorersData[0];
      const scorers = playerData[0];

      var i, tr, resort;
      for (i = 0; i < data.length; i++) {
        const scorer = scorers.find((s) => s.name === data[i].player.name);

        tr = "<tr>";
        tr +=
          "<td class='pl-1'>" +
          data[i].rank +
          '</td><td class="pr-2">' +
          data[i].player.name +
          `</td><td class='pl-2 pr-2 crest-pane ${data[i].player.club.name.replace(/ /g, "-").replace("&", "and").toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` +
          data[i].goalStatistics.goalsCount +
          '</td><td class="vertical-align-center pl-2 text-center pr-3">' +
          scorer.pens +
          '</td><td class="vertical-align-center text-center pl-1 pr-3">' +
          (data[i].goalStatistics.goalsCount - scorer.pens) +
          "</td></tr>";
        leaderboardBody.innerHTML += tr;

        resort = true;
        $("#my-table").trigger("update", [resort]);
      }

      for (i = 0; i < data.length; i++) {
        const scorer = scorers.find((s) => s.name === data[i].player.name);

        tr = "<tr>";
        tr +=
          "<td class='pl-1'>" +
          data[i].rank +
          '</td><td class="pr-2">' +
          data[i].player.name +
          `</td><td class='pl-2 pr-2 crest-pane ${data[i].player.club.name.replace(/ /g, "-").replace("&", "and").toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` +
          data[i].goalStatistics.goalsCount +
          '</td><td class="vertical-align-center pl-2 text-center pr-3 table-border-left table-backdrop-contrast">' +
          (
            (data[i].goalStatistics.goalsCount /
              data[i].playingTimeStatistics.totalMinutesPlayed) *
            90
          ).toFixed(2) +
          '</td><td class="vertical-align-center text-center pl-1 pr-3 table-backdrop-contrast">' +
          (
            ((data[i].goalStatistics.goalsCount - scorer.pens) /
              data[i].playingTimeStatistics.totalMinutesPlayed) *
            90
          ).toFixed(2) +
          "</td></tr>";
        leaderboardBodyStrikeRate.innerHTML += tr;

        resort = true;
        $("#my-second-table").trigger("update", [resort]);
      }

      for (i = 0; i < data.length; i++) {
        const scorer = scorers.find((s) => s.name === data[i].player.name);

        var valueGoals =
          ((data[i].goalStatistics.goalsCount /
            data[i].playingTimeStatistics.totalMinutesPlayed) *
            90) /
          (data[i].player.marketValue / 10000000);
        var valueGoalsRounded = valueGoals.toFixed(2);
        var valueGoalsMinusPens =
          (((data[i].goalStatistics.goalsCount - scorer.pens) /
            data[i].playingTimeStatistics.totalMinutesPlayed) *
            90) /
          (data[i].player.marketValue / 10000000);
        var valueGoalsMinusPensRounded = valueGoalsMinusPens.toFixed(2);

        tr = "<tr>";
        tr +=
          "<td class='pl-1'>" +
          data[i].rank +
          '</td><td class="pr-2">' +
          data[i].player.name +
          `</td><td class='pl-2 pr-2 crest-pane ${data[i].player.club.name.replace(/ /g, "-").replace("&", "and").toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` +
          data[i].goalStatistics.goalsCount +
          '</td><td class="vertical-align-center pl-2 text-center pr-3 table-border-left table-backdrop-contrast">' +
          valueGoalsRounded +
          '</td><td class="vertical-align-center text-center pl-1 pr-3 table-backdrop-contrast">' +
          valueGoalsMinusPensRounded +
          "</td></tr>";

        leaderboardBodyStrikeValue.innerHTML += tr;
        resort = true;
        $("#my-third-table").trigger("update", [resort]);
      }

      // JS function and event listener to detect when custom switch gets pressed

      function confirmCheck() {
        if (this.checked) {
          $.when($.ajax(getTableData), $.get("assets/data/clubdata.json")).then(
            (tableData, clubsData) => {
              const { tables } = tableData[0];
              const table = tables[0];
              const { clubs } = table;

              var i, tr, resort;

              leaderboardBody.innerHTML = "";
              for (i = 0; i < clubs.length; i++) {
                tr = "<tr>";
                tr +=
                  "<td class='pl-1'>" +
                  clubs[i].ranking.current +
                  "</td><td class='pr-2'>" +
                  clubs[i].club.name.replace(/^(AFC )|( AFC)$|( FC)$/g, "") +
                  `</td><td class='pl-2 pr-2 crest-pane ${clubs[i].club.name.replace(/ /g, "-").replace("&", "and").toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` +
                  clubs[i].game.points +
                  '</td><td class="vertical-align-center pl-2 text-center pr-3">' +
                  (clubs[i].game.points / clubs[i].game.totalCount).toFixed(2) +
                  '</td><td class="vertical-align-center text-center pl-1 pr-3">' +
                  (
                    clubs[i].game.points /
                    clubs[i].game.totalCount /
                    (clubs[i].club.marketValue / 100000000).toFixed(2)
                  ).toFixed(2) +
                  "</td></tr>";
                leaderboardBody.innerHTML += tr;

                resort = true;
                $("#my-table").trigger("update", [resort]);

                $("#my-table th").removeClass("headerSortDown");
                $("#my-table th").removeClass("headerSortUp");
                $("#my-table th:eq(3)").addClass("headerSortUp");

                $("#my-table").tablesorter({
                  headers: { 1: { sorter: "text" } },
                  widgets: ["numbering"],
                });
              }

              leaderboardBodyStrikeRate.innerHTML = "";
              for (i = 0; i < clubs.length; i++) {
                const club = clubsData[0].find((club) =>
                  clubs[i].club.name.includes(club.clubname),
                );
                const { pens } = club;
                tr = "<tr>";
                tr +=
                  "<td class='pl-1'>" +
                  clubs[i].ranking.current +
                  "</td><td class='pr-2'>" +
                  clubs[i].club.name.replace(/^(AFC )|( AFC)$|( FC)$/g, "") +
                  `</td><td class='pl-2 pr-2 crest-pane ${clubs[i].club.name.replace(/ /g, "-").replace("&", "and").toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` +
                  clubs[i].game.points +
                  '</td><td class="vertical-align-center pl-2 text-center pr-3 table-border-left table-backdrop-contrast">' +
                  (clubs[i].goal.totalCount / clubs[i].game.totalCount).toFixed(
                    2,
                  ) +
                  '</td><td class="vertical-align-center text-center pl-1 pr-3 table-backdrop-contrast">' +
                  (
                    (clubs[i].goal.totalCount - pens) /
                    clubs[i].game.totalCount
                  ).toFixed(2) +
                  "</td></tr>";
                leaderboardBodyStrikeRate.innerHTML += tr;

                resort = true;
                $("#my-second-table").trigger("update", [resort]);

                $("#my-second-table th").removeClass("headerSortDown");
                $("#my-second-table th").removeClass("headerSortUp");
                $("#my-second-table th:eq(3)").addClass("headerSortUp");

                $("#my-second-table").tablesorter({
                  headers: { 1: { sorter: "text" } },
                  widgets: ["numbering"],
                });
              }

              leaderboardBodyStrikeValue.innerHTML = "";
              for (i = 0; i < clubs.length; i++) {
                const club = clubsData[0].find((club) =>
                  clubs[i].club.name.includes(club.clubname),
                );
                const { pens } = club;
                var valueGoalsClub =
                  clubs[i].goal.totalCount /
                  clubs[i].game.totalCount /
                  (clubs[i].club.marketValue / 100000000);
                var valueGoalsClubRounded = valueGoalsClub.toFixed(2);
                var valueGoalsMinusPensClub =
                  (clubs[i].goal.totalCount - pens) /
                  clubs[i].game.totalCount /
                  (clubs[i].club.marketValue / 100000000);
                var valueGoalsMinusPensClubRounded =
                  valueGoalsMinusPensClub.toFixed(2);

                $("#perPane").text("Per €100m squad value");
                tr = "<tr>";
                tr +=
                  "<td class='pl-1'>" +
                  clubs[i].ranking.current +
                  "</td><td class='pr-2'>" +
                  clubs[i].club.name.replace(/^(AFC )|( AFC)$|( FC)$/g, "") +
                  `</td><td class='pl-2 pr-2 crest-pane ${clubs[i].club.name.replace(/ /g, "-").replace("&", "and").toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` +
                  clubs[i].game.points +
                  '</td><td class="vertical-align-center pl-2 text-center pr-3 table-border-left table-backdrop-contrast">' +
                  valueGoalsClubRounded +
                  '</td><td class="vertical-align-center text-center pl-1 pr-3 table-backdrop-contrast">' +
                  valueGoalsMinusPensClubRounded +
                  "</td></tr>";
                leaderboardBodyStrikeValue.innerHTML += tr;

                resort = true;
                $("#my-third-table").trigger("update", [resort]);

                $("#my-third-table th").removeClass("headerSortDown");
                $("#my-third-table th").removeClass("headerSortUp");
                $("#my-third-table th:eq(3)").addClass("headerSortUp");

                $("#my-third-table").tablesorter({
                  headers: { 1: { sorter: "text" } },
                  widgets: ["numbering"],
                });
              }

              $(".sorter-last-name").removeClass("sorter-last-name");
              $(".column-name").addClass("sorter-text");
            },
          );
          $(".column-goals-or-points").html(
            'Points <span class="d-none d-md-inline"><br>total</span>',
          );
          $(".column-pens-or-ppg").html(
            '<span class="d-md-none">PPG</span><span class="d-none d-md-inline">Points per<br /> game</span><span class="d-none d-md-inline"><br class="d-lg-none"/> (PPG)</span>',
          );
          $(".column-goals-minus-pens-or-ppg-per-100m").html(
            'PPG<br /> per<br class="d-lg-none"> €100m',
          );
        } else {
          location.reload();
          $(".column-name").addClass("sorter-last-name");
        }
      }

      $(
        "#custom-switch-input, #custom-switch-input-strikerate, #custom-switch-input-strikevalue",
      ).on("change", confirmCheck);

      return false;
    },
  );
  // add custom numbering widget - code block adapted from https://stackoverflow.com/questions/437290/exclude-a-column-from-being-sorted-using-jquery-tablesorter
  $.tablesorter.addWidget({
    id: "numbering",
    format: function (table) {
      $("tr:visible", table.tBodies[0]).each(function (i) {
        $(this)
          .find("td")
          .eq(0)
          .text(i + 1);
      });
    },
  });
  // add custom parser to sort scorers by surname instead of by first name - code block adapted from https://mottie.github.io/tablesorter/docs/example-parsers.html & https://stackoverflow.com/questions/38209618/tablesorter-sort-by-last-name-ignore-middle-preffered-name
  $.tablesorter.addParser({
    id: "last-name",
    is: function () {
      return false;
    },
    format: function (str) {
      var parts = (str || "").split(/\s+/),
        last = parts.pop();
      parts.unshift(last);
      return parts.join(" ");
    },
    // set type, either numeric or text
    type: "text",
  });

  // call the tablesorter plugin

  setTimeout(function () {
    $("#my-table, #my-second-table, #my-third-table").tablesorter({
      // Sort on the fourth column,
      // in ascending order
      sortList: [[3, 1]],
      // prevent first column from being sortable - code block adapted from https://stackoverflow.com/questions/437290/exclude-a-column-from-being-sorted-using-jquery-tablesorter
      headers: {
        0: { sorter: false },
        1: { sorter: "last-name" },
        2: { sorter: false },
      },
      // apply custom widget - code block adapted from https://stackoverflow.com/questions/437290/exclude-a-column-from-being-sorted-using-jquery-tablesorter
      widgets: ["numbering"],
    });
  }, 300);
  return false;
});
