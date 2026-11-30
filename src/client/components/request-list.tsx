import React from "react";
import { NowRecordListConnected } from "@servicenow/react-components/NowRecordListConnected";

interface Props {
  onSelectRequest: (sysId: string, number: string) => void;
  onNewClicked: () => void;
}

export default function RequestList({ onSelectRequest, onNewClicked }: Props) {
  return (
    <NowRecordListConnected
      table="x_803913_office_0_request"
      listTitle="Catering Requests"
      columns="number,party_name,party_date,location,guest_count,status,total_cost"
      onRowClicked={(e: any) => {
        const { sys_id, number } = e.detail.payload;
        onSelectRequest(sys_id, number);
      }}
      onNewActionClicked={onNewClicked}
      limit={25}
    />
  );
}
