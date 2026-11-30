import { BusinessRule } from '@servicenow/sdk/core'

BusinessRule({
    $id: Now.ID['1c710f738bff44e0bf27516ab7d2978e'],
    name: 'Set Request Defaults',
    table: 'x_803913_office_0_request',
    when: 'before',
    action: ['insert'],
    script: Now.include('./sys_script_1c710f738bff44e0bf27516ab7d2978e.server.js'),
})
