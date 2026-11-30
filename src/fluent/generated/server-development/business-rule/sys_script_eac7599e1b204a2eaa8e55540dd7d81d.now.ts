import { BusinessRule } from '@servicenow/sdk/core'

BusinessRule({
    $id: Now.ID['eac7599e1b204a2eaa8e55540dd7d81d'],
    name: 'Update Request Total',
    table: 'x_803913_office_0_line_item',
    order: 200,
    when: 'after',
    action: ['update', 'delete', 'insert'],
    script: Now.include('./sys_script_eac7599e1b204a2eaa8e55540dd7d81d.server.js'),
})
