import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['41d51e8d78573f03d417c26890117f4a'],
    type: 'record',
    table: 'x_803913_office_0_menu_item',
    operation: 'read',
    roles: ['x_803913_office_0.catering_user', 'x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['ac11c8b0a93c863dd21ee00e7755e348'],
    type: 'record',
    table: 'x_803913_office_0_menu_item',
    operation: 'create',
    roles: ['x_803913_office_0.catering_user', 'x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['6034298394e24bcdaa605ea7fda0046f'],
    type: 'record',
    table: 'x_803913_office_0_menu_item',
    operation: 'write',
    roles: ['x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['58bad7a606d7b262bf2bd815ec9be04d'],
    type: 'record',
    table: 'x_803913_office_0_menu_item',
    operation: 'delete',
    roles: ['x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['1c1f84c7982c2dad8695c70a943ffb88'],
    type: 'record',
    table: 'x_803913_office_0_line_item',
    operation: 'read',
    roles: ['x_803913_office_0.catering_user', 'x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['efc787ee6b4aa05639c42705ff2ce465'],
    type: 'record',
    table: 'x_803913_office_0_line_item',
    operation: 'create',
    roles: ['x_803913_office_0.catering_user', 'x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['11de8ae2b1be54c0c732d05314116e2b'],
    type: 'record',
    table: 'x_803913_office_0_line_item',
    operation: 'write',
    roles: ['x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['bd20178e689064165b4b9ef0a6ec6acc'],
    type: 'record',
    table: 'x_803913_office_0_line_item',
    operation: 'delete',
    roles: ['x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['17ad5742941176ca39b229912def5781'],
    type: 'record',
    table: 'x_803913_office_0_request',
    operation: 'read',
    roles: ['x_803913_office_0.catering_user', 'x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['c94d867c74b9ff971f832f574f5d3a1e'],
    type: 'record',
    table: 'x_803913_office_0_request',
    operation: 'create',
    roles: ['x_803913_office_0.catering_user', 'x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['c88876df6cada8eb0876a3071f6b3775'],
    type: 'record',
    table: 'x_803913_office_0_request',
    operation: 'write',
    roles: ['x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['56c67abd9c83b9b294717f7646ab9f3d'],
    type: 'record',
    table: 'x_803913_office_0_request',
    operation: 'delete',
    roles: ['x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['379b94ab8e5773462835ecb282684519'],
    type: 'record',
    table: 'x_803913_office_0_vendor',
    operation: 'read',
    roles: ['x_803913_office_0.catering_user', 'x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['74a84bb2d788242457b5f127cff10fe7'],
    type: 'record',
    table: 'x_803913_office_0_vendor',
    operation: 'create',
    roles: ['x_803913_office_0.catering_user', 'x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['3377bafb1625604ec39ad409f22b31fa'],
    type: 'record',
    table: 'x_803913_office_0_vendor',
    operation: 'write',
    roles: ['x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})

Acl({
    $id: Now.ID['260db984751e7e94e872f1fabb1b9817'],
    type: 'record',
    table: 'x_803913_office_0_vendor',
    operation: 'delete',
    roles: ['x_803913_office_0.catering_admin'],
    localOrExisting: 'Existing',
})
