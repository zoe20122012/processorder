sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'processorder/test/integration/FirstJourney',
		'processorder/test/integration/pages/ZC_RAM_ProcessOrderDetailList',
		'processorder/test/integration/pages/ZC_RAM_ProcessOrderDetailObjectPage'
    ],
    function(JourneyRunner, opaJourney, ZC_RAM_ProcessOrderDetailList, ZC_RAM_ProcessOrderDetailObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('processorder') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheZC_RAM_ProcessOrderDetailList: ZC_RAM_ProcessOrderDetailList,
					onTheZC_RAM_ProcessOrderDetailObjectPage: ZC_RAM_ProcessOrderDetailObjectPage
                }
            },
            opaJourney.run
        );
    }
);