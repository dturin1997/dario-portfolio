# Known issues

## Mobile navigation — physical verification pending

Below 1024 CSS pixels, the header menu and horizontal swipes provide navigation. On a physical iPhone, check that swiping from Contact Info to About Me and back works, release snaps to the nearest section, and taps follow links. Check vertical scrolling and safe-area clearance after rotating the phone.

The rotating SVG wheel is a desktop feature. Short desktop windows use compact links.

## Historical reports about the former mobile wheel

### BUG-001 — Dragging the former iPhone wheel

On a physical iPhone, the labels and icons appeared but dragging did not rotate the wheel. The original cause was never confirmed.

### BUG-002 — Blurred wheel on iPhone

The owner reported that the old mobile wheel appeared blurred. The original cause was never confirmed on a physical iPhone.

## Interactive navigation verification

To test page swipes, start near the middle or near either edge. Try both directions over project links, contact rows and unfocused fields. Focused text fields retain editing gestures. Leave the outermost 24 pixels for system gestures. On desktop, drag horizontally from card backgrounds, links or buttons, or rotate the wheel. Check that dragging across ordinary text selects it. Watch both pages during a reversal and release near the start to cancel. Verify that only completed gestures add a history entry.

On a physical iPhone, check these gestures in portrait and landscape with Safari's toolbar both expanded and collapsed. Check that the outer edges still trigger native history navigation, that a vertical drag scrolls, and that cancelling leaves a contact draft intact. Confirm text remains sharp after release. WebKit automation cannot validate iOS compositing or system gestures.
