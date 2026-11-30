// Ambient registration of this app's custom tables in the SDK's table type registry,
// so params.trigger.current in flows is table-aware (number, requested_by, ...).
import type { x_803913_office_0_menu_item as MenuItem } from '../../../src/fluent/generated/data/table/sys_db_object_3bbe980d17474b5aa79c30d91c8897cc.now'
import type { x_803913_office_0_line_item as LineItem } from '../../../src/fluent/generated/data/table/sys_db_object_7a60e2245e204c8594ee0c5df16f4220.now'
import type { x_803913_office_0_request as Request } from '../../../src/fluent/generated/data/table/sys_db_object_9673b7be673f43caa1c64dad550ab9a2.now'
import type { x_803913_office_0_vendor as Vendor } from '../../../src/fluent/generated/data/table/sys_db_object_dda8871129cc4ef18a2f3fc457abfcc9.now'

declare global {
    namespace Now {
        namespace Internal {
            namespace TableSchemas {
                interface x_803913_office_0_menu_item extends Helper<typeof MenuItem> {}
                interface x_803913_office_0_line_item extends Helper<typeof LineItem> {}
                interface x_803913_office_0_request extends Helper<typeof Request> {}
                interface x_803913_office_0_vendor extends Helper<typeof Vendor> {}
            }
            interface Tables {
                x_803913_office_0_menu_item: Table<TableSchemas.x_803913_office_0_menu_item>
                x_803913_office_0_line_item: Table<TableSchemas.x_803913_office_0_line_item>
                x_803913_office_0_request: Table<TableSchemas.x_803913_office_0_request>
                x_803913_office_0_vendor: Table<TableSchemas.x_803913_office_0_vendor>
            }
        }
    }
}
