import {
    BooleanColumn,
    ChoiceColumn,
    DecimalColumn,
    MultiLineTextColumn,
    ReferenceColumn,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'

export const x_803913_office_0_menu_item = Table({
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
    index: [
        {
            name: 'index',
            unique: false,
            element: 'vendor',
        },
    ],
    label: 'Menu Item',
    name: 'x_803913_office_0_menu_item',
    schema: {
        active: BooleanColumn({
            default: true,
            maxLength: 0,
        }),
        description: MultiLineTextColumn({
            maxLength: 1000,
        }),
        dietary_info: ChoiceColumn({
            dropdown: 'dropdown_without_none',
            choices: {
                regular: {
                    label: 'Regular',
                    sequence: 1,
                },
                vegetarian: {
                    label: 'Vegetarian',
                    sequence: 2,
                },
                gluten_free: {
                    label: 'Gluten Free',
                    sequence: 4,
                },
                vegan: {
                    label: 'Vegan',
                    sequence: 3,
                },
            },
            maxLength: 40,
        }),
        price: DecimalColumn({
            mandatory: true,
            maxLength: 15,
        }),
        name: StringColumn({
            label: 'Item Name',
            mandatory: true,
            maxLength: 121,
        }),
        vendor: ReferenceColumn({
            referenceTable: 'x_803913_office_0_vendor',
            maxLength: 32,
        }),
        category: ChoiceColumn({
            dropdown: 'dropdown_without_none',
            choices: {
                side: {
                    label: 'Side Dish',
                    sequence: 5,
                },
                dessert: {
                    label: 'Dessert',
                    sequence: 3,
                },
                appetizer: {
                    label: 'Appetizer',
                    sequence: 1,
                },
                main_course: {
                    label: 'Main Course',
                    sequence: 2,
                },
                beverage: {
                    label: 'Beverage',
                    sequence: 4,
                },
            },
            mandatory: true,
            maxLength: 40,
        }),
    },
})
