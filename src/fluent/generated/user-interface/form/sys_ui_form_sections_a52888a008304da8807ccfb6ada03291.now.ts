import { default_view, Form } from '@servicenow/sdk/core'

Form({
    table: 'x_803913_office_0_request',
    view: default_view,
    sections: [
        {
            caption: 'Catering Request Details',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        {
                            field: 'party_name',
                            type: 'table_field',
                        },
                        {
                            field: 'location',
                            type: 'table_field',
                        },
                        {
                            field: 'budget',
                            type: 'table_field',
                        },
                        {
                            field: 'requested_by',
                            type: 'table_field',
                        },
                    ],
                    rightElements: [
                        {
                            field: 'party_date',
                            type: 'table_field',
                        },
                        {
                            field: 'guest_count',
                            type: 'table_field',
                        },
                        {
                            field: 'status',
                            type: 'table_field',
                        },
                        {
                            field: 'vendor',
                            type: 'table_field',
                        },
                        {
                            field: 'vendor_company',
                            type: 'table_field',
                        },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        {
                            field: 'special_instructions',
                            type: 'table_field',
                        },
                        {
                            field: 'total_cost',
                            type: 'table_field',
                        },
                        {
                            field: 'number',
                            type: 'table_field',
                        },
                    ],
                },
            ],
        },
    ],
})
