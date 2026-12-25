# Afia’s Reading Adventure

Extract the `afia-readings` folder to your Desktop. Open `index.html` to try Lesson 1 offline. Keep the files together.

## Connect and publish

The included Git repository is initialized on `main` with `origin` set to [syediu/afia-readings](https://github.com/syediu/afia-readings). No files have been pushed. Open a terminal inside this folder and check the remote.

```sh
git remote -v
git ls-remote origin
```

If your extractor skipped the hidden `.git` folder, first run `git init`, `git symbolic-ref HEAD refs/heads/main` and `git remote add origin https://github.com/syediu/afia-readings.git` in this folder. Then repeat the checks.

If the second command succeeds with no output, the remote is empty. To upload the project, run the following commands. If you see existing branches, clone the remote separately first and merge the website files into that copy. Keep the existing history.

```sh
git add index.html assets lessons README.md .nojekyll .gitignore
git commit -m "Add Afia's first reading lesson"
git push -u origin main
```

In [Pages settings](https://github.com/syediu/afia-readings/settings/pages), choose **Deploy from a branch → main → / (root) → Save**. After deployment, select **Visit site**. The default address is `https://syediu.github.io/afia-readings/`.

Treat published files as public. Keep personal photos and private notes out of the project. The last card is saved in each browser separately and does not sync between devices.

## Add a lesson

1. Copy `lessons/01-first-words.js` to a new file such as `lessons/02-next-words.js`. Change the unique `id`, title, intro, headings, guide, story and prompts. Each lesson ID doubles as its bookmark key.
2. Edit the activities inside `build()`. Each `section()` sets a title, minutes and coaching note. Give each section a matching short entry in `headings`. Use `word()` for text, `panel()` for activities and `pick()` for choices. Keep the final celebration. The three picture cards currently support mat, sat and cat.
3. In `index.html`, insert the line below after Lesson 1 and before `reader.js`. Script order determines lesson numbers.

```html
<script src="./lessons/02-next-words.js"></script>
```

4. Reload the page and select **Lessons**. Try the new cards, check the guide and test on a phone. Then publish updates from your local project folder.

```sh
git add lessons index.html assets
git diff --cached --stat
git commit -m "Add Lesson 2"
git push
```

GitHub Pages republishes after each push to the configured branch. [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
