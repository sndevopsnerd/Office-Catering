import { action, Flow, trigger, wfa } from '@servicenow/sdk/automation'

Flow(
    {
        $id: Now.ID['e6e1cd1ce525441495ecbe96b1a2e346'],
        name: 'Catering Request Submission Notification',
        internalName: 'catering_request_submission_notification',
        runAs: 'system',
        masterSnapshot: '191b50d52f3c57101e77118a6fa4e382',
    },
    wfa.trigger(
        trigger.record.updated,
        {
            $id: Now.ID['9d674e65ade54ac7b6ed49e77627b8d3'],
        },
        {
            table: 'x_803913_office_0_request',
            run_when_user_list: [],
            run_when_setting: 'both',
            run_flow_in: 'background',
            run_on_extended: 'false',
            condition: 'status=submitted',
            run_when_user_setting: 'any',
            trigger_strategy: 'unique_changes',
        }
    ),
    (_params) => {
        wfa.action(
            action.core.sendEmail,
            {
                $id: Now.ID['ea3c5355f87c4a10a1a682c3659597d5'],
            },
            {
                table_name: 'x_803913_office_0_request',
                watermark_email: true,
                ah_subject: `Catering Request ${wfa.dataPill(_params.trigger.current.number, 'string')} Submitted`,
                ah_body:
                    'Your catering request has been submitted and is pending review. You will be notified when it is approved or rejected.',
                record: wfa.dataPill(_params.trigger.current, 'reference'),
                ah_to: wfa.dataPill(_params.trigger.current.requested_by.email, 'string'),
            }
        )
        const approval = wfa.action(
            action.core.askForApproval,
            {
                $id: Now.ID['a3f1c2d4b5e64a7c8d9e0f1a2b3c4d5e'],
            },
            {
                record: wfa.dataPill(_params.trigger.current, 'reference'),
                table: 'x_803913_office_0_request',
                approval_reason: 'Vendor Manager approval required for catering request',
                approval_conditions: wfa.approvalRules({
                    conditionType: 'OR',
                    ruleSets: [
                        {
                            action: 'ApprovesRejects',
                            conditionType: 'AND',
                            rules: [
                                [
                                    {
                                        ruleType: 'Any',
                                        users: [],
                                        groups: [
                                            wfa.dataPill(
                                                _params.trigger.current.vendor.vendor_manager_group,
                                                'reference'
                                            ),
                                        ],
                                        manual: false,
                                    },
                                ],
                            ],
                        },
                    ],
                }),
                due_date: wfa.approvalDueDate({
                    action: 'reject',
                    dateType: 'actual',
                    date: '{}',
                    duration: 5,
                    durationType: 'days',
                    daysSchedule: '',
                }),
            }
        )
        wfa.flowLogic.if(
            {
                $id: Now.ID['b4a2d3e5c6f74b8d9eaf1b2c3d4e5f6a'],
                condition: `${wfa.dataPill(approval.approval_state, 'choice')}=approved`,
                annotation: '',
            },
            () => {
                wfa.action(
                    action.core.updateRecord,
                    {
                        $id: Now.ID['c5b3e4f6d7a85c9eafb02c3d4e5f6a7b'],
                    },
                    {
                        table_name: 'x_803913_office_0_request',
                        record: wfa.dataPill(_params.trigger.current, 'reference'),
                        values: TemplateValue({
                            status: 'approved',
                        }),
                    }
                )
            }
        )
        wfa.flowLogic.elseIf(
            {
                $id: Now.ID['d6c4f5a7e8b96dafb0c13d4e5f6a7b8c'],
                condition: `${wfa.dataPill(approval.approval_state, 'choice')}=rejected`,
                annotation: '',
            },
            () => {
                wfa.action(
                    action.core.updateRecord,
                    {
                        $id: Now.ID['e7d5a6b8f9ca7eb0c1d24e5f6a7b8c9d'],
                    },
                    {
                        table_name: 'x_803913_office_0_request',
                        record: wfa.dataPill(_params.trigger.current, 'reference'),
                        values: TemplateValue({
                            status: 'rejected',
                        }),
                    }
                )
            }
        )
        wfa.action(
            action.core.log,
            {
                $id: Now.ID['46097ca3fa8848efb32e17c5b3af8b51'],
            },
            {
                log_level: 'info',
                log_message: `Catering Request ${wfa.dataPill(_params.trigger.current.number, 'string')} submitted`,
            }
        )
    }
)
