# NestQ: Where is your nest?

**NestQ helps someone new to Boston choose a neighborhood before an apartment, using dated public records and asking rents.**

Live site: **[nestq.org](https://nestq.org/)**

## What you can do there

- **Start with the area.** One guide for each of Allston, Brighton, Fenway, Back Bay and Mission Hill: rent spread, trains, weather, bikes and what is nearby.
- **See the place.** A living 3D map drawn from real building outlines and measured heights, with live trains and buses: [nestq.org/#map](https://nestq.org/#map).
- **Look at homes with the same evidence each time.** 640 homes, each with its matched building, its asking rent next to the federal fair rent for that ZIP code, walking times and the City's records for the building.
- **Check a building before you sign.** Type a Boston address and read what the City has on record for it, across 79,812 residential buildings.
- **Ask questions.** Ask NestQ answers from these records and says when it does not know.

## Main pages

- [Home](https://nestq.org/): tell NestQ what you want, then explore homes
- [Neighborhoods](https://nestq.org/#neighborhoods): the five area guides
- [The living map](https://nestq.org/#map): the 3D map on its own page
- [Check a building](https://nestq.org/#landlords): City records for a Boston address
- [Boston neighborhoods compared](https://nestq.org/neighborhoods/): public records for every Boston neighborhood, side by side
- [Renting in Allston](https://nestq.org/neighborhoods/allston/): rents, transit, records, pros and cons
- [Renting in Brighton](https://nestq.org/neighborhoods/brighton/): rents, transit, records, pros and cons
- [Renting in Fenway](https://nestq.org/neighborhoods/fenway/): rents, transit, records, pros and cons
- [Renting in Back Bay](https://nestq.org/neighborhoods/back-bay/): rents, transit, records, pros and cons
- [Renting in Mission Hill](https://nestq.org/neighborhoods/mission-hill/): rents, transit, records, pros and cons
- [Renting near Boston's colleges](https://nestq.org/near/): distances and rents around each campus
- [How renting in Boston works](https://nestq.org/renting/): September 1, broker fees, deposits, heat, tours, checking a building
- [What Boston apartments ask](https://nestq.org/boston-rent-prices/): asking rents by area and bedroom count, with method and limits
- [How to pronounce Boston place names](https://nestq.org/boston-place-names/): with sources and a short glossary
- [About NestQ](https://nestq.org/about/): the team, every source and the limits
- [How the living map works](https://nestq.org/how-the-living-map-works/): an article for developers
- [Design case study](https://nestq.org/case-study/): how the product was researched and designed

## Data and licences

Every number on the site comes from a public source, recorded with its address, licence, retrieval time and checksum. The full table, with dates, is on the [About page](https://nestq.org/about/).

| Source | Used for | Licence |
| --- | --- | --- |
| [MAPC](https://www.mapc.org/) Metro Boston Rental Listings | Asking rents seen in September 2026 | No public terms found for this file |
| [City of Boston open data](https://data.boston.gov/) (Property Assessment, RentSmart, Building and Property Violations, Open Space, roofprints) | Building records through December 3, 2026, parks, building heights | Open Data Commons Public Domain Dedication and License (PDDL) |
| [HUD USER](https://www.huduser.gov/portal/datasets/fmr.html) Small Area Fair Market Rents | Fair rent by ZIP code and bedroom count | Not specified (U.S. federal data) |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Streets, places, walking and biking routes | © OpenStreetMap contributors, Open Database License (ODbL) 1.0 |
| [MassGIS](https://www.mass.gov/info-details/massgis-data-building-structures-2-d) Building Structures (2-D) | Building outlines on the map | Not specified |
| [MBTA](https://www.mbta.com/developers/v3-api) V3 API | Stations, live trains and buses | MassDOT Developers License Agreement. Data provided by MassDOT/MBTA |
| [National Weather Service](https://www.weather.gov/documentation/services-web-api) | Weather on the map | U.S. Government work, public domain |

Map tiles are served by [OpenFreeMap](https://openfreemap.org/) from OpenStreetMap data.

## Limits

- **The rents are asking rents from ads seen in September 2026.** Whether a home is available today is unknown.
- **A complaint or violation on record is not a repair status.** "No records found" is not a clean bill of health.
- **An owner of record is not necessarily the landlord** or the person responsible for the building.
- **Homes and full records cover five areas:** Allston, Brighton, Fenway, Back Bay and Mission Hill. Any Boston address can be checked against City records.
- **No overall score.** Each home gets separate ratings, and estimates carry a label.
- NestQ is a student project. It is not an official service of any university, landlord, broker or government agency, and none of them endorses it.

## About this repository

This repository holds only the built website: the HTML, scripts, styles and data files that GitHub Pages serves at nestq.org. Each publish replaces every file, so changes made here by hand are overwritten. The source code is kept in a separate, private repository. `build-info.json` at the site's root names the source commit that is live.

## Team

Built by Siyu Yang, Vedant Kejariwal and Dhruv Arora for BU Spark! XC475, Fall 2026. The design story is in the [case study](https://nestq.org/case-study/).

## Report a problem

Found a mistake, or a record that looks wrong? Write to the team from the site's [Contact page](https://nestq.org/#contact). Please include the address of the page and what you expected to see.

## Credits

- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, available under the Open Database License. Tiles by [OpenFreeMap](https://openfreemap.org/).
- Building records, parcels, parks and roof heights: City of Boston, [Analyze Boston](https://data.boston.gov/), Open Data Commons Public Domain Dedication and License (PDDL).
- Building footprints: MassGIS (Bureau of Geographic Information), Commonwealth of Massachusetts.
- Transit data provided by MassDOT/MBTA.
- Rental listings: Metropolitan Area Planning Council (MAPC). Fair market rents: HUD USER. Weather: National Weather Service.
- Icons: Microsoft Fluent Emoji (MIT).
