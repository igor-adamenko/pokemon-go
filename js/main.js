var mapNode = document.getElementById('map');

function createChart(mapData, options) { 
    mapNode.innerHTML = ''; 
    new google.visualization.GeoChart(mapNode).draw(mapData, options);
}

function showError() {
    mapNode.innerHTML = '<mark>Something goes wrong. Try to reload page!</mark>';
}

function drawMap(data) {
    var mapData = google.visualization.arrayToDataTable(data),
        options = {
            dataMode: 'regions',
            defaultColor: '#3164b1'
        };

    createChart(mapData, options);

    ['resize', 'orientationchange'].forEach(function(e) {
        window.addEventListener(e, function() {
            createChart(mapData, options);
        });
    });
}

function init() {
    var request = new XMLHttpRequest();

    request.open('GET', 'data/data.json', true);

    request.onreadystatechange = function() {
        if (request.readyState == 4) {
            if (request.status == 200) {
                var json = JSON.parse(request.responseText),
                    data = [['Country']].concat(json.map(function(cur) {
                        return [cur];
                    }));
                
                google.load('visualization', '1', {
                    packages: ['geochart'],
                    callback: function() {
                        drawMap(data);        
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