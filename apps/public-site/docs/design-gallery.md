# Health design gallery

The English and Spanish review routes are `/design` and `/es/design`. They share server components, tokens and local browser enhancements. They are omitted from navigation and the sitemap. Both the page and the response header request no indexing. The route is public to anyone who knows its URL. Keep internal reviews and personal information out of it.

The public site still owns enrollment. The review controls show layout, confirmations and possible responses. They have no form action or account connection. Text fields are read only. County searches use local files and never send search terms. The player is a silent interaction example. Final films and production forms have separate reviews.

## Editing

Change bilingual text in `app/design/content.json` and the adjacent component labels together. Keep the source, date, scope and limits beside each figure. Update both languages in the same change. Spanish needs professional review before public page reuse. Primary actions use the weight, spacing and directional character from the Action component. Text sits on a solid field outside the moving canvas. Focus indicators remain visible.

Run the public site test command from the repository root with `npm run test --workspace @sozorock/public-site`. For a focused run use `node --test apps/public-site/tests/design-page.test.mjs`. The date check fails on a future publication or after its calendar anniversary. Month precision uses the first day of a month. The source date refers to the release or snapshot being shown, not the age of every input to it.

## Map provenance

The map and lookup use the same public data. They are separate from the CB-CAP product. No visit or patient records are involved.

* [HRSA Bureau of Health Workforce](https://data.hrsa.gov/data/download?data=HSCD) published the [primary care HPSA extract](https://data.hrsa.gov/DataDownload/DD_Files/BCD_HPSA_FCT_DET_PC.csv). All rows in this snapshot have a data warehouse creation date of December 12, 2026. The source SHA256 is `1b74521f5147724714fb6e49a85f0fb463ad68b2d919f8af2e70b67f3a8d4f6e`.
* [U.S. Census Bureau](https://www.census.gov/geographies/mapping-files/2025/geo/carto-boundary-file.html) published the [2025 county boundaries at 1 to 20 million](https://www2.census.gov/geo/tiger/GENZ2025/shp/cb_2025_us_county_20m.zip) in May 2026. The source SHA256 is `745a193ddcb63337befa83a55c031c0fdd0c16a66fd12b56e2f274829624bb65`.

For a refresh, verify the publication dates, hashes and HRSA status codes. Filter to Primary Care and Designated. Retain HPSA Geographic, HPSA Geographic High Needs and HPSA Population. Join the five digit Common State County FIPS Code to Census GEOID. Include the 50 states and the District of Columbia. Exclude territories and facilities. Count a county once, using the highest applicable code in this table. A code indicates the type of match and says nothing about severity, appointment availability or program reach.

| Code | Match | Counties or equivalents |
| --- | --- | ---: |
| 3 | Geographic component marked Single County | 811 |
| 2 | Other geographic component | 182 |
| 1 | Population only | 1,596 |
| 0 | No matching designation | 555 |

Keep all 3,144 FIPS strings including leading zeros. The names file pairs Census NAMELSAD with STATE_NAME. The geometry file contains rows of FIPS, class code and closed polygon rings stored as alternating coordinates with the final repeated point omitted. The drawing uses even odd fill. Project NAD83 to EPSG 5070, Alaska to EPSG 3338 and Hawaii to Albers with standard parallels 18 and 22. Fit these separately into a 2400 by 1500 plane. Alaska and Hawaii are insets. Update the Hamilton County focus position and both language tables with any refresh. Confirm the designation still covers the whole county before retaining its fallback statement.

The separate comparison chart uses Table 3 of the [HRSA quarterly report](https://data.hrsa.gov/Default/GenerateHPSAQuarterlyReport) for September 30, 2026. It measures physician need met in designated areas, not the number of counties with a designation. That link rolls forward. Verify the period before updating the chart.

## Release checks

Test at 320, 390, 768 and 1440 CSS pixels. Confirm the skip link, keyboard menu and Escape, pause and resume, reduced motion, captions, transcript, source tables, focus and form states. Search for the Spanish and English names of Hamilton County and for 36041. Disable scripting and confirm the summary, sources, table and transcript remain readable. Rollback is a revert of this isolated gallery change, including the scoped header condition.
