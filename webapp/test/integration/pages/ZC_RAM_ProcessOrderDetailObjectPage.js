sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'processorder',
            componentId: 'ZC_RAM_ProcessOrderDetailObjectPage',
            contextPath: '/ZC_RAM_ProcessOrderDetail'
        },
        CustomPageDefinitions
    );
});