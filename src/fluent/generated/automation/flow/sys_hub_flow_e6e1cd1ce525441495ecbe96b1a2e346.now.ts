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
