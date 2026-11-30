import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import htmlFile from '../../src/client/catering-dashboard.html'

UiPage({
    $id: Now.ID['a02a3f73af2d41718501ea441dd92d8d'],
    endpoint: 'x_803913_office_0_catering_dashboard.do',
    description: '',
    category: 'general',
    direct: true,
    html: htmlFile,
    clientScript: '',
    processingScript: '',
})
