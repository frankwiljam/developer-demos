# FrankVilliam | Demo portfolio

[View portfolio](https://frankwiljam.github.io/developer-demos/) · [Open Tide](https://frankwiljam.github.io/developer-demos/tide.html) · [View File Harbor report](https://frankwiljam.github.io/developer-demos/file-harbor.html)

Open index.html in a browser after extracting the archive. Both examples work offline. Each project includes desktop and mobile screenshots. The projects are fictional demonstrations created with AI assistance, with no client data or claims of paid work.

## Tide

![Tide dashboard](tide.png)

Open tide.html. Change location and export the yearly CSV. Source and generated sample data are in [app.jsx](app.jsx). The production build app.js is included. To rebuild with Node.js, run `npm install` and `npm run build` from the repository root. The CSV retains two decimal places for average order value. The dashboard rounds to whole euros.

## File Harbor

![File Harbor report](file-harbor.png)

Open file-harbor.html for the pre-generated example. To try [the Python program](organize.py), open a terminal in the repository root. Python 3.10+ is the only dependency. On Windows use py instead of python if needed.

    python organize.py
    python organize.py --copy MySample
    python organize.py "C:/Example/Inbox"
    python organize.py "C:/Example/Inbox" --copy "C:/Example/NewArchive"
    python -m unittest -v

Without a folder argument the script creates temporary sample files. Without --copy it only previews the plan. Choose a new output directory outside the input. File content is compared with SHA-256. The first path in sorted order is kept, duplicates refer to that copy, and name collisions are numbered. File contents are copied without file metadata. Use a stable, readable, local directory without links or junctions. Errors can leave a partial output directory. Review before sharing reports, which include relative file names. No files are sent online.
