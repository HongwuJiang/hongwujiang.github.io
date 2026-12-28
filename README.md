# Hongwu Jiang · Academic website

This is a standalone English website for GitHub Pages. A build step and a database are unnecessary. The images, PDF, scripts and fonts ship with the site.

## Preview and publish

1. Extract the entire archive and open `index.html`. Try the research links, People section and Join Us page. Secure HTTPS hosting provides the best clipboard support.
2. To preview with a local server, run `python -m http.server 8000` in the extracted directory. Open [the local site](http://localhost:8000/).
3. To update an existing GitHub Pages site, copy the contents of this folder into the configured Pages directory on a working branch. Keep `index.html`, `join.html`, the PDF, scripts, stylesheet and `assets/` at the same level. Preserve existing domain settings, old downloadable files, and any paths still in use. Keep the repository's existing README if preferred.
4. Check the current openings, member details, image permissions and links before merging into the publishing branch. Test the published pages on a phone and a desktop.

## Research Areas

The three illustrations are separate files in `assets/`. Replace `memory.webp` for Memory-Centric Computing, `asic.webp` for Efficient ASIC Design or `codesign.webp` for Algorithm-Hardware Co-Design. A 2.5:1 aspect ratio works well. The images scale to fit the card without cropping.

## Chip Gallery

The Chips link opens the gallery between Research Areas and Recent News. The gallery uses the supplied die photos for R-RAC, TOKCIM and the ADC-Free RRAM Macro.

1. Put each approved die micrograph in `assets/chips/`. Keep the full boundary of the die in frame. JPG, PNG and WebP are supported.
2. Open `chips.js` and edit the corresponding `photo` field. For example, use `photo: 'assets/chips/r-rac.jpg'` for R-RAC. File paths are case-sensitive. A photo replaces just that entry's artwork. A missing file falls back to the labeled illustration where one exists.
3. Edit `name`, `description`, `process` and optionally `area` with units. You can add `alt` with a description. The `paper` value points to a record ID in `publications.js` and supplies the venue, year and link. For another chip, add a record with its own photo and omit the `illustration` property.
4. If you prefer to suppress all placeholder art before public release, remove the `illustration` fields in `chips.js` after adding your photos. The Efficient ASIC Design image in Research Areas is independent of the gallery.

## Group Photos

The Photos link opens the group photo gallery between People and Teaching. The supplied 2025 photo is displayed here.

1. Add approved photos to `assets/group/`. Check permissions for everyone pictured and remove location metadata.
2. In `group-photos.js`, fill in one record per photo. For example, use `photo: 'assets/group/group-01.jpg'`. Fill in the optional English `caption`, `date` and accessible image description `alt`. The first three entries are ready for use. Add more as needed.
3. The campus illustration disappears automatically when at least one group photo is available. One photo gets a full row. Additional photos form a responsive grid in file order.
4. Select a thumbnail to view the full image. Use Previous and Next, the left and right arrow keys, or swipe on a touchscreen to change images. Press Escape or use the close button to return to the thumbnail.

## Add a student photo

1. Use a photo approved by the student for public display. A square crop at 600 by 600 pixels or larger works well. Remove geolocation metadata.
2. Place the file in `assets/students/` and edit the corresponding entry in `students.js`. For example, set `photo: 'assets/students/ruihao-he.jpg'`. Paths are case sensitive. Empty or unavailable images fall back to initials.
3. The supplied photos of Ruihao He, Shaoxuan Li, Yucheng Cai and Zhengxi Yan use individual framing rules under `.avatar img` in `style.css`. When replacing an image, check how the new photo fits the circular frame. Optional fields are `focus` for a short research description, `education` for a previous degree, `website` for a full HTTPS address and `email` for an institutional address. Omit fields that should stay private.
4. Use `group: 'phd'`, `group: 'mphil'` or `group: 'alumni'`. Enter `start` as a quoted year or year and month, e.g. `'2025-09'`. For graduates, add `end` and `degree`. Match the spelling of each name in the publication list to enable automatic paper links.
5. Keep each name in matching quotes and separate entries with commas. Save the file and refresh. Only groups with members appear under People. Check the image and links. If the roster disappears, check the syntax with `node --check students.js` if Node.js is installed.

## Maintain the content

- Edit `index.html` for the academic profile, openings, research descriptions, news, honors, teaching and professional service. Keep `join.html` in sync when updating opportunities, including the subject lines in the email links.
- Replace `Hongwu-Jiang-CV.pdf` with the latest public academic CV under the same name. It is maintained separately from the publication list. Exclude personal phone numbers and private documents.
- Add publications in display order to `publications.js`. Use commas and spaces between authors, a plain DOI string or a full publication link, and a type of `journal`, `conference` or `chapter`. Set `selected` to true to feature a record. The optional `code`, `pdf` and `award` fields attach resources or honors.
- Assign one or more entries in `topics` using `memory`, `asic` and `codesign`. Cross-referenced records need an `id` matching the `data-paper` value on the homepage. To add venue names for BibTeX, edit the venue mapping in `site.js`.
- `style.css` controls the layout, typography and colors. `gallery.js` handles the two galleries and their shared viewer. `navigation.js` handles the shared mobile menu. `site.js` renders the roster and publication list and handles search, filters and citations.

## Sources and assets

The faculty portrait and existing profile details come from [Hongwu Jiang’s homepage](https://hongwujiang.github.io/). The publication list draws on the supplied CV, publisher records and [DBLP](https://dblp.org/pid/252/3109.html) bibliographic metadata (CC0). The [ACM TODAES Ising machine article](https://doi.org/10.1145/3816256) is featured in Selected. The separate ISCAS 2026 paper keeps the ID `ising` for the May news item. The [IEEE CASS profile](https://ieee-cas.org/contact/hongwu-jiang) lists Nano-Giga TC membership. The R-RAC author list follows the [ESSERC 2026 program](https://epapers2.org/esserc2026/ESR/session_view.php?session_id=41). Its [DOI](https://doi.org/10.1109/ESSERC71398.2026.11781901) links to the publication. The Google Scholar link leads to the live profile.

The [campus photograph](https://ugadmissions.hkust-gz.edu.cn/img/school/campus/1.jpg) comes from HKUST(GZ) Undergraduate Admissions and is credited in the homepage footer. Confirm reuse permission before public release or replace `assets/campus.jpg` with an authorized image and update the credit. The three Research Areas use the supplied blue line drawings. The optional fallback illustrations are separate from the actual die photos and group photo. The fallback campus watercolor depicts fictional people. Inter and Source Serif 4 license files are in `assets/fonts/`.
