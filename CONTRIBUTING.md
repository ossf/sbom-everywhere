# Make your first contribution

SBOM Everywhere maintains a searchable catalog of software bill of materials
(SBOM) tools and a wiki about using SBOMs. You can make a small correction
from your browser with a GitHub account.

## Choose a change

* **Catalog** — Find the tool by its `Name` in
  [public/data.yaml](SBOM-Catalog/public/data.yaml). For example, to fix a
  broken link, edit the address in that tool's entry. Keep the indentation
  and check the new link. To add a tool, follow the
  [catalog guide](SBOM-Catalog/contribute.md#how-to-add-your-tool).
* **Wiki** — Open the [wiki source](SBOM-wiki) and choose the Markdown file
  for the page you want to change. For example, edit
  [faq.md](SBOM-wiki/faq.md) to improve an answer on the FAQ page.

If you're unsure about a change, [check existing issues](https://github.com/ossf/sbom-everywhere/issues)
or ask in the [SBOM Everywhere Slack channel](https://openssf.slack.com/archives/C03GKSYFRC0).

## Suggest an edit on GitHub

1. Open the file and select the pencil icon. If GitHub asks you to fork
   the repository, create the fork. This gives you a copy where you can
   save your changes.
2. Edit the file and review the diff. For Markdown, use the preview to
   check headings and links.
3. Select **Commit changes** and describe the edit. Save it on a new branch
   in your fork so you can update it during review.
4. Open a pull request from your branch to `ossf/sbom-everywhere` on `main`.
   Check **Files changed** for unrelated edits. Explain what you changed
   and include a source for any tool capabilities you added.
5. Check the results of the automated checks on the pull request. To
   address feedback, edit the file on the same branch in your fork.
   The pull request updates automatically.

## Preview locally

If you have Git, Node.js LTS and npm, clone your fork and open a terminal
in the repository root. Choose one of the following projects.

### Catalog

```sh
cd SBOM-Catalog
npm ci
npm run dev
```

Open the local URL printed by Vite, including `/catalog/`. Look up the
tool you changed and check its details. Stop the server with Ctrl+C,
then run `npm run test -- --run` and `npm run build` in the same directory.

### Wiki

```sh
cd SBOM-wiki
npm ci
npm run dev
```

Open the local URL printed by VitePress and visit the edited page.
For example, open `/faq` to check changes to `faq.md`. Stop the server
with Ctrl+C and run `npm run build` to check the generated site.
