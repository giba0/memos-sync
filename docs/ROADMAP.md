# Memos Sync Roadmap

This roadmap tracks Memos features and the usability improvements discussed for Memos Sync. The plugin focuses on a fast, note-centric workflow inside Super Productivity; features that require Memos server administration or a full Memos client remain out of scope.

## Current scope

- [x] Suggest the selected tag in the composer and insert it with one click.
- [x] Improve nested and Unicode hashtag completion and display.
- [x] Save named Views with common filters and optional Memos-style expressions.
- [x] Keep composer drafts on the current device across plugin reloads, including pending attachment bytes.
- [x] Link memos to other memos, with backlinks represented in the linked memo content.
- [x] Link one or more Super Productivity tasks to a memo, with memo backlinks in task notes.
- [x] Draw with Excalidraw; store both the PNG preview and editable `.excalidraw` scene, and reopen scenes for editing.
- [x] Preserve the core keyboard workflow, including save, search, new memo, and Escape behavior.
- [x] Keep menus left-aligned and use consistent in-app menu/dialog surfaces where the host permits them.

## Planned improvements

### Notes and Views

- [ ] Expand the local Views expression subset toward Memos CEL compatibility, add validation/help in the UI, and support editing/reordering Views.
- [ ] Add View icons, colors, and an easy way to create a View from the current tag or search.
- [ ] Improve search with highlighted matches, title/tag/attachment filters, and richer keyboard navigation.
- [ ] Add configurable timeline density and list/grid display options.
- [ ] Improve calendar navigation and let users open a selected day's notes in a focused list.
- [ ] Add per-user tag colors and an optional blur mode for sensitive memo content.
- [ ] Make drafts safer when the source memo changes elsewhere, with a clear compare/recover flow.

### Composer and capture

- [ ] Add richer Markdown controls and formatting shortcuts while retaining plain Markdown editing.
- [ ] Offer configurable default visibility and a clear unsaved-draft indicator.
- [ ] Add first-class location capture and a map-based view if the plugin host and Memos API expose suitable location data.
- [ ] Add attachment organization, previews, reordering, and cleanup for orphaned local payloads.
- [ ] Explore audio transcription through a configured Memos-compatible AI service; do not bundle or silently call an external transcription service.
- [ ] Improve share/export flows, including memo links and image export where supported.

### Linking and collaboration

- [ ] Add a backlinks panel showing memos that refer to the current memo.
- [ ] Add a dedicated memo/task relationship view and robust cleanup when a task or memo is deleted.
- [ ] Explore comments, reactions, mentions, and a small activity inbox. These collaboration features are **not a current priority**.
- [ ] Explore Space-aware browsing and memo placement when permissions and API support can be represented safely.

### Integration and reliability

- [ ] Add better conflict recovery and an export/import backup format for plugin-owned notes and mappings.
- [ ] Improve offline status and queued-sync feedback without exposing noisy diagnostics in the timeline.
- [ ] Track Super Productivity host API changes that could enable native task attachment editing or broader shortcut forwarding.
- [ ] Evaluate direct installation from the Super Productivity plugin directory and keep release metadata aligned with GitHub releases.

## Out of scope for the plugin

- Memos account administration, server configuration, user management, and instance-wide analytics.
- Replacing the Memos web application for features that need the full server UI.
- Browser-only web clipping that cannot be invoked from the Super Productivity plugin context.
- Mobile support until Super Productivity exposes plugin runtime support on mobile.

## Notes on compatibility

Memos Sync implements a local, safe subset of Memos-style View expressions. It does not claim full CEL compatibility. Expression fields currently include `content`, `tag`, `visibility`, `pinned`, `archived`, `hasAttachment`, `createdAt`, and `updatedAt`, with boolean operators, comparisons, parentheses, and `contains`, `startsWith`, and `endsWith` string methods.
