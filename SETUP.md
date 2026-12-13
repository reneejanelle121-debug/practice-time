# Creator setup

Guest play works directly from index.html with studio.js alongside it. Use GitHub Pages on main at the repository root. Guest logs are shared within a browser profile. Use a dedicated browser profile for private play and sign out before sharing the device.

For private play use a fresh Supabase project. Disable public signups, manually create the creator in Authentication, substitute the confirmed lowercase email for OWNER_EMAIL in a private copy of schema.sql and run it in SQL Editor once. Set endpoint in studio.js to the project URL without trailing slash and publishable to the public sb_publishable_ key. Never commit passwords, service keys or private backups.

Verify guest reads only return published and guest updates are denied. Test owner login, backup, save, reload, and logout before storing personal data. The session token is in memory. Refresh signs out. Use one creator tab at a time. New research must be saved, approved and published separately. Reload guest pages to receive updates. Published additions are append-only to preserve answer history. The original offline archive remains on the laptop.
