var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'สถานที่ท้องเที่ยวอ่างทอง',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> สถานที่ท้องเที่ยวอ่างทอง'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr__1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr__1];
lyr__1.set('fieldAliases', {'fid': 'fid', 'สถานที่ท่องเที่ยว': 'สถานที่ท่องเที่ยว', 'อำเภอ': 'อำเภอ', 'ที่ตั้ง': 'ที่ตั้ง', 'ละติจูด': 'ละติจูด', 'ลองจิจูด': 'ลองจิจูด', 'เจ้าของข้อมูล': 'เจ้าของข้อมูล', });
lyr__1.set('fieldImages', {'fid': 'TextEdit', 'สถานที่ท่องเที่ยว': 'TextEdit', 'อำเภอ': 'TextEdit', 'ที่ตั้ง': 'TextEdit', 'ละติจูด': 'TextEdit', 'ลองจิจูด': 'TextEdit', 'เจ้าของข้อมูล': 'TextEdit', });
lyr__1.set('fieldLabels', {'fid': 'inline label - always visible', 'สถานที่ท่องเที่ยว': 'inline label - always visible', 'อำเภอ': 'inline label - visible with data', 'ที่ตั้ง': 'hidden field', 'ละติจูด': 'header label - always visible', 'ลองจิจูด': 'header label - visible with data', 'เจ้าของข้อมูล': 'inline label - always visible', });
lyr__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});