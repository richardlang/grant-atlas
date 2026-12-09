# Grant Atlas

An independent research funding calendar for students, staff and research groups at the Universitat Politècnica de Catalunya. The timeline covers November 2025 through December 2027 and combines the original UPC chart with calls from UPC and funders. Programme details can include milestones beyond the timeline.

## Open the website

Extract the GitHub Pages ZIP and open `index.html` in a browser. The calendar, artwork and font are bundled. Official programme links open the relevant funder or UPC page. Bookmarks stay in the browser in which they were saved. URLs preserve the selected view, filters and open programme.

To find calls taking applications in a given month, choose **Application** under the phase filter and select a month. You can also click a month heading in the timeline. Select a bar or programme name for its full schedule and official source.

## Publish on GitHub Pages

1. Extract the ZIP. Add its **contents** to a GitHub repository, with `index.html` at the top level beside `app.js`, `grants.js`, `styles.css` and the `assets` directory. Commit the files to `main`.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose **main** and **/(root)**, then **Save**.
4. When GitHub finishes deployment, use **Visit site** in the Pages settings. All site assets use relative paths, including on project URLs such as `https://USERNAME.github.io/REPOSITORY/`.

The same files can be placed in a `docs` directory. In that case select **/docs** as the publishing folder. There is no build or installation step.

[GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Maintain the calendar

Edit `grants.js` in the repository root. Each programme has a stable ID for links and bookmarks, a name, a primary applicant group, a funding region, a short description, an official source and a list of periods.

- Use `YYYY-MM` or `YYYY-MM-DD` for inclusive dates. Omit the end for a single milestone. When the source gives a closing time, set `time` to the Barcelona time in 24-hour format.
- Set `timing` to `published` for an official date or `expected` for a forecast. Legacy chart periods default to estimated. Use `label` to identify a route, submission stage or cutoff. Keep period indices stable for existing deep links.
- Use `R0` for bachelor’s and master’s students, `R1`–`R4` for researcher career stages, `TEAM` for research teams and consortia, or `STAFF` for technical and professional staff. Add `alsoFor` to include additional eligible groups in the applicant filter. Programmes appear once in the unfiltered listing.
- An entry with an empty `periods` array and an `undated` explanation appears when browsing without a month or phase filter. For individually advertised vacancies within a published year-round scheme, use a rolling application period.
- Use `application`, `decision` or `start` for the phase. The last two correspond to “resolution” and “incorporation” on the poster.
- Add `cohort` when the source explicitly prints a call year. Leave the field absent when no year is printed.
- Set `rolling: true` on a period for vacancy-based, year-round applications. Set `internalReview: true` on a programme marked with an asterisk in the source.
- Adjust `firstMonth` and `lastMonth` when extending the calendar. Month headings and year selectors follow those bounds.
- Update the relevant official links and the source attribution when publishing a revised edition.

Windows from the chart are month-level estimates. Official notices can give different application dates or introduce additional rounds.

## Credits

The source calendar is published by UPC Talent Hub. Programme descriptions link to official notices. The Barcelona banner is an original illustration. Inter is distributed under the SIL Open Font License included in `assets/inter-license.txt`.

[UPC Talent Hub](https://talenthub.upc.edu/en) · [UPC jobs and current calls](https://talenthub.upc.edu/en/jobs)
