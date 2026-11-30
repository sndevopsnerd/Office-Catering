import { default_view, List } from '@servicenow/sdk/core'

List({
    table: 'x_803913_office_0_vendor',
    view: default_view,
    columns: ['name', 'active', 'cuisine_type', 'email', 'phone', 'vendor', 'vendor_manager_group'],
})
