sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'processorder',
            componentId: 'ZC_RAM_ProcessOrderDetailList',
            contextPath: '/ZC_RAM_ProcessOrderDetail'
        },
        CustomPageDefinitions
    );
});