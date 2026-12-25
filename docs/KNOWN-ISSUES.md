# Known issues

## BUG-001 — iPhone touch dragging does not rotate semi-wheel
Status: open. Priority: high.
Owner observed on physical iPhone: labels/icons display but dragging does not rotate the wheel. Prior attempted fixes were discarded; root cause unconfirmed.
Investigate pointer/touch event delivery, hit testing, touch-action, pointer capture, overlays and gesture state. Reproduce before changing behavior. Add regression coverage for drag, snap, tap, mouse and keyboard; verify URL/history synchronization. Use WebKit tests where available. Physical iPhone confirmation is required before closure.

## BUG-002 — iPhone semi-wheel appears blurred
Status: open. Priority: high.
Owner observed blurred wheel on physical iPhone. Root cause unconfirmed.
Inspect SVG sizing, CSS transforms, filters, backdrop-filter and compositing. Preserve glassmorphism while keeping foreground labels/icons crisp. Compare before/after screenshots and verify on physical iPhone before closure.

## Verification constraints
Do not claim device bugs fixed solely from desktop or emulated tests. Record exact environment, commands, observed behavior and remaining checks. No new tests were run during migration documentation.
