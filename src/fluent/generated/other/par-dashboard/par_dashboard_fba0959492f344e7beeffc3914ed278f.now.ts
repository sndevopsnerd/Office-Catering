import { Dashboard } from '@servicenow/sdk/core'

Dashboard({
    $id: Now.ID['fba0959492f344e7beeffc3914ed278f'],
    name: 'Office Party Catering Dashboard',
    tabs: [
        {
            $id: Now.ID['ff0fa3a963be42b6840370750cb1225f'],
            name: 'Overview',
            widgets: [
                {
                    $id: Now.ID['5911d7b7cb7b415ba12aef09588873ff'],
                    component: 'horizontal-bar',
                    componentProps: {
                        dataSources: [
                            {
                                label: 'Catering Request',
                                sourceType: 'table',
                                tableOrViewName: 'x_803913_office_0_request',
                                filterQuery: '',
                                id: 'ds_location',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_location',
                                id: 'metric_location',
                                aggregateFunction: 'COUNT',
                                axisId: 'primary',
                            },
                        ],
                        groupBy: [
                            {
                                groupBy: [
                                    {
                                        dataSource: 'ds_location',
                                        groupByField: 'location',
                                    },
                                ],
                                maxNumberOfGroups: 10,
                                showOthers: false,
                            },
                        ],
                        headerTitle: 'Requests by Location',
                    },
                    height: 14,
                    width: 24,
                    position: {
                        x: 24,
                        y: 14,
                    },
                },
                {
                    $id: Now.ID['7bd20c5e859b458dbba02ca957057704'],
                    component: 'single-score',
                    componentProps: {
                        dataSources: [
                            {
                                label: 'Vendor',
                                sourceType: 'table',
                                tableOrViewName: 'x_803913_office_0_vendor',
                                filterQuery: 'active=true',
                                id: 'ds_vendors',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_vendors',
                                id: 'metric_vendors',
                                aggregateFunction: 'COUNT',
                                axisId: 'primary',
                            },
                        ],
                        headerTitle: 'Active Vendors',
                        showZero: true,
                    },
                    height: 14,
                    width: 18,
                    position: {
                        x: 30,
                        y: 0,
                    },
                },
                {
                    $id: Now.ID['dcb19a0b5a18469ea8749a4982bc2467'],
                    component: 'donut',
                    componentProps: {
                        dataSources: [
                            {
                                label: 'Catering Request',
                                sourceType: 'table',
                                tableOrViewName: 'x_803913_office_0_request',
                                filterQuery: '',
                                id: 'ds_status',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_status',
                                id: 'metric_status',
                                aggregateFunction: 'COUNT',
                                axisId: 'primary',
                            },
                        ],
                        groupBy: [
                            {
                                groupBy: [
                                    {
                                        dataSource: 'ds_status',
                                        groupByField: 'status',
                                    },
                                ],
                                maxNumberOfGroups: 6,
                                showOthers: false,
                            },
                        ],
                        headerTitle: 'Requests by Status',
                    },
                    height: 14,
                    width: 18,
                    position: {
                        x: 12,
                        y: 0,
                    },
                },
                {
                    $id: Now.ID['f4144ad53eaa4deab8568316841952b8'],
                    component: 'single-score',
                    componentProps: {
                        dataSources: [
                            {
                                label: 'Catering Request',
                                sourceType: 'table',
                                tableOrViewName: 'x_803913_office_0_request',
                                filterQuery: '',
                                id: 'ds_total_req',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_total_req',
                                id: 'metric_total_req',
                                aggregateFunction: 'COUNT',
                                axisId: 'primary',
                            },
                        ],
                        headerTitle: 'Total Requests',
                        showZero: true,
                    },
                    height: 14,
                    width: 12,
                    position: {
                        x: 0,
                        y: 0,
                    },
                },
                {
                    $id: Now.ID['fed540e3125e4d099944f619a69e653b'],
                    component: 'vertical-bar',
                    componentProps: {
                        dataSources: [
                            {
                                label: 'Menu Item',
                                sourceType: 'table',
                                tableOrViewName: 'x_803913_office_0_menu_item',
                                filterQuery: 'active=true',
                                id: 'ds_menu_cat',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_menu_cat',
                                id: 'metric_menu_cat',
                                aggregateFunction: 'COUNT',
                                axisId: 'primary',
                            },
                        ],
                        groupBy: [
                            {
                                groupBy: [
                                    {
                                        dataSource: 'ds_menu_cat',
                                        groupByField: 'category',
                                    },
                                ],
                                maxNumberOfGroups: 10,
                                showOthers: false,
                            },
                        ],
                        headerTitle: 'Menu Items by Category',
                        sortBy: 'value',
                    },
                    height: 14,
                    width: 24,
                    position: {
                        x: 0,
                        y: 14,
                    },
                },
            ],
        },
    ],
    visibilities: [
        {
            $id: Now.ID['41d7bbec65e24abdb9e88cea155afe7c'],
            experience: '66baf423d7464989a2a00ad4f059fffd',
        },
    ],
})
