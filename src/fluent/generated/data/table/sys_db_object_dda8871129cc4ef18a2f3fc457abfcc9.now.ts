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
            maxLength: 0,
        }),
        email: EmailColumn({
            maxLength: 40,
        }),
        name: StringColumn({
            label: 'Vendor Name',
            mandatory: true,
            maxLength: 121,
        }),
        cuisine_type: ChoiceColumn({
            dropdown: 'dropdown_without_none',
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
            maxLength: 40,
        }),
        vendor_manager_group: ReferenceColumn({
            label: 'Vendor Manager Group',
            referenceTable: 'sys_user_group',
            maxLength: 32,
        }),
        phone: StringColumn({
            label: 'Phone Number',
            maxLength: 121,
        }),
        vendor: ReferenceColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 32,
            referenceTable: 'core_company',
        }),
    },
    index: [
        {
            name: 'index',
            unique: false,
            element: 'vendor_manager_group',
        },
        {
            name: 'index2',
            unique: false,
            element: 'vendor',
        },
    ],
})
