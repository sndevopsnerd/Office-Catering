import { default_view, Form } from '@servicenow/sdk/core'

Form({
    table: 'x_803913_office_0_vendor',
    view: default_view,
    sections: [
        {
            caption: 'Vendor Details',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        {
                            field: 'name',
                            type: 'table_field',
                        },
                        {
                            field: 'vendor',
                            type: 'table_field',
                        },
                        {
                            field: 'email',
                            type: 'table_field',
                        },
                        {
                            field: 'active',
                            type: 'table_field',
                        },
                    ],
                    rightElements: [
                        {
                            field: 'phone',
                            type: 'table_field',
                        },
                        {
                            field: 'cuisine_type',
                            type: 'table_field',
                        },
                    ],
                },
            ],
        },
    ],
})
