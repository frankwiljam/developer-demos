# FrankVilliam | Demo portfolio

[View portfolio](https://frankwiljam.github.io/developer-demos/) · [Open Tide](https://frankwiljam.github.io/developer-demos/tide.html) · [View File Harbor report](https://frankwiljam.github.io/developer-demos/file-harbor.html)

Open index.html in a browser after extracting the archive. Both examples work offline. Each project includes desktop and mobile screenshots. The projects are fictional demonstrations created with AI assistance, with no client data or claims of paid work.

## Tide

![Tide dashboard](assets/tide.png)

The [React and TypeScript dashboard](tide/src/App.tsx) compares two half-years across three stores. [Monthly aggregation](tide/src/lib/analytics.ts) computes average order value from total revenue and orders. [CSV export](tide/src/lib/csv.ts) uses the same filtered rows as the dashboard.

- [Components](tide/src/components) render the chart, metric cards and table.
- [Hooks](tide/src/hooks) track the responsive chart breakpoint.
- [Sample data](tide/src/data/sales.ts) generates repeatable monthly records.
- [Tests](tide/tests) cover weighted averages, filters and CSV output.

Use Node.js 24 and run these commands from the repository root.

```sh
npm ci
npm run check
```

The check formats nothing. It verifies formatting, runs tests, checks types and bundles the app. Use `npm run format` to apply formatting. Commit the rebuilt `assets/tide.js` with source changes so the offline copy and GitHub Pages stay in sync.

## File Harbor

![File Harbor report](assets/file-harbor.png)

The [Python package](file_harbor) works locally with Python 3.10+ and the standard library. The [planner](file_harbor/planning.py) assigns destinations before the [archive writer](file_harbor/archive.py) copies anything. The [report renderer](file_harbor/reports.py) embeds the [templates](file_harbor/templates) in a standalone report. The original `python organize.py` command still works.

Run from the repository root. Replace the example paths with your own.

```sh
python -m file_harbor
python -m file_harbor --copy MySample
python -m file_harbor "C:/Example/Inbox"
python -m file_harbor "C:/Example/Inbox" --copy "C:/Example/NewArchive"
python -m unittest discover -v
```

Regenerate the public example with `python scripts/build_sample.py`. The script only uses [fictional inputs](file_harbor/sample.py).

Without a folder argument the script creates temporary sample files. Without --copy it only previews the plan. Choose a new output directory outside the input. File content is compared with SHA-256. The first path in sorted order is kept, duplicates refer to that copy, and name collisions are numbered. File contents are copied without file metadata. Use a stable, readable, local directory without links or junctions. Errors can leave a partial output directory. Review before sharing reports, which include relative file names. No files are sent online.
