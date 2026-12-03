$(document).ready(function() {

    const summaryTablesNavLink = document.getElementById('summary-tables-nav-link');
    const summaryTablesTab = document.getElementById('summary-tables-tab');
    const summaryTablesPane = document.getElementById('summary-tables');
    const strikerateTablesNavLink = document.getElementById('strikerate-tables-nav-link');
    const strikerateTablesTab = document.getElementById('strikerate-tables-tab');
    const strikerateTablesPane = document.getElementById('strikerate-tables');
    const strikevalueTablesNavLink = document.getElementById('strikevalue-tables-nav-link');
    const strikevalueTablesTab = document.getElementById('strikevalue-tables-tab');
    const strikevalueTablesPane = document.getElementById('strikevalue-tables');
    const leaderboardBody = document.getElementById('leaderboard-body');
    const leaderboardBodyStrikeRate = document.getElementById('leaderboard-body-strikerate');
    const leaderboardBodyStrikeValue = document.getElementById('leaderboard-body-strikevalue');
    const animateNavToggler = document.getElementById('nav-toggler');
    const navTogglerIcons = document.querySelectorAll('.nav-toggler-icon');

    // Custom nav toggler icon animation on click - code block adapted from https://www.youtube.com/watch?v=g7v4BB9IMRw

    $(animateNavToggler).click(function() {
        $(navTogglerIcons).toggleClass('active');
        $(animateNavToggler).toggleClass('no-border');
    });

    if (window.location.href.indexOf("#strikerate-tables") > -1) {
        $(summaryTablesTab).removeClass('active');
        $(summaryTablesPane).removeClass('active');
        $(strikevalueTablesTab).removeClass('active');
        $(strikevalueTablesPane).removeClass('active');
        $(strikerateTablesTab).addClass('active');
        $(strikerateTablesPane).addClass('active');
        $('#nav-main a').removeClass('active');
        $('#strikerate-tables-nav-link').addClass('active');
    } else if (window.location.href.indexOf("#strikevalue-tables") > -1) {
        $(summaryTablesTab).removeClass('active');
        $(summaryTablesPane).removeClass('active');
        $(strikerateTablesTab).removeClass('active');
        $(strikerateTablesPane).removeClass('active');
        $(strikevalueTablesTab).addClass('active');
        $(strikevalueTablesPane).addClass('active');
        $('#nav-main a').removeClass('active');
        $('#strikevalue-tables-nav-link').addClass('active');
    } else if (window.location.href.indexOf("#summary-tables") > -1) {
        $(summaryTablesTab).addClass('active');
        $(summaryTablesPane).addClass('active');
        $(strikevalueTablesTab).removeClass('active');
        $(strikevalueTablesPane).removeClass('active');
        $(strikerateTablesTab).removeClass('active');
        $(strikerateTablesPane).removeClass('active');
    } else {
        $(summaryTablesTab).addClass('active');
        $(summaryTablesPane).addClass('active');
        $(strikevalueTablesTab).removeClass('active');
        $(strikevalueTablesPane).removeClass('active');
        $(strikerateTablesTab).removeClass('active');
        $(strikerateTablesPane).removeClass('active');
    }

    $(strikerateTablesNavLink).click(function() {
        $(summaryTablesTab).removeClass('active');
        $(summaryTablesPane).removeClass('active');
        $(strikevalueTablesTab).removeClass('active');
        $(strikevalueTablesPane).removeClass('active');
        $(strikerateTablesTab).addClass('active');
        $(strikerateTablesPane).addClass('active');
    });

    $(strikevalueTablesNavLink).click(function() {
        $(summaryTablesTab).removeClass('active');
        $(summaryTablesPane).removeClass('active');
        $(strikerateTablesTab).removeClass('active');
        $(strikerateTablesPane).removeClass('active');
        $(strikevalueTablesTab).addClass('active');
        $(strikevalueTablesPane).addClass('active');
    });

    $(summaryTablesNavLink).click(function() {
        $(summaryTablesTab).addClass('active');
        $(summaryTablesPane).addClass('active');
        $(strikevalueTablesTab).removeClass('active');
        $(strikevalueTablesPane).removeClass('active');
        $(strikerateTablesTab).removeClass('active');
        $(strikerateTablesPane).removeClass('active');
    });

    $('#nav-main a').click(function() {
        $('#nav-main a').removeClass('active');
        $(this).addClass('active');
        $(navTogglerIcons).toggleClass('active');
        $(animateNavToggler).toggleClass('no-border');
    });

    $('.nav-link-leaderboards-tab').click(function() {
        if ($('#custom-switch-summary.custom-switch-label-status .custom-switch-input:checked')) {
            $('#custom-switch-summary.custom-switch-label-status .custom-switch-input').prop("checked", false);
        }
        if ($('#custom-switch-strikerate.custom-switch-label-status .custom-switch-input:checked')) {
            $('#custom-switch-strikerate.custom-switch-label-status .custom-switch-input').prop("checked", false);
        }
        if ($('#custom-switch-strikevalue.custom-switch-label-status .custom-switch-input:checked')) {
            $('#custom-switch-strikevalue.custom-switch-label-status .custom-switch-input').prop("checked", false);
        }

        leaderboardBody.innerHTML = '';
        leaderboardBodyStrikeRate.innerHTML = '';
        leaderboardBodyStrikeValue.innerHTML = '';
        $.get("assets/data/playerdata.json", function(data) {
            var i, tr, resort;
            for (i = 0; i < data.length; i++) {
                tr = "<tr>";
                tr += "<td class='pl-1'>" + data[i].strikeRank + '</td><td class="pr-2">' + data[i].fullname + `</td><td class='pl-2 pr-2 crest-pane ${data[i].club.replace(/ /g, '-').replace('&', 'and').toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` + data[i].goals + '</td><td class="vertical-align-center pl-2 text-center pr-3">' + data[i].pens + '</td><td class="vertical-align-center text-center pl-1 pr-3">' + data[i].goalsMinusPens + '</td></tr>';
                leaderboardBody.innerHTML += tr;

                resort = true;
                $("#my-table").trigger('update', [resort]);
            }
            for (i = 0; i < data.length; i++) {
                tr = "<tr>";
                tr += "<td class='pl-1'>" + data[i].strikeRank + '</td><td class="pr-2">' + data[i].fullname + `</td><td class='pl-2 pr-2 crest-pane ${data[i].club.replace(/ /g, '-').replace('&', 'and').toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` + data[i].goals + '</td><td class="vertical-align-center pl-2 text-center pr-3 table-border-left table-backdrop-contrast">' + data[i].goalsPer90 + '</td><td class="vertical-align-center text-center pl-1 pr-3 table-backdrop-contrast">' + data[i].goalsMinusPensPer90 + '</td></tr>';
                leaderboardBodyStrikeRate.innerHTML += tr;

                resort = true;
                $("#my-second-table").trigger('update', [resort]);
            }
            for (i = 0; i < data.length; i++) {
                tr = "<tr>";
                tr += "<td class='pl-1'>" + data[i].strikeRank + '</td><td class="pr-2">' + data[i].fullname + `</td><td class='pl-2 pr-2 crest-pane ${data[i].club.replace(/ /g, '-').replace('&', 'and').toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` + data[i].goals + '</td><td class="vertical-align-center pl-2 text-center pr-3 table-border-left table-backdrop-contrast"></td><td class="vertical-align-center text-center pl-1 pr-3 table-backdrop-contrast"></td></tr>';
                leaderboardBodyStrikeValue.innerHTML += tr;

                resort = true;
                $("#my-third-table").trigger('update', [resort]);
            }
        });
        $("#my-table, #my-second-table, #my-third-table").tablesorter({
            // prevent first column from being sortable - code block adapted from https://stackoverflow.com/questions/437290/exclude-a-column-from-being-sorted-using-jquery-tablesorter
            headers: {
                0: { sorter: false },
                1: { sorter: 'last-name' },
                2: { sorter: false }
            }, // apply custom widget - code block adapted from https://stackoverflow.com/questions/437290/exclude-a-column-from-being-sorted-using-jquery-tablesorter
            widgets: ['numbering']
        });

        setTimeout(() => {
            $('#nav-toggleable-md').removeClass('show');
            $('#nav-toggleable-md').addClass('collapse');
        }, 300);
    });

    $(strikerateTablesTab).click(function() {
        window.location.replace('leaderboards.html#strikerate-tables');
        location.reload();
        setTimeout(() => {
            $('#nav-main a').removeClass('active');
            $(strikerateTablesNavLink).addClass('active');
        }, 300);
    });

    $(strikevalueTablesTab).click(function() {
        window.location.replace('leaderboards.html#strikevalue-tables');
        location.reload();
        setTimeout(() => {
            $('#nav-main a').removeClass('active');
            $(strikevalueTablesNavLink).addClass('active');
        }, 300);
    });

    $(summaryTablesTab).click(function() {
        window.location.replace('leaderboards.html#summary-tables');
        location.reload();
        setTimeout(() => {
            $('#nav-main a').removeClass('active');
            $(summaryTablesNavLink).addClass('active');
        }, 300);
    });

    $.get("assets/data/playerdata.json", function(data) {
        var i, tr, resort;
        for (i = 0; i < data.length; i++) {
            tr = "<tr>";
            tr += "<td class='pl-1'>" + data[i].strikeRank + '</td><td class="pr-2">' + data[i].fullname + `</td><td class='pl-2 pr-2 crest-pane ${data[i].club.replace(/ /g, '-').replace('&', 'and').toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` + data[i].goals + '</td><td class="vertical-align-center pl-2 text-center pr-3">' + data[i].pens + '</td><td class="vertical-align-center text-center pl-1 pr-3">' + data[i].goalsMinusPens + '</td></tr>';
            leaderboardBody.innerHTML += tr;

            resort = true;
            $("#my-table").trigger('update', [resort]);
        }

        for (i = 0; i < data.length; i++) {
            tr = "<tr>";
            tr += "<td class='pl-1'>" + data[i].strikeRank + '</td><td class="pr-2">' + data[i].fullname + `</td><td class='pl-2 pr-2 crest-pane ${data[i].club.replace(/ /g, '-').replace('&', 'and').toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` + data[i].goals + '</td><td class="vertical-align-center pl-2 text-center pr-3 table-border-left table-backdrop-contrast">' + data[i].goalsPer90 + '</td><td class="vertical-align-center text-center pl-1 pr-3 table-backdrop-contrast">' + data[i].goalsMinusPensPer90 + '</td></tr>';
            leaderboardBodyStrikeRate.innerHTML += tr;

            resort = true;
            $("#my-second-table").trigger('update', [resort]);
        }

        for (i = 0; i < data.length; i++) {
            var valueGoals = data[i].goals / data[i].value;
            var valueGoalsRounded = valueGoals.toFixed(2);
            var valueGoalsMinusPens = data[i].goalsMinusPens / data[i].value;
            var valueGoalsMinusPensRounded = valueGoalsMinusPens.toFixed(2);

            tr = "<tr>";
            tr += "<td class='pl-1'>" + data[i].strikeRank + '</td><td class="pr-2">' + data[i].fullname + `</td><td class='pl-2 pr-2 crest-pane ${data[i].club.replace(/ /g, '-').replace('&', 'and').toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` + data[i].goals + '</td><td class="vertical-align-center pl-2 text-center pr-3 table-border-left table-backdrop-contrast">' + valueGoalsRounded + '</td><td class="vertical-align-center text-center pl-1 pr-3 table-backdrop-contrast">' + valueGoalsMinusPensRounded + '</td></tr>';

            leaderboardBodyStrikeValue.innerHTML += tr;
            resort = true;
            $("#my-third-table").trigger('update', [resort]);
        }

        // JS function and event listener to detect when custom switch gets pressed

        function confirmCheck() {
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

            const getClubProfile = new clubSettings();
            getClubProfile.url += `club/details?club_id=399`;

            if (this.checked) {
                $.get("assets/data/clubdata.json", function(clubdata) {
                    var i, tr, resort;
                    leaderboardBody.innerHTML = '';
                    for (i = 0; i < clubdata.length; i++) {
                        tr = "<tr>";
                        tr += "<td class='pl-1'>" + clubdata[i].clubStrikeRank + "</td><td class='pr-2'>" + clubdata[i].clubname + `</td><td class='pl-2 pr-2 crest-pane ${clubdata[i].clubname.replace(/ /g, '-').replace('&', 'and').toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` + clubdata[i].points + '</td><td class="vertical-align-center pl-2 text-center pr-3">' + clubdata[i].pointsPerGame + '</td><td class="vertical-align-center text-center pl-1 pr-3">' + clubdata[i].pointsPerGamePer100m + '</td></tr>';
                        leaderboardBody.innerHTML += tr;

                        resort = true;
                        $("#my-table").trigger('update', [resort]);

                        $('#my-table th').removeClass('headerSortDown');
                        $('#my-table th').removeClass('headerSortUp');
                        $('#my-table th:eq(3)').addClass('headerSortUp');


                        $("#my-table").tablesorter({
                            headers: { 1: { sorter: "text" } },
                            widgets: ['numbering']
                        });

                    }

                    leaderboardBodyStrikeRate.innerHTML = '';
                    for (i = 0; i < clubdata.length; i++) {
                        tr = "<tr>";
                        tr += "<td class='pl-1'>" + clubdata[i].clubStrikeRank + "</td><td class='pr-2'>" + clubdata[i].clubname + `</td><td class='pl-2 pr-2 crest-pane ${clubdata[i].clubname.replace(/ /g, '-').replace('&', 'and').toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` + clubdata[i].points + '</td><td class="vertical-align-center pl-2 text-center pr-3 table-border-left table-backdrop-contrast">' + clubdata[i].goalsPer90 + '</td><td class="vertical-align-center text-center pl-1 pr-3 table-backdrop-contrast">' + clubdata[i].goalsMinusPensPer90 + '</td></tr>';
                        leaderboardBodyStrikeRate.innerHTML += tr;

                        resort = true;
                        $("#my-second-table").trigger('update', [resort]);

                        $('#my-second-table th').removeClass('headerSortDown');
                        $('#my-second-table th').removeClass('headerSortUp');
                        $('#my-second-table th:eq(3)').addClass('headerSortUp');

                        $("#my-second-table").tablesorter({
                            headers: { 1: { sorter: "text" } },
                            widgets: ['numbering']
                        });
                    }

                    leaderboardBodyStrikeValue.innerHTML = '';
                    for (i = 0; i < clubdata.length; i++) {
                        var valueGoalsClub = clubdata[i].goals / clubdata[i].squadvalue;
                        var valueGoalsClubRounded = valueGoalsClub.toFixed(2);
                        var valueGoalsMinusPensClub = clubdata[i].goalsMinusPens / clubdata[i].squadvalue;
                        var valueGoalsMinusPensClubRounded = valueGoalsMinusPensClub.toFixed(2);

                        $('#perPane').text('Per €100m');
                        tr = "<tr>";
                        tr += "<td class='pl-1'>" + clubdata[i].clubStrikeRank + "</td><td class='pr-2'>" + clubdata[i].clubname + `</td><td class='pl-2 pr-2 crest-pane ${clubdata[i].clubname.replace(/ /g, '-').replace('&', 'and').toLowerCase()}-crest-pane'></td><td class='pl-1 text-center pr-3 vertical-align-center'>` + clubdata[i].points + '</td><td class="vertical-align-center pl-2 text-center pr-3 table-border-left table-backdrop-contrast">' + valueGoalsClubRounded + '</td><td class="vertical-align-center text-center pl-1 pr-3 table-backdrop-contrast">' + valueGoalsMinusPensClubRounded + '</td></tr>';
                        leaderboardBodyStrikeValue.innerHTML += tr;

                        resort = true;
                        $("#my-third-table").trigger('update', [resort]);

                        $('#my-third-table th').removeClass('headerSortDown');
                        $('#my-third-table th').removeClass('headerSortUp');
                        $('#my-third-table th:eq(3)').addClass('headerSortUp');


                        $("#my-third-table").tablesorter({
                            headers: { 1: { sorter: "text" } },
                            widgets: ['numbering']
                        });
                    }

                    $('.sorter-last-name').removeClass('sorter-last-name');
                    $('.column-name').addClass('sorter-text');
                });
                $.ajax(getClubProfile).done(foo => console.log(foo));
                $('.column-goals-or-points').html('Points <span class="d-none d-md-inline"><br>total</span>');
                $('.column-pens-or-ppg').html('<span class="d-md-none">PPG</span><span class="d-none d-md-inline">Points per<br> game</span>');
                $('.column-goals-minus-pens-or-ppg-per-100m').html('<span class="d-md-none">PPG</span><span class="d-none d-md-inline">Points per</span><br class="d-xl-none"> game per<br class="d-xl-none"> €100m');
            } else {
                location.reload();
                $('.column-name').addClass('sorter-last-name');
            }
        }

        $('#custom-switch-input, #custom-switch-input-strikerate, #custom-switch-input-strikevalue').on('change', confirmCheck);

        return false;

    });
    // add custom numbering widget - code block adapted from https://stackoverflow.com/questions/437290/exclude-a-column-from-being-sorted-using-jquery-tablesorter
    $.tablesorter.addWidget({
        id: "numbering",
        format: function(table) {

            $("tr:visible", table.tBodies[0]).each(function(i) {
                $(this).find('td').eq(0).text(i + 1);
            });
        }
    });
    // add custom parser to sort scorers by surname instead of by first name - code block adapted from https://mottie.github.io/tablesorter/docs/example-parsers.html & https://stackoverflow.com/questions/38209618/tablesorter-sort-by-last-name-ignore-middle-preffered-name
    $.tablesorter.addParser({
        id: 'last-name',
        is: function() {
            return false;
        },
        format: function(str) {
            var parts = (str || '').split(/\s+/),
                last = parts.pop();
            parts.unshift(last);
            return parts.join(' ');
        },
        // set type, either numeric or text
        type: 'text'
    });

    // call the tablesorter plugin

    setTimeout(function() {
        $("#my-table, #my-second-table, #my-third-table").tablesorter({
            // Sort on the fourth column,
            // in ascending order
            sortList: [
                [3, 1]
            ],
            // prevent first column from being sortable - code block adapted from https://stackoverflow.com/questions/437290/exclude-a-column-from-being-sorted-using-jquery-tablesorter
            headers: {
                0: { sorter: false },
                1: { sorter: 'last-name' },
                2: { sorter: false }
            },
            // apply custom widget - code block adapted from https://stackoverflow.com/questions/437290/exclude-a-column-from-being-sorted-using-jquery-tablesorter
            widgets: ['numbering']
        });
    }, 300);
    return false;
});