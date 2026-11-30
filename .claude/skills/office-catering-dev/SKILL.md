---
name: office-catering-dev
description: Development, build, and deployment guardrails for the Office Party Catering ServiceNow SDK application (scope x_803913_office_0). Use whenever modifying Fluent metadata, React UI components, Flow definitions, dependencies, or deploying to dev421149.service-now.com.
---

# Office Party Catering — ServiceNow SDK Development Skill

## Application Identity
- **App Name:** Office Party Catering
- **Scope:** `x_803913_office_0`
- **Scope ID (`sys_id`):** `2f860f742fbc93101e77118a6fa4e3e1`
- **Target Instance:** `dev421149.service-now.com` (auth alias: `devoauth`)
- **Custom Tables:**
  - `x_803913_office_0_menu_item`
  - `x_803913_office_0_line_item`
  - `x_803913_office_0_request`
  - `x_803913_office_0_vendor`

## Critical Guardrails (Do Not Violate)

1. **Protect `@types/servicenow/fluent/tables.d.ts`:**
   - The Flow Designer definition (`src/fluent/generated/automation/flow/sys_hub_flow_e6e1cd1ce525441495ecbe96b1a2e346.now.ts`) relies on all four custom tables being registered in `Now.Internal.Tables` via `Helper<typeof ...>` inside `@types/servicenow/fluent/tables.d.ts`.
   - Without this registration, `now-sdk build` fails with `TS4111` and `TS18046` on `_params.trigger.current` data pills.
   - **Rule:** Never run `now-sdk dependencies` without immediately restoring `@types/servicenow/fluent/tables.d.ts` from backup (`types-backup/tables.d.ts` or git history) and adding any newly created tables to it.

2. **Never Re-run `now-sdk transform` Blindly:**
   - The legacy XML folder (`2f860f742fbc93101e77118a6fa4e3e1/`) contains pre-migration metadata. Running `transform` overwrites `src/client/` and regenerated `.now.ts` files.
   - **Rule:** Treat Fluent (`src/fluent/`) and React (`src/client/`) as the single source of truth. Only use `transform` for isolated, targeted records if an emergency hotfix was made directly on the instance.

3. **Preserve `keys.ts` and `scopeId`:**
   - Never alter `"scopeId": "2f860f742fbc93101e77118a6fa4e3e1"` in `now.config.json`.
   - Never delete entries from `keys.ts` for active tables, choices, dictionary entries, or flows—removing keys causes `now-sdk install` to delete those records from the instance.

4. **React UI Component Conventions (`src/client/`):**
   - Use `@servicenow/react-components` v2+ prop signatures: `<FormActionBar>` uses `onUiActionBarClicked={() => ...}` (not the legacy `onCancel` prop).
   - Always check `.d.ts` definitions under `node_modules/@servicenow/react-components/` before adding new component props.

## Standard Workflow

1. **Before Editing Metadata:** Run `npx @servicenow/sdk explain <api-or-construct>` if unsure of Fluent DSL syntax for the installed SDK version (`4.14.3`).
2. **Adding a New Table:**
   - Define the `Table()` in `src/fluent/`.
   - Register the new table in `@types/servicenow/fluent/tables.d.ts` using `Helper<typeof ...>` (and update the backup copy).
3. **Build & Verify:**
   ```bash
   npx @servicenow/sdk build


