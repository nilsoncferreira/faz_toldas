var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_UsoeCoberturadaTerra_1 = new ol.format.GeoJSON();
var features_UsoeCoberturadaTerra_1 = format_UsoeCoberturadaTerra_1.readFeatures(json_UsoeCoberturadaTerra_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UsoeCoberturadaTerra_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UsoeCoberturadaTerra_1.addFeatures(features_UsoeCoberturadaTerra_1);
var lyr_UsoeCoberturadaTerra_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UsoeCoberturadaTerra_1, 
                style: style_UsoeCoberturadaTerra_1,
                popuplayertitle: 'Uso e Cobertura da Terra',
                interactive: true,
    title: 'Uso e Cobertura da Terra<br />\
    <img src="styles/legend/UsoeCoberturadaTerra_1_0.png" /> Agricultura<br />\
    <img src="styles/legend/UsoeCoberturadaTerra_1_1.png" /> Formação Florest<br />\
    <img src="styles/legend/UsoeCoberturadaTerra_1_2.png" /> Formação Savanic<br />\
    <img src="styles/legend/UsoeCoberturadaTerra_1_3.png" /> Pastagem<br />\
    <img src="styles/legend/UsoeCoberturadaTerra_1_4.png" /> Solo Exposto<br />' });
var format_Declividade_2 = new ol.format.GeoJSON();
var features_Declividade_2 = format_Declividade_2.readFeatures(json_Declividade_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Declividade_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Declividade_2.addFeatures(features_Declividade_2);
var lyr_Declividade_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Declividade_2, 
                style: style_Declividade_2,
                popuplayertitle: 'Declividade',
                interactive: true,
    title: 'Declividade<br />\
    <img src="styles/legend/Declividade_2_0.png" /> maior que 45%<br />\
    <img src="styles/legend/Declividade_2_1.png" /> 30% a 45%<br />\
    <img src="styles/legend/Declividade_2_2.png" /> 15% a 30%<br />\
    <img src="styles/legend/Declividade_2_3.png" /> 8% a 15%<br />\
    <img src="styles/legend/Declividade_2_4.png" /> 3%  a 8%<br />\
    <img src="styles/legend/Declividade_2_5.png" /> Menor que 3%<br />' });
var format_SusceptibilidadeErosiva_3 = new ol.format.GeoJSON();
var features_SusceptibilidadeErosiva_3 = format_SusceptibilidadeErosiva_3.readFeatures(json_SusceptibilidadeErosiva_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SusceptibilidadeErosiva_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SusceptibilidadeErosiva_3.addFeatures(features_SusceptibilidadeErosiva_3);
var lyr_SusceptibilidadeErosiva_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SusceptibilidadeErosiva_3, 
                style: style_SusceptibilidadeErosiva_3,
                popuplayertitle: 'Susceptibilidade Erosiva',
                interactive: true,
                title: '<img src="styles/legend/SusceptibilidadeErosiva_3.png" /> Susceptibilidade Erosiva'
            });
var format_SuscptibilidadeInundao_4 = new ol.format.GeoJSON();
var features_SuscptibilidadeInundao_4 = format_SuscptibilidadeInundao_4.readFeatures(json_SuscptibilidadeInundao_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SuscptibilidadeInundao_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SuscptibilidadeInundao_4.addFeatures(features_SuscptibilidadeInundao_4);
var lyr_SuscptibilidadeInundao_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SuscptibilidadeInundao_4, 
                style: style_SuscptibilidadeInundao_4,
                popuplayertitle: 'Suscptibilidade Inundação',
                interactive: true,
                title: '<img src="styles/legend/SuscptibilidadeInundao_4.png" /> Suscptibilidade Inundação'
            });
var format_AnelVirio_5 = new ol.format.GeoJSON();
var features_AnelVirio_5 = format_AnelVirio_5.readFeatures(json_AnelVirio_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AnelVirio_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AnelVirio_5.addFeatures(features_AnelVirio_5);
var lyr_AnelVirio_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AnelVirio_5, 
                style: style_AnelVirio_5,
                popuplayertitle: 'Anel Viário',
                interactive: false,
                title: '<img src="styles/legend/AnelVirio_5.png" /> Anel Viário'
            });
var format_APP_6 = new ol.format.GeoJSON();
var features_APP_6 = format_APP_6.readFeatures(json_APP_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_APP_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_APP_6.addFeatures(features_APP_6);
var lyr_APP_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_APP_6, 
                style: style_APP_6,
                popuplayertitle: 'APP',
                interactive: true,
                title: '<img src="styles/legend/APP_6.png" /> APP'
            });
var format_Caminho_7 = new ol.format.GeoJSON();
var features_Caminho_7 = format_Caminho_7.readFeatures(json_Caminho_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Caminho_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Caminho_7.addFeatures(features_Caminho_7);
var lyr_Caminho_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Caminho_7, 
                style: style_Caminho_7,
                popuplayertitle: 'Caminho',
                interactive: false,
                title: '<img src="styles/legend/Caminho_7.png" /> Caminho'
            });
var format_EstradaPavimentada_8 = new ol.format.GeoJSON();
var features_EstradaPavimentada_8 = format_EstradaPavimentada_8.readFeatures(json_EstradaPavimentada_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EstradaPavimentada_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EstradaPavimentada_8.addFeatures(features_EstradaPavimentada_8);
var lyr_EstradaPavimentada_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EstradaPavimentada_8, 
                style: style_EstradaPavimentada_8,
                popuplayertitle: 'Estrada Pavimentada',
                interactive: false,
                title: '<img src="styles/legend/EstradaPavimentada_8.png" /> Estrada Pavimentada'
            });
var format_Hidrografia_Simples_9 = new ol.format.GeoJSON();
var features_Hidrografia_Simples_9 = format_Hidrografia_Simples_9.readFeatures(json_Hidrografia_Simples_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hidrografia_Simples_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hidrografia_Simples_9.addFeatures(features_Hidrografia_Simples_9);
var lyr_Hidrografia_Simples_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hidrografia_Simples_9, 
                style: style_Hidrografia_Simples_9,
                popuplayertitle: 'Hidrografia_Simples',
                interactive: true,
                title: '<img src="styles/legend/Hidrografia_Simples_9.png" /> Hidrografia_Simples'
            });
var format_Reserva_Legal_10 = new ol.format.GeoJSON();
var features_Reserva_Legal_10 = format_Reserva_Legal_10.readFeatures(json_Reserva_Legal_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Reserva_Legal_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Reserva_Legal_10.addFeatures(features_Reserva_Legal_10);
var lyr_Reserva_Legal_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Reserva_Legal_10, 
                style: style_Reserva_Legal_10,
                popuplayertitle: 'Reserva_Legal',
                interactive: true,
                title: '<img src="styles/legend/Reserva_Legal_10.png" /> Reserva_Legal'
            });
var format_PerimetroFazenda_11 = new ol.format.GeoJSON();
var features_PerimetroFazenda_11 = format_PerimetroFazenda_11.readFeatures(json_PerimetroFazenda_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PerimetroFazenda_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PerimetroFazenda_11.addFeatures(features_PerimetroFazenda_11);
var lyr_PerimetroFazenda_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PerimetroFazenda_11, 
                style: style_PerimetroFazenda_11,
                popuplayertitle: 'Perimetro Fazenda',
                interactive: true,
                title: '<img src="styles/legend/PerimetroFazenda_11.png" /> Perimetro Fazenda'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_UsoeCoberturadaTerra_1.setVisible(true);lyr_Declividade_2.setVisible(true);lyr_SusceptibilidadeErosiva_3.setVisible(true);lyr_SuscptibilidadeInundao_4.setVisible(true);lyr_AnelVirio_5.setVisible(true);lyr_APP_6.setVisible(true);lyr_Caminho_7.setVisible(true);lyr_EstradaPavimentada_8.setVisible(true);lyr_Hidrografia_Simples_9.setVisible(true);lyr_Reserva_Legal_10.setVisible(true);lyr_PerimetroFazenda_11.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_UsoeCoberturadaTerra_1,lyr_Declividade_2,lyr_SusceptibilidadeErosiva_3,lyr_SuscptibilidadeInundao_4,lyr_AnelVirio_5,lyr_APP_6,lyr_Caminho_7,lyr_EstradaPavimentada_8,lyr_Hidrografia_Simples_9,lyr_Reserva_Legal_10,lyr_PerimetroFazenda_11];
lyr_UsoeCoberturadaTerra_1.set('fieldAliases', {'Id': 'Id', 'Uso': 'Uso', 'areaha': 'areaha', });
lyr_Declividade_2.set('fieldAliases', {'Id': 'Id', 'Decliv': 'Decliv', 'Area_ha': 'Area_ha', });
lyr_SusceptibilidadeErosiva_3.set('fieldAliases', {'Id': 'Id', 'Area_ha': 'Area_ha', });
lyr_SuscptibilidadeInundao_4.set('fieldAliases', {'Id': 'Id', 'Area_ha': 'Area_ha', });
lyr_AnelVirio_5.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', });
lyr_APP_6.set('fieldAliases', {'AREA_HA': 'AREA_HA', });
lyr_Caminho_7.set('fieldAliases', {'Comprim': 'Comprim', });
lyr_EstradaPavimentada_8.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', });
lyr_Hidrografia_Simples_9.set('fieldAliases', {'COMP_KM': 'COMP_KM', 'Nome': 'Nome', });
lyr_Reserva_Legal_10.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', });
lyr_PerimetroFazenda_11.set('fieldAliases', {'Shape_Area': 'Shape_Area', });
lyr_UsoeCoberturadaTerra_1.set('fieldImages', {'Id': 'TextEdit', 'Uso': 'TextEdit', 'areaha': 'TextEdit', });
lyr_Declividade_2.set('fieldImages', {'Id': 'TextEdit', 'Decliv': 'TextEdit', 'Area_ha': '', });
lyr_SusceptibilidadeErosiva_3.set('fieldImages', {'Id': 'TextEdit', 'Area_ha': '', });
lyr_SuscptibilidadeInundao_4.set('fieldImages', {'Id': 'TextEdit', 'Area_ha': '', });
lyr_AnelVirio_5.set('fieldImages', {'Shape_Leng': 'TextEdit', });
lyr_APP_6.set('fieldImages', {'AREA_HA': 'TextEdit', });
lyr_Caminho_7.set('fieldImages', {'Comprim': '', });
lyr_EstradaPavimentada_8.set('fieldImages', {'Shape_Leng': 'TextEdit', });
lyr_Hidrografia_Simples_9.set('fieldImages', {'COMP_KM': 'TextEdit', 'Nome': 'TextEdit', });
lyr_Reserva_Legal_10.set('fieldImages', {'Shape_Leng': 'TextEdit', });
lyr_PerimetroFazenda_11.set('fieldImages', {'Shape_Area': 'TextEdit', });
lyr_UsoeCoberturadaTerra_1.set('fieldLabels', {'Id': 'no label', 'Uso': 'inline label - always visible', 'areaha': 'inline label - always visible', });
lyr_Declividade_2.set('fieldLabels', {'Id': 'no label', 'Decliv': 'inline label - always visible', 'Area_ha': 'inline label - always visible', });
lyr_SusceptibilidadeErosiva_3.set('fieldLabels', {'Id': 'inline label - always visible', 'Area_ha': 'inline label - always visible', });
lyr_SuscptibilidadeInundao_4.set('fieldLabels', {'Id': 'inline label - always visible', 'Area_ha': 'inline label - always visible', });
lyr_AnelVirio_5.set('fieldLabels', {'Shape_Leng': 'inline label - always visible', });
lyr_APP_6.set('fieldLabels', {'AREA_HA': 'inline label - always visible', });
lyr_Caminho_7.set('fieldLabels', {'Comprim': 'no label', });
lyr_EstradaPavimentada_8.set('fieldLabels', {'Shape_Leng': 'no label', });
lyr_Hidrografia_Simples_9.set('fieldLabels', {'COMP_KM': 'inline label - always visible', 'Nome': 'inline label - always visible', });
lyr_Reserva_Legal_10.set('fieldLabels', {'Shape_Leng': 'inline label - always visible', });
lyr_PerimetroFazenda_11.set('fieldLabels', {'Shape_Area': 'inline label - always visible', });
lyr_PerimetroFazenda_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});