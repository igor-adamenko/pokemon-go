var mapNode = document.getElementById('map');

function createChart(mapData, options, delay) { 
    setTimeout(function() {
        mapNode.innerHTML = ''; 
        new google.visualization.GeoChart(mapNode).draw(mapData, options);
    }, delay ? 100 : 0);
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
        event = 'onorientationchange' in window ? 'orientationchange' : 'resize';

    createChart(mapData, options);

    window.addEventListener(event, function() {
        createChart(mapData, options, event == 'orientationchange');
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