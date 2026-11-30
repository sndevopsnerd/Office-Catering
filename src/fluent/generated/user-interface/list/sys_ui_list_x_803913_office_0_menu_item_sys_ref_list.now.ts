import { List } from '@servicenow/sdk/core'

List({
    table: 'x_803913_office_0_menu_item',
    view: 'sys_ref_list',
    columns: ['name'],
})
