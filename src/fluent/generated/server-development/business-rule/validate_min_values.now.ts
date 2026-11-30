import { BusinessRule } from '@servicenow/sdk/core'

BusinessRule({
    $id: Now.ID['request_min_value_validation'],
    name: 'Validate Guests and Budget Minimum',
    table: 'x_803913_office_0_request',
    when: 'before',
    action: ['update', 'insert'],
    order: 50,
    script: Now.include('./validate_min_values.server.js'),
})
