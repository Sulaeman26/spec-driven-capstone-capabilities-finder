# Quickstart validation

From the project directory with Node 20.19+ or 22.12+:

```sh
npm ci
npm test -- --runInBand
npm run build
npm run dev
```

1. Open the Vite localhost URL; verify the fictional-data notice and samples.
2. Search `REACT`, select React, then search a nonexistent name for no results.
3. Clear controls; use Tab/Shift+Tab/Enter to add a fictional profile. Blank name
   or comma-only skills must show errors and focus the first invalid input.
4. Save `Taylor Example` with `React, Facilitation`; omit summary.
5. Edit Taylor, add a summary, save, then refresh; values and count must persist.
6. Edit/cancel; verify stored values are unchanged and focus returns appropriately.

Storage failures and malformed data are covered non-destructively by automated
tests. If checking manually, use a separate browser context, never overwrite
someone's existing data. See [UI/storage contract](contracts/ui-storage.md).
