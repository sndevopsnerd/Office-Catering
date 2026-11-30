import { DecimalColumn, IntegerColumn, ReferenceColumn, Table } from '@servicenow/sdk/core'

export const x_803913_office_0_line_item = Table({
    actions: {
        read: true,
        update: false,
        delete: false,
        create: false,
    },
    allowClientScripts: false,
    allowConfiguration: false,
    allowNewFields: false,
    allowUiActions: false,
    allowWebServiceAccess: true,
    attributes: {
        enforce_dot_walk_cross_scope_access: true,
    },
    display: 'menu_item',
    index: [
        {
            name: 'index',
            unique: false,
            element: 'menu_item',
        },
        {
            name: 'index2',
            unique: false,
            element: 'request',
        },
    ],
    label: 'Request Line Item',
    name: 'x_803913_office_0_line_item',
    schema: {
        menu_item: ReferenceColumn({
            mandatory: true,
            referenceTable: 'x_803913_office_0_menu_item',
            maxLength: 32,
        }),
        request: ReferenceColumn({
            label: 'Catering Request',
            mandatory: true,
            referenceTable: 'x_803913_office_0_request',
            maxLength: 32,
        }),
        quantity: IntegerColumn({
            default: '1',
            mandatory: true,
            maxLength: 0,
        }),
        line_total: DecimalColumn({
            readOnly: true,
            readOnlyOption: 'instance_configured',
            maxLength: 15,
        }),
    },
})
