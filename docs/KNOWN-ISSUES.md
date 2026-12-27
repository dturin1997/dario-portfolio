# Known issues

## Mobile bottom ribbon — physical verification pending

Below 1024 CSS pixels, a full-width navigation ribbon stays fixed at the bottom in portrait and landscape. It loops continuously in both directions. On a physical iPhone, check that swiping from Contact Info to About Me and back works, release snaps to the nearest section, and taps follow links. Check vertical scrolling and safe-area clearance after rotating the phone.

The rotating SVG wheel is a desktop feature. Short desktop windows use compact links.

## Historical reports about the former mobile wheel

### BUG-001 — Dragging the former iPhone wheel

On a physical iPhone, the labels and icons appeared but dragging did not rotate the wheel. The original cause was never confirmed.

### BUG-002 — Blurred wheel on iPhone

The owner reported that the old mobile wheel appeared blurred. The original cause was never confirmed on a physical iPhone.

## Interactive navigation verification

The glass menu supplements the ribbon. To test page swipes, start 24–68 CSS pixels from either edge in a noninteractive area. Leave the outermost 24 pixels for system gestures. On desktop, drag horizontally from empty space or rotate the wheel. Watch both pages during a reversal and release near the start to cancel. Verify that only completed gestures add a history entry.

On a physical iPhone, check these gestures in portrait and landscape with Safari's toolbar both expanded and collapsed. Check that the outer edges still trigger native history navigation, that a vertical drag scrolls, and that cancelling leaves a contact draft intact. Confirm text remains sharp after release. WebKit automation cannot validate iOS compositing or system gestures.
