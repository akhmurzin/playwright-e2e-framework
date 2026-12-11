# Release readiness checklist: first public release of a mobile trading app

I fill this in for the final release build. Each line is answered Yes, No or Accepted (a known gap that the product owner has agreed to ship with, with the reason written next to it). One "No" in the first three sections means no-go.

Build under review: `____` iOS, `____` Android. Date: `____`.

## 1. Money and access

- [ ] Sign-up and identity verification pass on iOS and Android
- [ ] Login, biometric or PIN unlock, session expiry and logout pass on both platforms
- [ ] Deposit passes on both platforms and the balance matches the server
- [ ] Buy and sell orders pass on both platforms; amounts, fees and totals match a manual calculation
- [ ] Withdrawal passes on both platforms, with re-authentication and address validation
- [ ] Balances and transaction history match the server after every flow above
- [ ] A repeated request (double tap, retry) does not create a second order or withdrawal
- [ ] The server rejects invalid requests sent directly to the API
- [ ] Every money flow ends in a clear, correct state after a lost connection or a closed app

## 2. Defects

- [ ] No Critical or High severity bug is open
- [ ] Every open bug is listed with its impact and accepted by the product owner
- [ ] Every fix made since the last regression has been retested

## 3. Regression

- [ ] The Critical regression set passed on this exact build, on both platforms
- [ ] The High regression set passed, or the gaps are listed and accepted
- [ ] No code changed after the regression run

## 4. Devices and installation

- [ ] Critical flows pass on every device and OS version of the agreed list
- [ ] Clean install works from the store test channel on both platforms
- [ ] Install over the previous build keeps the user's session and data

## 5. Third parties and failure handling

- [ ] The app shows a clear state when the payment provider, price feed or identity provider is down or slow
- [ ] A basic load check on login, prices and order placement has been run and the result is recorded
- [ ] A security review has been done and its Critical and High findings are closed

## 6. Operations

- [ ] Crash reporting is switched on in the release build and a test crash shows up in the dashboard
- [ ] Server monitoring and alerts cover login, deposits, orders and withdrawals
- [ ] A forced-update switch exists and has been tested
- [ ] Risky features can be switched off on the server without a new app release
- [ ] A fallback plan for a failed release is written down and the team has agreed to it
- [ ] Support has the known issues list and knows how to reach the team on release day
- [ ] Someone is named as on call for the first days after release

## 7. Store and compliance

- [ ] Release builds are signed and uploaded, and the store review time fits the release date
- [ ] Store listing, screenshots and legal texts match the app
- [ ] Terms, privacy policy and risk warnings are in the app and up to date

## 8. Decision

- [ ] Go
- [ ] No-go

Open risks at the time of the decision:

1. `____`

QA recommendation given by: `____`. Decision taken by: `____`.
