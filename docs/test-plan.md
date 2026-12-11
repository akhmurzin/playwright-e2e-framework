# Test plan: first public release of a mobile trading app

## 1. Context

A trading app for iOS and Android is two weeks from its first public release. Users will hold real funds in it. There is no test suite and no QA documentation, and the team has been shipping fast.

## 2. Goal

By release day the team knows the state of every flow that touches money or account access, backed by test evidence, and can make a go or no-go decision on facts.

This plan does not aim at full coverage. Two weeks is enough to cover the flows where a defect costs a user money or locks them out, and the plan spends the time there.

## 3. Scope

Ranked by risk. The ranking comes from the [risk matrix](risk-matrix.md).

**Critical, tested on both platforms for every release build**

- Sign-up and identity verification
- Login, session, biometric or PIN unlock, logout
- Deposit
- Buy and sell orders
- Withdrawal
- Balances and transaction history

**High, tested at least once per platform and again if the area changes**

- Prices and market data
- Notifications about orders and transfers
- Profile and security settings
- Behaviour when a third party fails: payment provider, price feed, identity provider
- Install and upgrade

**Out of scope for this release**

- A full device matrix. I test a short agreed list.
- Full load and penetration testing. I ask for a basic load check and a security review and record the result.
- A UI automation suite. It starts after release, on flows that have stopped changing.

## 4. Approach

| Days  | Work                                                                                                                                               | Output                                                      |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 1-2   | Talk to my manager and the engineers, get builds, environments and test accounts, run exploratory sessions on the critical flows on both platforms | List of flows, first bugs, first version of the risk matrix |
| 3-5   | Write test scenarios for the critical flows, run them, test the API directly for validation and duplicate requests                                 | Scenarios with results, bug list with severity              |
| 6-8   | High-priority areas, interruption tests (network loss, app in background, app killed), device list pass                                            | Updated risk matrix, device results                         |
| 9-10  | Bug fix verification, first full regression on a release build                                                                                     | Regression result, list of open issues                      |
| 11-12 | Regression on the final build, release readiness checklist, go or no-go                                                                            | Signed checklist, known issues list                         |
| After | Watch crash reports and support tickets, turn every escaped bug into a regression test, start automation                                           | Post-release report                                         |

## 5. Test types

- **Exploratory sessions**, time-boxed, one flow per session, with notes. This is how I learn a product that has no documentation.
- **Scenario tests** for each critical flow: the normal path, the main alternative paths and the negative cases.
- **API tests** sent straight to the backend. The app's input checks protect the honest user. The server has to hold when a request does not come from the app.
- **Interruption tests**: network lost, app sent to the background, app killed, phone call, low battery mode, at each step of a money flow.
- **Device and OS checks** on the agreed list, with the critical flows only.
- **Install and upgrade**: clean install and install over the previous build.
- **Basic security checks**: session expiry, re-authentication before withdrawal, nothing sensitive in logs or screenshots of the app switcher.

## 6. Environments and data

- A staging environment with the payment provider and identity provider in sandbox mode.
- Test accounts in each state: new, verification pending, verified, funded, restricted.
- Test funds that can be topped up without a developer.
- Builds through the internal distribution channels of both stores.
- Access to server logs and crash reports, so a bug report can say what happened on the backend.

If any of these is missing on day one, getting it is the first task, because every later step depends on it.

## 7. Entry and exit criteria

**A build enters testing when** it installs on both platforms, login works, and the developers have listed what changed.

**Testing is complete for a release build when**

- every Critical scenario has been run on both platforms and passed,
- no Critical or High severity bug is open,
- every remaining bug is listed with its impact and accepted by the product owner,
- the [release readiness checklist](release-readiness-checklist.md) is filled in.

## 8. Bugs and communication

- Every bug gets a severity: Critical (money or access at risk), High (a main flow is blocked or wrong), Medium, Low.
- A short triage with product and the lead developer every day decides what is fixed before release.
- One status message a day: what was tested, what failed, what blocks testing.
- The go or no-go recommendation is mine to give and the decision is the product owner's. I give it in writing with the open risks listed.

## 9. Risks to this plan

| Risk                                              | What I do                                                                           |
| ------------------------------------------------- | ----------------------------------------------------------------------------------- |
| The staging environment is unstable or incomplete | Raise it on day one; test against what works and record what could not be tested    |
| Features keep changing until the last day         | Agree a code freeze date; after it, only fixes for Critical and High bugs           |
| One QA engineer for two platforms                 | Critical flows first on both; ask developers to pair on device checks and API tests |
| Areas nobody remembers to mention                 | Exploratory sessions outside the scenario list; read the backlog and recent commits |
