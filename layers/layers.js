ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([80.505236, 16.462049, 80.512017, 16.467288]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_srm_ap_1 = new ol.format.GeoJSON();
var features_srm_ap_1 = format_srm_ap_1.readFeatures(json_srm_ap_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_srm_ap_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_srm_ap_1.addFeatures(features_srm_ap_1);
var lyr_srm_ap_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_srm_ap_1, 
                style: style_srm_ap_1,
                popuplayertitle: 'srm_ap',
                interactive: true,
                title: '<img src="styles/legend/srm_ap_1.png" /> srm_ap'
            });

lyr_OSMStandard_0.setVisible(true);lyr_srm_ap_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_srm_ap_1];
lyr_srm_ap_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_srm_ap_1.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_srm_ap_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_srm_ap_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});