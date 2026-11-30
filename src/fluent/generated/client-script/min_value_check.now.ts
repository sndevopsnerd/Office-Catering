import { ClientScript } from '@servicenow/sdk/core'

ClientScript({
    $id: Now.ID['request_min_value_check'],
    name: 'Validate Guests and Budget Minimum',
    table: 'x_803913_office_0_request',
    type: 'onSubmit',
    global: true,
    active: true,
    script: Now.include('./min_value_check.client.js'),
})
