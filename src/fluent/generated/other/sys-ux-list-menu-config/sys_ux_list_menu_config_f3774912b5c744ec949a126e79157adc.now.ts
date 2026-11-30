import { UxListMenuConfig } from '@servicenow/sdk/core'

UxListMenuConfig({
    $id: Now.ID['f3774912b5c744ec949a126e79157adc'],
    name: 'Office Party Catering List Configuration',
    categories: [
        {
            $id: Now.ID['68c8712177e943c9b44a6d65a45bfd93'],
            title: 'Menu Items',
            order: 20,
            lists: [
                {
                    $id: Now.ID['2963cda0df2a4a48a6974cc95f172e9a'],
                    applicabilities: [
                        {
                            $id: Now.ID['231bb78f5c2b4c6e820f1ebb7dd86514'],
                            applicability: 'b6f0588f81154714805f11633b3eaea0',
                        },
                    ],
                    columns: 'name,category,price,vendor,dietary_info,active',
                    condition: '',
                    order: 20,
                    table: 'x_803913_office_0_menu_item',
                    title: 'All Items',
                },
                {
                    $id: Now.ID['3306e77139f447c49894f2b0abeb5062'],
                    applicabilities: [
                        {
                            $id: Now.ID['48493399ac4e4f80abe29c08de3789e4'],
                            applicability: 'b6f0588f81154714805f11633b3eaea0',
                        },
                    ],
                    columns: 'name,category,price,vendor,dietary_info,active',
                    condition: 'active=true',
                    order: 10,
                    table: 'x_803913_office_0_menu_item',
                    title: 'Active Items',
                },
            ],
        },
        {
            $id: Now.ID['8f38285d13e24448afd5714731e7d6c6'],
            title: 'Line Items',
            order: 40,
            lists: [
                {
                    $id: Now.ID['b2faa828a5cf457f980a426bac2f2eda'],
                    applicabilities: [
                        {
                            $id: Now.ID['cc36c3613cc443e08df72120e117d958'],
                            applicability: 'b6f0588f81154714805f11633b3eaea0',
                        },
                    ],
                    columns: 'request,menu_item,quantity,line_total',
                    condition: '',
                    order: 10,
                    table: 'x_803913_office_0_line_item',
                    title: 'All Line Items',
                },
            ],
        },
        {
            $id: Now.ID['a0f05fc4b5244867a142bb233e7f209d'],
            title: 'Catering Requests',
            order: 10,
            lists: [
                {
                    $id: Now.ID['28fe9f50e41b4a0986d0ae2a25439862'],
                    applicabilities: [
                        {
                            $id: Now.ID['27cbb7a6797c4aab99168ece8091bd69'],
                            applicability: 'b6f0588f81154714805f11633b3eaea0',
                        },
                    ],
                    columns: 'number,party_name,party_date,location,guest_count,status,total_cost',
                    condition: 'status=submitted',
                    order: 30,
                    table: 'x_803913_office_0_request',
                    title: 'Submitted',
                },
                {
                    $id: Now.ID['65f328ae3fca43739930ea6449428e77'],
                    applicabilities: [
                        {
                            $id: Now.ID['b2e9382be0ad4c548b774edbf1dfd923'],
                            applicability: 'b6f0588f81154714805f11633b3eaea0',
                        },
                    ],
                    columns: 'number,party_name,party_date,location,guest_count,status,total_cost',
                    condition: 'status=draft',
                    order: 20,
                    table: 'x_803913_office_0_request',
                    title: 'Draft',
                },
                {
                    $id: Now.ID['b3b1c16baad844a9b65f1692954e9011'],
                    applicabilities: [
                        {
                            $id: Now.ID['960245a652fe4fc9abe3f634a8da5f41'],
                            applicability: 'b6f0588f81154714805f11633b3eaea0',
                        },
                    ],
                    columns: 'number,party_name,party_date,location,guest_count,status,total_cost',
                    condition: 'status=approved',
                    order: 40,
                    table: 'x_803913_office_0_request',
                    title: 'Approved',
                },
                {
                    $id: Now.ID['f1f0a776ec724a488cf7b2e02027a65b'],
                    applicabilities: [
                        {
                            $id: Now.ID['6cd21f1e1e744364ab091d03d6619d7f'],
                            applicability: 'b6f0588f81154714805f11633b3eaea0',
                        },
                    ],
                    columns: 'number,party_name,party_date,location,guest_count,status,total_cost',
                    condition: '',
                    order: 10,
                    table: 'x_803913_office_0_request',
                    title: 'All Requests',
                },
            ],
        },
        {
            $id: Now.ID['c083df873f9e4b05956d7c4119098e8c'],
            title: 'Vendors',
            order: 30,
            lists: [
                {
                    $id: Now.ID['2709809c4b4c4b7493bc8947dd68513d'],
                    applicabilities: [
                        {
                            $id: Now.ID['e633bc420642477e85ae762daad8731d'],
                            applicability: 'b6f0588f81154714805f11633b3eaea0',
                        },
                    ],
                    columns: 'name,phone,email,cuisine_type,active',
                    condition: 'active=true',
                    order: 10,
                    table: 'x_803913_office_0_vendor',
                    title: 'Active Vendors',
                },
                {
                    $id: Now.ID['51b602356f45463cbe25f130634dcb0c'],
                    applicabilities: [
                        {
                            $id: Now.ID['e5e48a7ba72545e79edc43e877366416'],
                            applicability: 'b6f0588f81154714805f11633b3eaea0',
                        },
                    ],
                    columns: 'name,phone,email,cuisine_type,active',
                    condition: '',
                    order: 20,
                    table: 'x_803913_office_0_vendor',
                    title: 'All Vendors',
                },
            ],
        },
    ],
})
