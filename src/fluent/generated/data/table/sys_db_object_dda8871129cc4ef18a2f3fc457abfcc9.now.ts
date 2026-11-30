import { BooleanColumn, ChoiceColumn, EmailColumn, ReferenceColumn, StringColumn, Table } from '@servicenow/sdk/core'

export const x_803913_office_0_vendor = Table({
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
    display: 'name',
    label: 'Vendor',
    name: 'x_803913_office_0_vendor',
    schema: {
        active: BooleanColumn({
            default: true,
        }),
        email: EmailColumn({}),
        name: StringColumn({
            label: 'Vendor Name',
            mandatory: true,
        }),
        cuisine_type: ChoiceColumn({
            dropdown: 'dropdown_with_none',
            choices: {
                american: {
                    label: 'American',
                    sequence: 5,
                },
                mexican: {
                    label: 'Mexican',
                    sequence: 2,
                },
                meditteranean: {
                    label: 'Meditteranean',
                    sequence: 7,
                },
                indian: {
                    label: 'Indian',
                    sequence: 4,
                },
                chinese: {
                    label: 'Chinese',
                    sequence: 3,
                },
                japanese: {
                    label: 'Japanese',
                    sequence: 6,
                },
                other: {
                    label: 'Other',
                    sequence: 100,
                },
                italian: {
                    label: 'Italian',
                    sequence: 1,
                },
            },
        }),
        vendor_manager_group: ReferenceColumn({
            label: 'Vendor Manager Group',
            referenceTable: 'sys_user_group',
        }),
        phone: StringColumn({
            label: 'Phone Number',
        }),
    },
})
