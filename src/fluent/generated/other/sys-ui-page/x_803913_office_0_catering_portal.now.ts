import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import htmlFile from '../../src/client/catering-portal.html'

UiPage({
    $id: Now.ID['ac9f46747dd74c9d87efa95dea268414'],
    endpoint: 'x_803913_office_0_catering_portal.do',
    description: '',
    category: 'general',
    direct: true,
    html: htmlFile,
    clientScript: '',
    processingScript: '',
})
