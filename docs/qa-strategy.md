# QA strategy notes: a mobile trading app before its first public release

The situation: I have just joined a fintech startup as a QA Engineer. The product is a mobile trading app for iOS and Android, two weeks from its first public release. There is no test suite and no QA documentation, the developers have been shipping fast, and real user funds are involved.

Related documents: [test plan](test-plan.md), [risk matrix](risk-matrix.md), [release readiness checklist](release-readiness-checklist.md).

## 1. Where do I start?

On day one I would talk to my manager and the engineers on the project and ask them what the highest priority goals of the coming release are.

Next I would get access to what I need to work: the repository, a local setup of the project, the link to the dev environment, builds of the app for iPhone and Android, test accounts with test money, and Grafana or whatever monitoring the team has.

Then I would start exploratory testing of the key user flows in the app. In an app that holds real funds I assume the critical ones are the flows that move money: transactions between accounts, deposits, buy and sell orders, and withdrawals. I would begin there. From those sessions I would identify the main use cases that are critical to the app and write them down as test scenarios.

I have been in this position before. I joined a platform that had no documentation and built its regression suite from zero, learning how the product behaved as I went.

## 2. How would I approach testing this app?

Two weeks is not enough to test everything, so I would work by priority. I would mark the modules and user journeys as Critical or High and try to cover those within the two weeks.

I would test the backend directly, as well as through the app. On a previous project a backend endpoint accepted a request it should have rejected. The interface prevented that case, so the developers saw no need for a check on the backend. I wrote tests that sent the request straight to the backend, past the interface, and showed the failure. They added the validation. In an app that moves money I would look for the same kind of gap.

On the phones I would try the situations that are specific to mobile: losing the connection in the middle of a payment, sending the app to the background during a flow, and a double tap on Buy.

I would leave out low priority modules and cosmetic issues. I would not run performance tests myself in these two weeks, but I would ask whether anyone has checked the load expected on release day.

## 3. What does QA look like inside a sprint, from ticket creation through to regression?

It starts before any code is written. When a ticket is created I verify and validate its requirements and acceptance criteria, before development starts.

When the feature is built I test it in three ways: progression testing of the new behaviour, exploratory testing around it, and regression testing of what was already there.

For triage I use an AI workflow that I set up. A scheduled triage agent runs regularly on the results of the backend and frontend CI runs and puts each failure into one of four classes, from highest priority to lowest: REGRESSION, FLAKE, INFRA or UNCLEAR. It helps me sort bugs and fixes quickly.

Before the release I run the regression suite, both manual and automated, to find any gaps before the release goes out.

## 4. What does my ideal regression suite look like?

I would organise it in two parts: automated and manual.

In the automated part, lightweight end-to-end runs on both backend and frontend are scheduled a few times a day. I keep them light on purpose, so that the environment is not overloaded during working hours, when new code is being pushed. Every pull request also triggers the lightweight run, as a gate before the code is merged. The heavy tests are scheduled for the night, which is where long runs belong.

On my current project I raised Playwright coverage of the critical regression tests from 12% to over 70%, which cut regression testing time by 50%.

## 5. What would keep me up at night about this app and its public release?

Downtime worries me the most. In this kind of app, if the system is down even for a very short time, users can lose money or a transaction can fail.

Next is a transaction that is interrupted halfway. I believe the system should then keep the state from before the transaction: the money stays in the sender's account. It must not get lost on the way, and the system must not go on trying to deliver it to the recipient.

Last is the release itself. There should always be a fallback version or a plan for the case when something goes wrong with it.
