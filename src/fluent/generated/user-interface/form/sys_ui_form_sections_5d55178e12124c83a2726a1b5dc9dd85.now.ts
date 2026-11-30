import { default_view, Form } from '@servicenow/sdk/core'

Form({
    table: 'x_803913_office_0_menu_item',
    view: default_view,
    sections: [
        {
            caption: 'Menu Item Details',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        {
                            field: 'name',
                            type: 'table_field',
                        },
                        {
                            field: 'category',
                            type: 'table_field',
                        },
                        {
                            field: 'dietary_info',
                            type: 'table_field',
                        },
                    ],
                    rightElements: [
                        {
                            field: 'price',
                            type: 'table_field',
                        },
                        {
                            field: 'vendor',
                            type: 'table_field',
                        },
                        {
                            field: 'active',
                            type: 'table_field',
                        },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        {
                            field: 'description',
                            type: 'table_field',
                        },
                    ],
                },
            ],
        },
    ],
})
