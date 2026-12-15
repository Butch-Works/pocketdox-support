# PocketDox Support

Public support website and privacy policy for PocketDox for iPhone.

- App Store: https://apps.apple.com/us/app/pocketdox/id6823854425
- Support page: https://butch-works.github.io/pocketdox-support/
- Privacy policy: https://butch-works.github.io/pocketdox-support/privacy.html

Enable GitHub Pages in **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.

**Maintenance:** Keep the published privacy policy aligned with the distributed app and App Store Connect privacy answers, and use the shared private support inbox at support@bcdelacruz.com. Don’t ask users to share sensitive documents.

## App preview images

The support page includes a responsive, non-scrolling five-screen grid gallery in `index.html` (`#explore`). The optimised WebP assets live in `assets/screenshots/`. Keep image descriptions and the sample-data disclaimer current when replacing screenshots. The App Store download link is in the hero and footer. The FAQ and contact links are `#questions` and `#contact`. `gallery.js` progressively enhances the gallery with a keyboard-accessible dialog; the image links work without JavaScript. No build step is required.

The upcoming pricing section is informational only; keep it marked as planned until the Free tier and Full Access are actually live.


## PocketDox 1.1 content checklist

- Keep help and privacy for the current App Store version until it changes; label 1.1 material as a preview.
- For 1.1, new originals go to Files → iCloud Drive → PocketDox. Keep file recovery separate from Restore Purchase.
- Describe the Library’s free limit as 15 active documents. Existing files remain accessible at the limit. Full Access is planned as a one-time NZ$4.99 upgrade.
- Capture real PocketDox screens on simulators with fictional files. Keep native App Store PNGs separate from optimised site images. Only publish screenshots that match the version described on the page.

The 1.1 preview gallery shows Home, Library (including the free document count), a sample PDF, Search, and Settings. In the next iOS build, Settings → Help & About links to the website and shows the shared support email.
