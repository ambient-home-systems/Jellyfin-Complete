# Changelog

Versions follow [semantic versioning](https://semver.org). The release workflow publishes the section matching a tag as that release's notes. 0.5.0 is the first published release.

## 0.24.2 — 17 Dec 2026

A pass over colour, type and style (ADR-053). Nothing about what the app does to Jellyfin has changed.

- **Calmer lists.** Collection names in Collections and on Home are underlined only when you point at them. A collection's everyday status is plain text, so *3 to approve* and *source failing* stand out.
- **One bold.** Names and figures picked out in text share one weight, where before the same name was heavier on some pages than others.
- **Library health's figures** are set like the date in *Next change*: heavy and narrow.
- **Small fixes:** code is one size everywhere; the rail's *Approving everything first* is no longer yellow text (its yellow dot says it).

## 0.24.1 — 16 Dec 2026

A second pass over how the app looks (ADR-052). Nothing about what it does to Jellyfin has changed.

- **Library health lists the serious findings first.** Findings are grouped by what's wrong: a file that may be a different film comes first, missing posters last. Each group says how many it holds and why it matters.
- **Missing titles uses the whole page** when Radarr or Sonarr isn't connected. Its pages have *Previous* and *Next* buttons, and the database IDs are quieter.
- **Inbox on a phone:** *Approve*, *Snooze* and *Dismiss* sit on one line.
- **Settings → Extras:** small spacing fixes.
- **Docs:** the decision record for 0.24.0 is ADR-051, not a second ADR-048.

## 0.24.0 — 16 Dec 2026

A pass over how the app looks and feels (ADR-051). Nothing about what it does to Jellyfin has changed.

- **Posters where the collections are.** The app has made its own posters since 0.19.0, but only a collection's own page showed one.
  - **Collections:** every row shows its poster. A collection that's off shows it faded.
  - **Home:** *Next change* shows the posters of what appears next. **Inbox:** each group of changes shows its collection's poster.
  - **A collection's Titles:** each title shows its poster from Jellyfin. A title with none keeps its name in the frame.
  - Lists get small copies (a few KB each), made once and kept in memory, so a page of thirty collections doesn't fetch thirty full posters.
- **Jump box.** Press **Ctrl K** (**⌘K** on a Mac) or **/** on any page, or choose **Jump to…** in the side menu. Type part of a page's or collection's name, then Enter.
- **Sign-in and setup pages** show six of the ready-made collections with their dates beside the form. They're the same on every install and show nothing about yours.
- **Yellow means "next" or "selected" again.**
  - A collection's on/off switch is black when on, not yellow, so a page of nineteen switches isn't a page of yellow.
  - The Inbox's bar of actions is plain until you tick something. Then it turns yellow and says how many are ticked.
- **Smaller fixes**
  - Collections: switches, names and statuses now line up in each row, and the families you haven't turned on read as one list instead of five blocks with large gaps.
  - Home's year strip: collections that follow each other keep a gap, and today's date stays readable over them.
  - Tabs beside a page's title (Inbox, Collections) sit on the title bar's rule.
  - Inbox: "Its dates begin 2026-12-26" now reads "Its dates begin Sat 26 Dec".
  - Buttons, rows and menus ease between states, and moving between pages cross-fades. Both are off when your system asks for reduced motion.
- The README shows the app.

## 0.23.0 — 30 Nov 2026

- **Missing titles: a title you pick is sent even if it isn't out yet.** An announced movie was skipped as "not released yet", so there was no way to put one in Radarr to keep track of it.
  - This covers **Send to Radarr/Sonarr**, **Add to Inbox instead** and Claude's `send_missing_titles`.
  - Leave **Minimum availability** on Released: Radarr monitors the movie and starts looking for it once it's released.
  - The Settings rule, now worded **Only suggest titles that are already released**, still holds back the sends that runs suggest.

## 0.22.2 — 20 Nov 2026

- **Missing titles: shorts that IMDb calls a "video" are left out.** A short released on disc (The Turbo-Charged Prelude for 2 Fast 2 Furious, Los Bandoleros, Fast & Furious 6: Take Control) has IMDb's type "video", the same as a full-length direct-to-video movie, so 0.22.0 kept it.
  - The app now also keeps IMDb's runtime and genres for each listed title. A title under the genre Short, or under 40 minutes, is left out.
  - This needs no TMDb key and no extra requests: both come with the list. IMDb lists are read again on the next run, so the change shows after one run.
  - A movie with no runtime yet (Fast Forever, 2028) stays listed.
- One movie whose runtime TMDb couldn't give no longer stops that run's remaining runtime lookups.

## 0.22.1 — 16 Nov 2026

- **Missing titles: shorts from MDBList, TMDb and Letterboxd lists are left out too.** Those lists don't say what kind each title is, so the app now asks TMDb for each missing movie's runtime. A movie under 40 minutes is a short, and is no longer listed or suggested for Radarr.
  - Needs a TMDb key. A movie with no runtime on TMDb (often one not released yet) stays listed.
  - Each run looks up to 1,500 runtimes, collections showing now or soon first, and keeps each answer for six months. A large backlog clears over a few runs; the first run after updating takes a few minutes longer.
  - Opening a page of Missing titles also fills in runtimes for the rows it shows, with their posters.

## 0.22.0 — 16 Nov 2026

- **Missing titles lists films and series only.** IMDb lists and keyword searches also name shorts, TV specials, video games and music videos. Those no longer appear under Missing titles, and are never suggested for Radarr or Sonarr.
  - The app now keeps IMDb's own title type for each listed title. Lists read before this update are read again on the next run, so the change shows after one run.
  - A short you already own stays in its collection; only what's *missing* is filtered.
  - Lists from MDBList, TMDb and Letterboxd don't say what kind of title each is, so those are listed as before.
- **Posters on Missing titles.** Each row shows the title's poster from TMDb (needs a TMDb key). A poster is looked up the first time its row is shown, then kept for a month. A title TMDb has no poster for shows an empty frame.
- A one-sentence notice with a link ("Connect Radarr to see…") reads as one sentence again, not two columns.

## 0.21.4 — 14 Nov 2026

- **Recently Added Movies: an upgrade of a file Radarr never imported is not an arrival.** 0.21.3 left films like Avengers: Endgame in: added to Radarr with their file already attached (no import logged), then fetched again as a 4K upgrade.
  - When the first import Radarr knows of **replaced a file** (Radarr logs "movie file deleted: upgrade" at the same moment), that film was already yours. It never counts as recently added.
  - 0.21.2 dated such a film from when it was added to Radarr. After a reorganisation that's a few days back for every film, so it still looked new.
  - A film Radarr fetched with nothing to replace (Toy Story, grabbed and imported on 31 Oct) keeps its date.
  - The run's log now says how films were dated: fetched by Radarr, never fetched, or first seen being upgraded.

## 0.21.3 — 14 Nov 2026

- **Recently Added Movies: a file Radarr didn't fetch is not an arrival.** 0.21.2's fix missed films that were brought into Radarr by hand during a library reorganisation and upgraded a few days later.
  - A film now counts as arriving only when Radarr **fetched** it: its first import has a "grabbed" before it.
  - A first import with no grab before it is a file that already existed (imported by hand, or by a library import). It never counts as recently added, however it's upgraded afterwards. Nor does a file Radarr has with no import in its history.
  - When such a file really arrived can't be known from Radarr, so no date is guessed.
  - Dates the app had already remembered for those films are corrected on the next run.
  - A film you add by hand and want shown as recently added: leave it out of Radarr, and it goes by Jellyfin's date.
- **Frames with ffmpeg:** Settings, the user guide, `docker-compose.yml` and Claude's `get_settings` now say exactly what's needed: a static ffmpeg mounted at `/usr/local/bin/ffmpeg`. The image still doesn't include one.

## 0.21.2 — 14 Nov 2026

Fixes from a check of 0.21.0 on a real server.

- **Recently Added Movies no longer counts upgraded files** in two cases it missed.
  - **Radarr's history doesn't reach back to the first import** (a film brought in by a library import, or before Radarr's history was cleared or Radarr reinstalled). The first import Radarr knows is then an upgrade, and the film looked new. Such a film now counts from when it was added to Radarr. It's recognised by a file deleted "for upgrade" at the same moment as that import.
  - **A date already remembered is never replaced by a later one from Radarr.**
  - A film asked for long ago and downloaded today still counts as new: nothing was replaced.
  - Takes effect on the next run. No setting to change.
- **Poster language: the same picture is no longer flagged.**
  - The 64-bit fingerprint used to compare posters couldn't decide this: on real artwork it puts the same upload up to 12 bits apart and a different poster as close as 15.
  - Before flagging, the current poster is now looked at properly against the best-rated and closest posters in your language. The same upload, or the same picture cropped or re-graded a little, is not flagged. The same picture with other lettering still is.
  - Open poster-language findings are checked again on every run, so wrong ones go by themselves. When one is flagged, the run's log says which TMDb posters were compared.
- **Library health: "Show the last minute"** on a file that runs long or short, beside the frame from the middle. End credits mean the file is complete and TMDb's runtime is off; a scene means it's cut off. It uses Jellyfin's trickplay previews, or ffmpeg on the media mount.
- **Media mount:** `mounted` is true only when the folder has something in it. The image's own empty `/media` no longer counts. Settings and Claude's `get_settings` say how to mount it.
- **Home:** Jellyfin's "Automatically add to collection" is listed under Problems, in red, again. 0.20.0 had moved it to Recommendations; it's the setting that put wrong artwork on collections.

## 0.21.1 — 14 Nov 2026

Text the app writes itself, reviewed everywhere it's shown.

- **Tidied collections** (was "collections put right", under Recommendations).
  - It's no longer listed as a recommendation: nothing needs doing.
  - Each note is one short sentence saying what was done: "Removed a backdrop and a thumbnail, and put its own poster back." It was "First check: a backdrop the app didn't add; Thumb image the app didn't add. Fixed: removed a backdrop; removed Thumb; replaced a poster the app didn't upload."
  - Collections with the same fix share one line, with their names beside it, instead of repeating the sentence for each.
  - Notes already stored read the new way too. Library health's list is the same.
- **History → Runs** says what a run did in words ("4 new changes to approve · 1 source failing"), not a row of 26 counters. The log shows local clock times and marks only warnings and errors.
- **Library health:** a "No poster" finding no longer says so three times. The Checked summary is one line.
- **Home's timetable:** Details no longer repeats "Removed from Jellyfin; it comes back on its next dates" on every row that already says "goes away".
- **Sources** are named "4 IMDb lists" and "10 TMDb collections", not "IMDb lists ×4". Existing names change on the next run.
- **Why a title is in:** one chip, the source. Its rank and how it was matched (an IMDb ID, say) are on hover. The Inbox no longer gives the reason twice on a row.
- **Missing titles:** IDs read "IMDb tt0099785". Without Radarr or Sonarr connected, rows no longer claim "Not in Radarr".
- **Already in Jellyfin:** each row gives its reason once. What taking over does is said once, in the help above.
- **Messages after a decision:** "3 changes approved and made in Jellyfin." (was "Approved 3. Applied 3.")
- **While a run is going:** "Reading the lists for Christmas Movies", "Working out changes" (was "Resolving sources", "Planning").
- A source's error always ends as a sentence before the next one starts.

## 0.21.0 — 14 Nov 2026

- **Undo, right where you decided.** After you approve, snooze or dismiss in the Inbox, the message it leaves has an **Undo** button.
  - A dismissed or snoozed change, or one approved for a later date, goes straight back to waiting.
  - A change already made in Jellyfin is reversed there (a created collection is removed, an added title taken out), and the next run lists it in your Inbox again.
  - History's Undo is unchanged: it still remembers the change as dismissed.
- **Shorter words everywhere.** Hints, empty pages, notices and Getting started say the same things in about half the text. Longer explanations stay behind **How to fix** and **How checks work**.
- **Closer to the app's own design rules.**
  - The Inbox's To approve / Snoozed / Dismissed filter is the same segmented control as everywhere else, with the current one on yellow.
  - "Approving everything first" is a yellow strip across the top of the Inbox again, not a box with a yellow edge.
  - A collection's approval that follows Settings is underlined, and one you've set yourself is yellow, so the exception stands out.
  - One solid button per page. Posters have the same square corners everywhere. Arrows on fold-away sections are drawn, not typed characters.
  - Text never runs wider than a comfortable line.
- **Home** shows one Run now before the first run, not two.
- **Settings → Extras:** home-screen rows that aren't showing fold away behind a count.
- **Phone:** Library health no longer scrolls sideways (it drops columns instead), and the Inbox's count sits beside its icon.
- Checked in light and dark, on desktop and phone: every piece of text meets the 4.5:1 contrast the app aims for.

## 0.20.0 — 14 Nov 2026

The same app, reorganised around what you want to do, in plainer words (ADR-046). Nothing is removed, your settings and collections are untouched, and every old address still works.

- **Five places instead of seven.**
  - **Home** (was Dashboard): what needs you, what broke, what's next.
  - **Inbox:** everything waiting for a decision, with one count. **Collection changes** (was Review), **Library health** and **Missing titles** are its tabs. The last two appear once they're switched on.
  - **Collections**, with **Already in Jellyfin** (was Existing box sets) as its second tab.
  - **History** (was Activity), with the changes made first and the runs below.
  - **Settings**, one page per subject, each with its own Save: Connections, Libraries and region, Approvals, Schedule, Extras, Advanced. It was one page of 11 sections.
- **Plainer words.**
  - Off / Review / Auto are now **Never / Ask me / Automatic**, under **Approvals**.
  - Dry run is now **Approve everything first**.
  - A collection **appears** and **goes away** on its **dates** (was: its window opens and closes).
  - A proposal is a **change to approve**. Adopting a box set is **taking it over**. Films are **movies**, as in the collections' own names.
  - "Box set" is said once, in help text. Everywhere else it's a collection.
  - Dates read "26 Dec – 4 Jan" everywhere, and schedules read "Every day at 02:30", with the cron expression behind **Change**.
  - The timezone is chosen from a list.
- **Getting started** shows one step at a time, with one Continue each.
  - The first run starts as soon as you've chosen your collections, so its results are waiting by the last step.
  - "Collections already in Jellyfin" finishes itself when there are none.
  - If your libraries can't be read from Jellyfin, the step says why instead of showing nothing to tick.
- **No more dead ends before the first run.** Home offers the run in place of an empty plan, and no longer lists collections "going away" that were never there. The Inbox says a run is in progress and fills in by itself when it finishes.
- **A collection's page** opens on what it is: its poster, where it stands in a sentence, and its titles at full width. Sources, Dates, Name and poster, and Advanced are tabs, and **one Save** covers them all, the poster included.
  - A source has an **Ask before adding** switch (was Make suggestion / Make direct).
  - "Sync / Append" is now **Keep in step with the lists / Only ever add**.
  - Approvals show what Default means here: "Default: Automatic".
- **Inbox.** **Approve all** on each collection, **Select all**, and words on the row buttons. **Bring back** (was Undo) on snoozed and dismissed changes.
- **Collections.** Flipping a switch says what will happen in the row, with **Undo** beside it. Folded-away groups say what they are. A collection whose changes wait for you says **Needs your approval**.
- **Home.**
  - Problems with the app's own sources come first. Settings worth changing in Jellyfin are listed apart, as **Recommendations**, each in one line with its steps under **How to fix**.
  - After your first approved change, Home asks once whether routine changes should happen by themselves from now on.
- **Library health** opens with one sentence. The rest is under **How checks work**.
- **Claude:** the tools keep their names and what they take. Claude is told the pages' new words, and messages it relays use them.
- No change to what the app does to Jellyfin, to the database, or to `/config`.

## 0.19.0 — 14 Nov 2026

- **Posters of the app's own.** 73 presets now have posters made for this app, in one style, instead of Kometa's:
  - seasonal films (19), holiday episodes (3), New and recent (5), IMDb charts (5) and streaming services (41)
  - each is new artwork with no text in it; the collection's name is set over it in the app's typeface (Archivo), so every title is spelled right and the set matches
  - streaming services share one picture, in each service's colour, with the service's name in plain type (no logos)
  - they're made when the Docker image is built, and checked by its self-test
  - universes and show franchises keep Kometa's posters, and film series TMDb's
- **Your poster still wins.** On first start, collections still on the Kometa poster they came with switch to the app's own. An upload, an address or "No poster" stays as you set it. Box sets get the new poster on the next run.
  - To keep Kometa's poster for a preset, paste its address into the collection's Poster section; it won't be switched again.
- The image is about 12 MB bigger.

## 0.18.0 — 14 Nov 2026

- **Optional read-only media mount.** Mount your media folder read-only, and turn on Settings → Run and review → Media files.
  - Library health then also reads each new file's own title, which Jellyfin doesn't show. It's the tag that gave away *Bewitched* inside the *Wakanda Forever* file.
  - Only the few kilobytes holding the title are read; nothing is written.
  - Works for Matroska/WebM, MP4/M4V/MOV and AVI.
  - The app finds where Jellyfin's files are under the mount by itself.
  - Off by default. See the Library health section of the user guide, and `docker-compose.yml`.
- **A frame from the middle** of a flagged file, on Library health, hidden until you open it.
  - It comes from Jellyfin's trickplay previews when Jellyfin has made them (no mount needed).
  - Otherwise it comes from ffmpeg on the mounted file, if you provide an ffmpeg (`FFMPEG_PATH`).
- **Claude:** `get_settings` and `update_settings` cover the media mount (`mediaFiles`).
- After updating, files are probed once more (a few thousand a night) to note which have trickplay previews.

**Fixes for 0.17.0's Library health**
- **Title tags: encoding notes are no longer read as other films.** These were 8 false alarms on a real library, for example "1080p COMPRESSED (from 23.2Mb/s VC-1 BluRay REMUX - 2009 Warner Bros. …)", "DTS-HD MA 5.1 / 1968 kbps" and "x265 / 12098 kbps / … BT.2020".
  - Words that never appear in a release name (kbps, Mb/s, fps, COMPRESSED, Handbrake, BT.709/BT.2020, Main 10, 4:2:0, bits) rule a tag out.
  - Words that do appear in release names (x264, x265, HEVC, REMUX, DTS, TrueHD, Atmos) rule a tag out when they come before the year. So "The.Lucky.One.2012.1080p.BluRay.x264" is still read.
  - A number before "kbps" or "Mb/s", or after "BT.", is never a year.
- **Poster language: the same picture under another language's tag isn't flagged.** These were 3 false alarms: Brave, Home Alone and Minions: The Rise of Gru.
  - A poster that matches TMDb's poster in your language (the same file, or the same image uploaded again under another tag) isn't flagged.
  - It's listed under For information instead, and not counted.
  - Titles flagged for language in 0.17.0 are checked again on the next run.
- **Findings for deleted or replaced files go on the next run.** Every run asks Jellyfin which flagged titles still exist, rather than waiting for the nightly index. With the media mount on, it also looks for the file itself.

## 0.17.0 — 14 Nov 2026

- **Artwork checks on Library health.** Each film and show is checked for:
  - **No poster**
  - **a poster from the video or file:** a frame, or the file's own picture
  - **a poster in another language** when TMDb has one in the library's language
  - **artwork from another title:** Jellyfin linked to a different TMDb title than its IMDb ID and folder name say

  Box sets the app doesn't manage are checked too, and reported only. Each finding shows the current poster beside TMDb's.
- **Reset from TMDb**, one finding at a time or for the ones you tick (never the whole library).
  - It takes TMDb's best-rated poster in the library's language, and optionally the backdrop, logo and thumb.
  - It goes by the title's confirmed TMDb ID, never a name search.
  - It reads the title again first, and stops if anything changed.
  - Old artwork is kept, with **Undo**.
  - Libraries can be set to fix missing and video-frame posters by themselves (Settings → Run and review).
- **Audio.** Files that play in another language by default, though they have a track in the library's language. These are listed for information when every user's settings already pick the library's language.
- **Dashboard warnings:**
  - film or TV libraries with Screen Grabber or Embedded Image Extractor on
  - Jellyfin users with no preferred audio language, or "Play default audio track" on
- **Collection artwork changed:** the nightly repairs to the app's own box sets now show on Library health.
- **Claude:**
  - `list_library_health` lists the new findings, with what a reset would put on, and recent fixes.
  - New tools `reset_artwork` and `undo_artwork_fix`.
  - `update_settings` takes `libraryHealth`.
- After updating, files already checked are probed once more (a few thousand a night) to read their audio tracks and pictures.

## 0.16.0 — 14 Nov 2026

- **Recently Added Movies no longer fills with upgrades.**
  - While Radarr is connected, a film arrived when Radarr first imported it. That date comes from Radarr's history and is checked on every run.
  - Upgrades are later imports, so they don't make a film new again.
  - A film you asked Radarr for long before it downloaded counts from the download.
  - Films remembered before Radarr was connected are corrected on the next run.
  - Recently Added Shows still goes by each show's newest episode.
- **Library health: far fewer false alarms on TV episodes.**
  - When TMDb lists a whole season at a different length (often the TV slot, ads included, such as *Dirty Jobs* at 60 minutes for 42-minute files), its episodes are measured against the season's typical file length instead.
  - It still catches an episode with the ads left in, two episodes in one file, and a double-length crossover.
  - A file about twice the typical length says it may contain two episodes.
  - A file Jellyfin knows holds two episodes is expected to be twice as long.
- **Library health: mark several findings fine at once.**
  - On the page, tick findings and choose **Mark selected fine**, or mark every finding for a show fine.
  - Claude's `mark_library_health_fine` takes several IDs, or a whole show.
- **Poster overlays skip kids' libraries by default.** A library counts as a kids' library by its name or by its titles' ratings. Settings → Poster overlays lets you choose libraries one by one.
- **Plex comparison** matches Kometa's per-library collections ("IMDb Top 250", "IMDb Popular", "Newly Released", "New Episodes") to the films or shows version here.
- **Claude:**
  - `set_family_enabled` turns a whole family on or off, with the same rules as All on / All off.
  - `get_status` now includes a Library health summary.

## 0.15.0 — 13 Nov 2026

- **One-click on/off on the Collections page.** Each row has a switch.
  - Clicking it turns the collection on or off in place, without the editor, a Save button, or a jump back to the top of the page.
  - Keyboard focus stays on the switch.
  - Screen readers hear what changed.
  - The family's "on" count updates.
- **All on / All off for each family.** For streaming services, All on picks only the services offered in your country.

## 0.14.0 — 13 Nov 2026

- **Collection posters.** Each collection's editor has a **Poster** section:
  - an image address, an image you upload (JPEG, PNG or WebP, up to 10 MB), the preset's own poster, or none
  - saving puts it on the box set in Jellyfin straight away; uploads are kept in `/config/posters`
  - your own collections can have a poster again, which the nightly check keeps instead of removing
  - Claude can set a poster by address too.
- **Library health has its own menu item and dashboard.**
  - The menu item shows how many files need review.
  - The page shows how much of the library has been checked, what needs review (by length or title tag) and what's been reviewed, by library.
  - Reviewed files list who marked each fine and when. **Review again** puts one back.

## 0.13.0 — 13 Nov 2026

- **Library health.** The app checks each film and episode against its title, and lists the ones that may not be what they say on a new **Library health** page, counted on the Dashboard:
  - **length:** the file runs more than 12 minutes or 15% (whichever is larger) longer or shorter than TMDb's runtime
  - **title tags:** a title tag inside the file names another title, such as "Bewitched (2005)" on *Black Panther: Wakanda Forever*

  Each finding shows the library, rating and file path. **It's fine** hides one until the file changes. Read-only: the app never moves, deletes or hides files. Each file is checked once (and again when it changes), a few thousand a night. Claude can list findings and mark them fine. On by default; turn it off in Settings → Run and review. See [Library health](https://github.com/ambient-home-systems/Jellyfin-Complete/blob/main/docs/USER-GUIDE.md#library-health).

## 0.12.0 — 13 Nov 2026

**Safety fix: box sets could show another collection's artwork.** Jellyfin fills in an unlocked box set by searching TMDb for its name, and can pick the wrong collection; on one server, "Inside Out" showed an adult collection's poster and "9-1-1" an erotic film's backdrop. Box sets this app created were unlocked, and adopted ones kept whatever Jellyfin had attached. Now:

- **Box sets are created locked,** so Jellyfin's name search never runs. Their titles aren't locked.
- **The app sets each managed box set's TMDb link itself** (a film series' own; none for anything else), **and all its images:** its own poster or none, and no backdrop, logo, thumb, banner or art. It no longer keeps Jellyfin's overview when a collection has none.
- **Adopting replaces the box set** with a fresh locked one holding the same titles, with this app's name, overview and artwork. The adoption screen says when a film series set's TMDb link doesn't match its series. Adopting can't be undone.
- **Every run checks every managed box set**, whatever the dry-run setting: TMDb link, lock, images, name and overview. Anything else changed is put back straight away and shown on the Dashboard. A box set found unlocked is replaced by a fresh locked one, because locking it in place would lock every title in it.
- **The Dashboard warns** while a Jellyfin library has "Automatically add to collection" on.
- **What changes on update:** the first run replaces every managed box set's poster with the app's own and removes backdrops, logos and other images it doesn't supply, including ones you added by hand. Posters you set on your own collections are removed too, since the app has none for them.

## 0.11.0 — 13 Nov 2026

- **Poster overlays.** Kometa's badges on your posters, off until you choose them in Settings → Poster overlays:
  - status on shows: AIRING (an episode in the last 14 days), RETURNING, CANCELED or ENDED, from TMDb or Jellyfin
  - the IMDb Top 250 ribbon on films and shows in IMDb's Top 250

  The section shows how many posters would change, with previews. **Apply now** changes them, even in dry run; after that, runs keep them up to date while dry run is off. The badges go on a copy of each poster: the original is kept in `/config/overlays/originals` and goes back when you turn a badge off or press **Remove all overlays**. If Jellyfin gets a new poster, the badges go on the new one. Claude can choose, apply and remove them too. See [Poster overlays](https://github.com/ambient-home-systems/Jellyfin-Complete/blob/main/docs/USER-GUIDE.md#poster-overlays).
- **Fixed:**
  - Recently Added Shows went by when the series was first added, so a show with new episodes didn't come back. It now goes by its newest episode, as in Plex and Kometa.
  - Recently Added Movies counted replaced files, such as Radarr upgrades, as newly added. The app now remembers when each film and episode first arrived. The first time, films already in your library use Radarr's added date if that's earlier; after that, a film you added to Radarr before release still shows as new when it downloads.

## 0.10.0 — 13 Nov 2026

- **New and recent.** Five collections that follow your library, like Kometa's basic collections:
  - Newly Released Movies and Shows: released or first aired in the last 90 days
  - New Episodes: aired in the last 7 days
  - Recently Added Movies and Shows: added to Jellyfin in the last 30 days

  They change every night. Titles that have aged out are taken out without waiting for review (unless dry run is on); you can change that, or the number of days, per collection. They're off until you turn them on, in Getting started, under Collections or through Claude. They start after the next nightly refresh or a manual run, once the app has read each title's release date.
- **Collection editor:** two new sources, **Released in the last … days** and **Added in the last … days**, for films, shows or episodes.
- See [New and recent](https://github.com/ambient-home-systems/Jellyfin-Complete/blob/main/docs/USER-GUIDE.md#new-and-recent).

## 0.9.0 — 13 Nov 2026

- **Streaming services.** A collection for each service, such as "Netflix Movies" or "Disney+ Shows", holding the titles you own that stream on it in your country. Like Kometa's streaming collections, with its 22 services and posters.
  - Subscription, free and with-ads offers count; rentals and purchases don't.
  - Each run asks TMDb which services carry your titles: new titles first, then each title once a week, at most 600 a run. A big library fills in over a few nights, and nothing is removed until every title has been checked once.
  - Set your country in Settings → Run and review (US by default). Turning the family on in Getting started turns on the services offered there.
  - Needs a TMDb key. Streaming data comes from JustWatch, through TMDb.
- **IMDb charts.** IMDb Top 250, IMDb Popular (films and shows of each) and IMDb Lowest Rated Movies: the titles you own from each chart, following it as it changes. Like Kometa's chart collections. The rest of each chart is on the Missing page.
- Both are off until you turn them on, in Getting started, under Collections or through Claude. Both are also sources in the collection editor, and Claude can set the streaming country.
- **IMDb snapshot route:** snapshots now include the charts. Run the snapshot job again before using the charts on that route.
- See [IMDb charts](https://github.com/ambient-home-systems/Jellyfin-Complete/blob/main/docs/USER-GUIDE.md#imdb-charts) and [Streaming services](https://github.com/ambient-home-systems/Jellyfin-Complete/blob/main/docs/USER-GUIDE.md#streaming-services).

## 0.8.1 — 13 Nov 2026

- **Fixed:**
  - Approving "Create box set" could still answer "Applied 0, waiting for other approvals" when its titles had already been approved (for example by Auto), and the box set only appeared on the next run. A collection's approved changes now apply together.
  - With existing box sets to adopt (such as Jellyfin's own film series sets), a run proposed creating duplicates of them. While a matching box set waits to be adopted, nothing is created for its collection, and the Dashboard says so. Adopting retires proposals made before it.
  - Adopted box sets showed 0 titles (James Bond with all 25 films in Jellyfin, for example). Adopting now records the box set's titles, and every run keeps the count in step with Jellyfin.

## 0.8.0 — 13 Nov 2026

- **Film series.** One collection for each film series you own at least 2 films of (Toy Story, John Wick…), like Kometa's franchise collections.
  - Named and illustrated from TMDb, in release order.
  - New series appear as you add films.
  - Turn it on in Getting started or through Claude.
  - **Collections → Existing box sets** offers Jellyfin's own series box sets for adoption. **Adopt all suggested** takes them all over at once. See [Film series](https://github.com/ambient-home-systems/Jellyfin-Complete/blob/main/docs/USER-GUIDE.md#film-series).
- **Fixed:** external MDBList lists (In Association With Marvel, Middle Earth) still failed after 0.7.0, because MDBList's API has no route for them. They're now read from their public list address, which needs no key. Any list the API answers 404 for falls back to it too.

## 0.7.0 — 13 Nov 2026

- **Full control is full.** The level is now called "Full control (except connections and keys)". With it, Claude can:
  - create, edit and delete collections, including dates, minimum, filters and sources
  - pin or exclude titles
  - adopt or delete existing box sets
  - undo changes
  - send missing titles to Radarr or Sonarr, and change their defaults
  - update home-screen rows

  Every token can also see why a title is in or out of a collection, compare with Plex, and list existing box sets.
- **Fixed:**
  - External MDBList lists (such as `k0meta/external/15110`) were requested without their list number and failed, which broke the In Association With Marvel and Middle Earth universes.
  - A title you accepted from a suggestion was proposed for removal on the next run, then suggested again, over and over. It now stays while a source still suggests it.
  - Approving "Create box set" didn't create it until each title was approved too. Approving it now also approves that collection's pending titles and metadata (not its suggestions), so the box set is created and filled in one step.
  - 9-1-1 now includes 9-1-1: Nashville, and Yellowstone includes Dutton Ranch and The Madison. Existing installs get them on update, and IDs you added yourself are kept.

## 0.6.0 — 13 Nov 2026

- **Claude can change settings.** A new access level for Claude access tokens, **Full control**, lets Claude:
  - change settings: dry run, timezone, plan-ahead days, action modes, Radarr/Sonarr limits, the IMDb route, libraries and home-screen rows
  - change job schedules
  - turn collections on or off

  Every token can now read the settings. Connections and keys stay on the Settings page: Claude can't see or change them. Existing tokens keep their access; create a Full control token for this. See [Let Claude use it](https://github.com/ambient-home-systems/Jellyfin-Complete/blob/main/docs/USER-GUIDE.md#let-claude-use-it).
- **Releases can start from GitHub:** Actions → Release → Run workflow.

## 0.5.0 — 13 Nov 2026

The first published release, so it also includes 0.1.0 to 0.4.0, which were never published (see the [changelog](https://github.com/ambient-home-systems/Jellyfin-Complete/blob/main/CHANGELOG.md)). Install or update with the image `ghcr.io/ambient-home-systems/jellyfin-complete:latest` (amd64 and arm64); the [README](https://github.com/ambient-home-systems/Jellyfin-Complete/blob/main/README.md) has Docker Compose and Portainer steps.

- **Claude access (MCP).** Claude Code or Claude Desktop on a computer on your network can use the app for you through an MCP endpoint at `/mcp`.
  - Create a token in Settings → Claude access: **Read only**, or **Read, review and run**.
  - Read only covers status, collections, Review, Missing and Activity. Read, review and run can also approve, snooze or dismiss proposals and start a run.
  - Approving through Claude works exactly like Review's Approve button: it applies straight away, even in dry run.
  - See [Let Claude use it](https://github.com/ambient-home-systems/Jellyfin-Complete/blob/main/docs/USER-GUIDE.md#let-claude-use-it).
- **Ready-made images.** Nobody has to build the image.
  - Each release publishes `:latest` and its version (`:0.5.0`, `:0.5`).
  - Every change to `main` publishes `:main`.
  - The README covers Portainer, including moving a `docker compose` install into it.
- **Fixed:**
  - On phones, the navigation rail filled the whole screen and covered the page. It's now a tab bar along the bottom. On tablets, the rail shows the logo again.
  - Getting started showed a bare count beside each kind of collection ("Show franchises 27"), which read like titles found on your server. It now says how many collections each kind can make, and that a franchise or universe collection needs at least 2 of its titles.
  - The interface no longer names Kometa where it isn't about Kometa, and the Plex token's hint says what it's for.

## 0.4.0 — 4 Nov 2026 (not published)

Getting ready for other people's servers (Phase 4).

- **Security for installs reachable beyond a home network:**
  - **First-run setup code.** Until Jellyfin is connected, setup asks for a code printed in the log at start-up (or set with `SETUP_CODE`).
  - **Sign-in limit.** Five failures per address or username in 15 minutes locks that address or username for 15 minutes.
  - **`TRUST_PROXY`** for running behind a reverse proxy. See [docs/REVERSE-PROXY.md](docs/REVERSE-PROXY.md).
  - **More security headers,** plus HSTS over HTTPS.
- **Getting started guide** after the first sign-in: libraries, timezone, TMDb key, which preset families to turn on, existing box sets, and a first dry run.
- **Jellyfin compatibility.** 10.10 and later is supported. Every API call is checked against the published specs for 10.10.7, 10.11.0, 10.11.8 and 12.4.0, and 12.4 is tested on a real server. Older servers are refused before anything is planned. See [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md).
- **Releases.**
  - The version is shown in the app.
  - CI runs on every push.
  - Tagged releases publish a multi-arch (amd64, arm64) image to GitHub Container Registry.
  - The image's default timezone is UTC. `TZ` now only seeds the timezone setting on first start.
- **Fixed:**
  - Saving Settings → Libraries with every library ticked failed with an error.
  - `OfficialRating` and `ProductionYear` were requested as `Fields` values, which no Jellyfin version accepts.

## 0.3.0 — 3 Nov 2026 (not published)

Home-screen rows (Phase 3).

- **A row per live collection** on Jellyfin's home screen, through the Home Screen Sections and Collection Sections plugins. A row shows only while its collection is live. Seasonal films and holiday episodes have rows by default. The feature is off until you turn it on in Settings. See [docs/PHASE3.md](docs/PHASE3.md).

## 0.2.0 — 3 Nov 2026 (not published)

Episodes, Plex and Radarr/Sonarr (Phase 2).

- **Holiday episodes:** Christmas, Halloween and Thanksgiving episode collections. Sources are an IMDb search scoped to the series you own, plus episode-title suggestions.
- **Plex parity:** a panel in the collection editor comparing each collection with the one Kometa built in Plex. A Plex collection can also be a source.
- **Radarr and Sonarr:**
  - A Missing page listing what each collection's sources name that you don't own.
  - Sending titles to Radarr or Sonarr, with live options and guardrails (released only, not already present, not excluded, a cap per run).
  - Optional automatic sending per collection.
  - Monitoring TMDb collections in Radarr.
- See [docs/PHASE2.md](docs/PHASE2.md).

## 0.1.0 — 2 Nov 2026 (not published)

The first working version (Phase 1).

- **The 19 Kometa seasonal collections**, plus 17 universe and 27 show franchise presets (off by default), checked against Kometa v2.5.3's YAML.
- **Plan → review → apply.**
  - Modes for each action type (Off, Review, Auto), globally and per collection.
  - Dry run on at first start.
  - Remembered dismissals and snoozes.
  - Planning 14 days before a window opens.
  - A failed source never empties a collection.
  - Undo for every change.
- **Sources:**
  - IMDb lists and searches, using Kometa's query and with a snapshot fallback
  - MDBList
  - TMDb collections, keywords, lists, films and shows
  - Letterboxd
  - Jellyfin queries
- **Collections you can build and edit:** custom collections, a live preview with the reason each title is in, pins and excludes, and adopting box sets that already exist.
- **Visibility out of season:** delete and recreate (Kometa's way), or keep the box set hidden with a blocked tag.
- **One Docker image,** with a Portainer stack file.
