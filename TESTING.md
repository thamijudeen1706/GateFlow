# GateFlow validation

The Node 24 TypeScript check, Vite production build and 13 automated tests passed. Run npm test to repeat the tests. The suite uses fake-indexeddb for deterministic browser-database transactions, real QR encoding and decoding, and SQLite for the HTTP handler. The browser checks used the compiled app in Chrome with the local Node/SQLite server. They do not certify the hosted deployment.

| Scenario | Result and evidence |
| --- | --- |
| Normal issuance and check-in | Passed in Chrome. Vijay received a QR ticket and the AI desk moved from 78 to 79. |
| Duplicate manual submission | Passed in Chrome. Original timestamp remained visible and the count stayed 79. |
| QR replay and QR followed by manual entry | Passed in the automated QR round trip and shared verification logic. |
| Duplicate ID with changed case, whitespace or workshop | Passed in automated checks. |
| Capacity and simultaneous final-seat requests | Passed. One request claimed seat 125. Further registrations failed. |
| Random input, unknown offline code and wrong workshop | Passed in the transaction suite. No entry was recorded. |
| Network failure | Passed with the actual local preview server stopped. Browser showed Offline, accepted Ajith and displayed Saved Offline. The workshop count became 80. |
| Refresh while disconnected | Passed in Chrome with server still stopped. The cached app reopened with one pending receipt. Ajith’s second attempt was denied. |
| Server restored | Passed. The open browser delivered the pending receipt automatically. The server confirmed the event and the queue returned to zero. |
| Rapid clicks, repeated callback inputs, separate connections | Passed at the transaction layer. Twelve concurrent attempts across two connections produced one entry and eleven denials. Simultaneous physical browsers were not tested. |
| Write failure | Passed with an injected pending-table failure. No new admission or audit row survived. |
| Failed response and incorrect acknowledgment | Passed. Both kept the operation queued. A matching acknowledgment removed it. |
| Replayed and conflicting server events | Passed with SQLite. The replay produced one row and a conflicting event returned 409. |
| Empty search | Passed in Chrome. Zero matches and a disabled CSV export were shown. |
| Ticket persistence | Passed. The Attendees row after refresh retained the original code and check-in time. |
| Phone, tablet and desktop | Visually inspected dashboard layouts at 360, 768 and desktop width. Later compact table styles were not separately rechecked on physical devices. |
| Console | No GateFlow error observed on the normal path in the sampled logs. Browser extension messages were unrelated. An unreachable health probe is expected during an outage. |

## Remaining manual checks

No known failing automated assertions. A physical Wi-Fi switch, DevTools Offline, a continuous five-minute outage, a real camera and denied permissions, uploaded QR files, printer output, saved PNG and CSV files, and a live 500-person load were not exercised. The browser outage test stopped the server, which kept the application and API unreachable, and was shorter than five minutes. For the competition, record the actual DevTools Offline or Wi-Fi switch as instructed.

Before filming, open a fresh browser profile and rehearse the script. Print or save a QR image and rescan it, deny camera access and enter the code manually, and reprint a used pass to confirm its ID remains unchanged. Test the final judging URL without signing in. The cloud receipt ledger does not merge rosters across independent browsers.
