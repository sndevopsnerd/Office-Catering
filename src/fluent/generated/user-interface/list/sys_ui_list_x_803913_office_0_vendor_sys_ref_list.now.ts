import { List } from '@servicenow/sdk/core'

List({
    table: 'x_803913_office_0_vendor',
    view: 'sys_ref_list',
    columns: ['name'],
})
