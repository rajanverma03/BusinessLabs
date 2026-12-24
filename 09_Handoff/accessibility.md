# Accessibility

**Checked automatically:** axe-core, WCAG 2.0 and 2.1 A and AA rules, on 20 pages at 1440 and 390 with still images. No violations found. With live 3D on, the tool flags one caption on the dark AI chapter because it cannot see the canvas behind it. The real contrast is about 11 to 1.

**Checked by script:** skip link present, services panel and dialogs close with Escape, focus stays inside open menus and dialogs, form errors take focus, reduced motion shows the complete page with still images.

**Still to do by people:** screen reader pass (VoiceOver and NVDA), 200% zoom, Windows high contrast, and use of the enquiry with a keyboard only. Automated checks do not cover these.

## Rules for the build
- One h1 per page. Move focus to it after navigation.
- Error text says what to do, sits under the field and is linked with `aria-describedby`.
- Filter results announce their count with `role="status"`.
- In 3D chapters, a step that receives keyboard focus scrolls into view.
