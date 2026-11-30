import {
    ChoiceColumn,
    DateTimeColumn,
    DecimalColumn,
    IntegerColumn,
    MultiLineTextColumn,
    ReferenceColumn,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'

export const x_803913_office_0_request = Table({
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
    autoNumber: {
        prefix: 'CTR',
    },
    display: 'party_name',
    index: [
        {
            name: 'index',
            unique: false,
            element: 'requested_by',
        },
        {
            name: 'index2',
            unique: false,
            element: 'vendor',
        },
    ],
    label: 'Catering Request',
    name: 'x_803913_office_0_request',
    schema: {
        status: ChoiceColumn({
            dropdown: 'dropdown_with_none',
            default: 'draft',
            choices: {
                submitted: {
                    label: 'Submitted',
                    sequence: 2,
                },
                draft: {
                    label: 'Draft',
                    sequence: 1,
                },
                rejected: {
                    label: 'Rejected',
                    sequence: 4,
                },
                cancelled: {
                    label: 'Cancelled',
                    sequence: 6,
                },
                approved: {
                    label: 'Approved',
                    sequence: 3,
                },
                fulfilled: {
                    label: 'Fulfilled',
                    sequence: 5,
                },
            },
        }),
        vendor: ReferenceColumn({
            label: 'Preferred Vendor',
            referenceTable: 'x_803913_office_0_vendor',
        }),
        number: StringColumn({
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        party_name: StringColumn({
            mandatory: true,
        }),
        special_instructions: MultiLineTextColumn({
            maxLength: 2000,
        }),
        total_cost: DecimalColumn({
            readOnly: true,
            readOnlyOption: 'instance_configured',
        }),
        guest_count: IntegerColumn({
            label: 'Number of Guests',
            mandatory: true,
        }),
        budget: DecimalColumn({}),
        location: StringColumn({
            mandatory: true,
        }),
        requested_by: ReferenceColumn({
            referenceTable: 'sys_user',
        }),
        party_date: DateTimeColumn({
            mandatory: true,
        }),
    },
})
