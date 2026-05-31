ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([682747.560329, 9187656.528720, 699581.639365, 9198357.077872]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1 = new ol.format.GeoJSON();
var features_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1 = format_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1.readFeatures(json_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1.addFeatures(features_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1);
var lyr_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1, 
                style: style_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1,
                popuplayertitle: 'Praktikum 12 - WebGIS-20260518T021604Z-3-001 — Praktikum 12 - WebGIS/aksesibilitas_univ.gpkg',
                interactive: true,
    title: 'Praktikum 12 - WebGIS-20260518T021604Z-3-001 — Praktikum 12 - WebGIS/aksesibilitas_univ.gpkg<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1_1.png" /> 2,4km (30 menit)<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1_2.png" /> <br />' });
var format_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2 = new ol.format.GeoJSON();
var features_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2 = format_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2.readFeatures(json_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2.addFeatures(features_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2);
var lyr_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2, 
                style: style_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2,
                popuplayertitle: 'Praktikum 12 - WebGIS-20260518T021604Z-3-001 — Praktikum 12 - WebGIS/univ_surabaya.gpkg',
                interactive: true,
    title: 'Praktikum 12 - WebGIS-20260518T021604Z-3-001 — Praktikum 12 - WebGIS/univ_surabaya.gpkg<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2_3.png" /> UNAIR A<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2_4.png" /> UNAIR B<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2_5.png" /> UNAIR C<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2_8.png" /> UPNV Jatim<br />\
    <img src="styles/legend/Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2_9.png" /> <br />' });
var format_PTNDISURABAYA_3 = new ol.format.GeoJSON();
var features_PTNDISURABAYA_3 = format_PTNDISURABAYA_3.readFeatures(json_PTNDISURABAYA_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_PTNDISURABAYA_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNDISURABAYA_3.addFeatures(features_PTNDISURABAYA_3);
var lyr_PTNDISURABAYA_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNDISURABAYA_3, 
                style: style_PTNDISURABAYA_3,
                popuplayertitle: 'PTN DI SURABAYA',
                interactive: true,
    title: 'PTN DI SURABAYA<br />\
    <img src="styles/legend/PTNDISURABAYA_3_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTNDISURABAYA_3_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTNDISURABAYA_3_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNDISURABAYA_3_3.png" /> UNAIR A<br />\
    <img src="styles/legend/PTNDISURABAYA_3_4.png" /> UNAIR B<br />\
    <img src="styles/legend/PTNDISURABAYA_3_5.png" /> UNAIR C<br />\
    <img src="styles/legend/PTNDISURABAYA_3_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTNDISURABAYA_3_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTNDISURABAYA_3_8.png" /> UPNV Jatim<br />\
    <img src="styles/legend/PTNDISURABAYA_3_9.png" /> <br />' });
var format_ptndisurabayaattributetableptn_di_surabaya_4 = new ol.format.GeoJSON();
var features_ptndisurabayaattributetableptn_di_surabaya_4 = format_ptndisurabayaattributetableptn_di_surabaya_4.readFeatures(json_ptndisurabayaattributetableptn_di_surabaya_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_ptndisurabayaattributetableptn_di_surabaya_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ptndisurabayaattributetableptn_di_surabaya_4.addFeatures(features_ptndisurabayaattributetableptn_di_surabaya_4);
var lyr_ptndisurabayaattributetableptn_di_surabaya_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ptndisurabayaattributetableptn_di_surabaya_4, 
                style: style_ptndisurabayaattributetableptn_di_surabaya_4,
                popuplayertitle: 'ptn di surabaya attribute table — ptn_di_surabaya',
                interactive: true,
    title: 'ptn di surabaya attribute table — ptn_di_surabaya<br />\
    <img src="styles/legend/ptndisurabayaattributetableptn_di_surabaya_4_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/ptndisurabayaattributetableptn_di_surabaya_4_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/ptndisurabayaattributetableptn_di_surabaya_4_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/ptndisurabayaattributetableptn_di_surabaya_4_3.png" /> UNAIR A<br />\
    <img src="styles/legend/ptndisurabayaattributetableptn_di_surabaya_4_4.png" /> UNAIR B<br />\
    <img src="styles/legend/ptndisurabayaattributetableptn_di_surabaya_4_5.png" /> UNAIR C<br />\
    <img src="styles/legend/ptndisurabayaattributetableptn_di_surabaya_4_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/ptndisurabayaattributetableptn_di_surabaya_4_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/ptndisurabayaattributetableptn_di_surabaya_4_8.png" /> UPNV Jatim<br />\
    <img src="styles/legend/ptndisurabayaattributetableptn_di_surabaya_4_9.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1.setVisible(true);lyr_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2.setVisible(true);lyr_PTNDISURABAYA_3.setVisible(true);lyr_ptndisurabayaattributetableptn_di_surabaya_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1,lyr_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2,lyr_PTNDISURABAYA_3,lyr_ptndisurabayaattributetableptn_di_surabaya_4];
lyr_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Deskripsi Univ_QS WUR': 'Deskripsi Univ_QS WUR', 'Deskripsi Univ_Didirikan': 'Deskripsi Univ_Didirikan', 'Deskripsi Univ_Fakultas': 'Deskripsi Univ_Fakultas', });
lyr_PTNDISURABAYA_3.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Deskripsi Univ_QS WUR': 'Deskripsi Univ_QS WUR', 'Deskripsi Univ_Didirikan': 'Deskripsi Univ_Didirikan', 'Deskripsi Univ_Fakultas': 'Deskripsi Univ_Fakultas', 'FOTO': 'FOTO', 'Deskripsi Univ_Kampus': 'Deskripsi Univ_Kampus', });
lyr_ptndisurabayaattributetableptn_di_surabaya_4.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Rangking QS WUR': 'Rangking QS WUR', 'Tahun Berdiri': 'Tahun Berdiri', 'Fakultas': 'Fakultas', 'FOTO': 'FOTO', });
lyr_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Deskripsi Univ_QS WUR': 'TextEdit', 'Deskripsi Univ_Didirikan': 'Range', 'Deskripsi Univ_Fakultas': 'TextEdit', });
lyr_PTNDISURABAYA_3.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Deskripsi Univ_QS WUR': 'TextEdit', 'Deskripsi Univ_Didirikan': 'Range', 'Deskripsi Univ_Fakultas': 'TextEdit', 'FOTO': 'ExternalResource', 'Deskripsi Univ_Kampus': 'TextEdit', });
lyr_ptndisurabayaattributetableptn_di_surabaya_4.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Rangking QS WUR': 'TextEdit', 'Tahun Berdiri': 'Range', 'Fakultas': 'TextEdit', 'FOTO': 'ExternalResource', });
lyr_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISaksesibilitas_univgpkg_1.set('fieldLabels', {'fid': 'header label - visible with data', 'Access': 'inline label - always visible', });
lyr_Praktikum12WebGIS20260518T021604Z3001Praktikum12WebGISuniv_surabayagpkg_2.set('fieldLabels', {'fid': 'hidden field', 'Nama': 'inline label - always visible', 'Kampus': 'inline label - always visible', 'Deskripsi Univ_QS WUR': 'no label', 'Deskripsi Univ_Didirikan': 'no label', 'Deskripsi Univ_Fakultas': 'no label', });
lyr_PTNDISURABAYA_3.set('fieldLabels', {'fid': 'no label', 'Nama': 'no label', 'Kampus': 'no label', 'Deskripsi Univ_QS WUR': 'no label', 'Deskripsi Univ_Didirikan': 'no label', 'Deskripsi Univ_Fakultas': 'no label', 'FOTO': 'no label', 'Deskripsi Univ_Kampus': 'no label', });
lyr_ptndisurabayaattributetableptn_di_surabaya_4.set('fieldLabels', {'fid': 'no label', 'Nama': 'no label', 'Kampus': 'no label', 'Rangking QS WUR': 'no label', 'Tahun Berdiri': 'no label', 'Fakultas': 'no label', 'FOTO': 'no label', });
lyr_ptndisurabayaattributetableptn_di_surabaya_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});