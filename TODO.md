# TODO - Mobile Responsive Improvements (MASIX)

## Plan

### 1) Make mobile navigation deterministic
- [ ] Update `js/common.js` to ensure mobile toggle injection is reliable.
- [ ] Close the mobile nav dropdown when a nav link is clicked.
- [ ] Prevent layout jump by locking/unlocking state cleanly.

### 2) Normalize header offset across pages
- [ ] Update `css/style.css` to define a consistent header height variable.
- [ ] Adjust `.hero`/`.section` top spacing to avoid content hiding under the fixed header.
- [ ] Reduce reliance on inconsistent inline hero padding per page.

### 3) Improve small-phone typography + spacing
- [ ] Add a breakpoint for ~480px (and refine the existing 768px rules).
- [ ] Tweak `.hero p`, `.section` padding, and `.section h2` sizing for better wrapping.

### 4) Tune grids for mobile
- [ ] Adjust `.services-grid` min widths to avoid overly tall cards on narrow screens.
- [ ] Verify stats/services/contact grids keep good rhythm on mobile.

### 5) Validate on all pages that use shared header/footer
- [ ] Check: `index.html`, `about.html`, `portfolio.html`, `contact.html`, and `services/*`.
- [ ] Verify mobile menu open/close, no header overlap, no horizontal scrolling.

## Implementation order (recommended)
1. `js/common.js`
2. `css/style.css`
3. Any page-specific inline hero spacing cleanups if still needed


