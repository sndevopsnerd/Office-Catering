import { List } from '@servicenow/sdk/core'

List({
    table: 'x_803913_office_0_request',
    view: 'sys_ref_list',
    columns: ['party_name'],
})
