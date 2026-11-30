import { BusinessRule } from '@servicenow/sdk/core'

BusinessRule({
    $id: Now.ID['c9b3464c2bba40fda381fbd43a2bfc68'],
    name: 'Calculate Line Total',
    table: 'x_803913_office_0_line_item',
    when: 'before',
    action: ['update', 'insert'],
    script: Now.include('./sys_script_c9b3464c2bba40fda381fbd43a2bfc68.server.js'),
})
