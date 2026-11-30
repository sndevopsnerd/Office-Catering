# Office Party Catering (ServiceNow Fluent app)

- Scope: `x_803913_office_0`; scopeId: `2f860f742fbc93101e77118a6fa4e3e1` (must match `now.config.json`; a different scopeId makes `install` fail with "scope already taken").
- Custom tables: `x_803913_office_0_menu_item`, `_line_item`, `_request`, `_vendor` (defined in `src/fluent/generated/data/table/`).
- Instance: PDI `dev421149.service-now.com`, auth alias `devoauth`.

## Table-type augmentation (do not delete)
`@types/servicenow/fluent/tables.d.ts` registers the custom tables in `Now.Internal.Tables`. Without it the flow `sys_hub_flow_e6e1cd1ce525441495ecbe96b1a2e346.now.ts` fails to build (TS4111/TS18046 on `params.trigger.current`). The build only loads this exact path; a `.d.ts` under `src/fluent/` is ignored.
- `now-sdk dependencies` may overwrite it. Use `npm run types`, which restores it from `scripts/fluent-tables.d.ts`. Keep both copies identical.
- If you add a table, add it to both copies.

## Gotchas
- `now-sdk transform` overwrites `src/client` with the instance's code. Don't run it over local client edits.
- `FormActionBar` has no `onSubmit`/`onCancel`; use `onUiActionBarClicked`.
- Don't hand-edit generated Fluent files; the parser rejects bracket access and casts in `wfa.dataPill`.
- Verify with `npx @servicenow/sdk build` before `npx @servicenow/sdk install`.
