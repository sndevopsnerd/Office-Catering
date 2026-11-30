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
            name: 'index2',
            unique: false,
            element: 'requested_by',
        },
        {
            name: 'index2',
            unique: false,
            element: 'vendor',
        },
        {
            name: 'index',
            unique: false,
            element: 'vendor_company',
        },
    ],
    label: 'Catering Request',
    name: 'x_803913_office_0_request',
    schema: {
        status: ChoiceColumn({
            dropdown: 'dropdown_with_none',
            default: '',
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
            maxLength: 40,
        }),
        vendor_company: ReferenceColumn({
            label: 'Vendor Company',
            referenceTable: 'core_company',
            referenceQual: 'vendor=true',
            useReferenceQualifier: 'simple',
            maxLength: 32,
        }),
        number: StringColumn({
            readOnly: true,
            default: 'javascript:global.getNextObjNumberPadded();',
            maxLength: 121,
            readOnlyOption: 'instance_configured',
        }),
        party_name: StringColumn({
            mandatory: true,
            maxLength: 121,
        }),
        special_instructions: MultiLineTextColumn({
            maxLength: 2000,
        }),
        total_cost: DecimalColumn({
            readOnly: true,
            readOnlyOption: 'instance_configured',
            maxLength: 15,
        }),
        guest_count: IntegerColumn({
            label: 'Number of Guests',
            mandatory: true,
            maxLength: 0,
        }),
        budget: DecimalColumn({
            mandatory: false,
            maxLength: 15,
        }),
        location: StringColumn({
            mandatory: true,
            referenceTable: '',
            maxLength: 121,
        }),
        requested_by: ReferenceColumn({
            referenceTable: 'sys_user',
            maxLength: 32,
        }),
        party_date: DateTimeColumn({
            mandatory: true,
            maxLength: 40,
        }),
    },
})
