import React from "react";
import { RecordProvider } from "@servicenow/react-components/RecordContext";
import { FormActionBar } from "@servicenow/react-components/FormActionBar";
import { FormColumnLayout } from "@servicenow/react-components/FormColumnLayout";

interface Props {
  onBack: () => void;
}

export default function RequestCreate({ onBack }: Props) {
  return (
    <RecordProvider
      table="x_803913_office_0_request"
      sysId="-1"
      isReadOnly={false}
    >
      <FormActionBar onUiActionBarClicked={() => onBack()} />
      <FormColumnLayout />
    </RecordProvider>
  );
}
