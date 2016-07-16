var data = [], 
    mapNode = document.getElementById('map'),
    gplayLink = 'https://play.google.com/store/apps/details?id=com.nianticlabs.pokemongo';

function updateChart(chart, mapData, options) {
    chart.draw(mapData, options);
}

function showError() {
    mapNode.innerHTML = '<mark>Something goes wrong. Try to reload page!</mark>';
}

function drawMap(data) {
    var mapData = google.visualization.arrayToDataTable(data),
        options = {
            dataMode: 'regions',
            defaultColor: '#3164b1'
        },
        chart = new google.visualization.GeoChart(mapNode);

    updateChart(chart, mapData, options);

    window.onresize = function() {
        updateChart(chart, mapData, options);
    }
}

function init() {
    var request = new XMLHttpRequest();

    request.open('GET', 'data/data.json', true);

    request.onreadystatechange = function() {
        if (request.readyState == 4) {
            if (request.status == 200) {
                data = JSON.parse(request.responseText);
                
                var mapData = [['Country']];

                mapData = mapData.concat(data.map(function(cur) {
                    return [cur.country];
                }));

                google.load('visualization', '1', {
                    packages: ['geochart'],
                    callback: function() {
                        drawMap(mapData);        
                    } 
                });
            } else {
                showError();
            }
        }
    }

    request.send();
}

init();