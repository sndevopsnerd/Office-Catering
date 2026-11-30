import { default_view, Form } from '@servicenow/sdk/core'

Form({
    table: 'x_803913_office_0_line_item',
    view: default_view,
    sections: [
        {
            caption: 'Line Item Details',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        {
                            field: 'request',
                            type: 'table_field',
                        },
                        {
                            field: 'quantity',
                            type: 'table_field',
                        },
                    ],
                    rightElements: [
                        {
                            field: 'menu_item',
                            type: 'table_field',
                        },
                        {
                            field: 'line_total',
                            type: 'table_field',
                        },
                    ],
                },
            ],
        },
    ],
})
