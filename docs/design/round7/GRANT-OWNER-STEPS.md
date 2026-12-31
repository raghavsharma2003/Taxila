# Microsoft for Startups grant: where it stands, and your steps

Written 2026-12-31 for the owner. Sources: the grant automation's own report (written today at 06:41 UTC from Azure's
cost data), this repo's grant records (`docs/design/round7/M3.md`, `context/`), and Microsoft's milestone page
(<https://learn.microsoft.com/en-us/startups/standard-benefits/unlock-more-benefits>, dated 2026-11-03).

## 1. Where it stands today

| | |
|---|---|
| What we are going for | Milestone 4: **$50,000** in Azure credit (Milestone 3, $25,000, is met on the way; milestones can be skipped) |
| The rule | at least 7 Azure services (5 for Milestone 3), each spending at least $1 on every UTC day, for 60 days in a row |
| Day 1 | 2026-11-06 |
| Today's report | **day 54 of 60, no missed day**, verdict OK, no warnings |
| Last day Azure has finished billing | 2026-12-29 |
| Days left | 6 |
| **Day 60** | **2027-01-04** (UTC) |
| Services at $1 or more | **9 every day** (7 needed, so 2 spare) |
| Spend | about $20 (₹1,860) a day |
| The two background jobs that hold spend up | yesterday 16 runs, no failure; today 6 so far, no failure |
| Credit left (estimate) | about ₹99,000 on 2027-01-12. This is computed from the ₹230,490.71 balance you read on 2026-11-06 minus Azure's daily costs; our code cannot read the real balance |

## 2. When the credit arrives (estimate)

1. **2027-01-04**: day 60 ends at midnight UTC.
2. **About 2027-01-06**: Azure finishes billing a day roughly two days later, so this is the first moment Microsoft's
   systems can see all 60 days.
3. **Then Microsoft evaluates the account by itself.** Their page: "You don't need to apply separately for higher credit
   tiers. Your account is automatically evaluated and upgraded when you meet the requirements for the next milestone."
   and "Once you meet the requirement, your credit limit is automatically increased."
4. **How long that takes is not published.** My estimate is the second or third week of January 2027. If nothing has
   changed by **2027-01-25**, open a support request (section 5) and ask.

Where it will show: the Microsoft for Startups dashboard (it read "$5,000 of $150,000 unlocked" on 2026-11-06), and the
credit in the Azure portal under Cost Management + Billing (section 4, step 2).

## 3. Your worry about the 1st of the month

You are right that something dips on the 1st, and it is worth checking, so here are the actual numbers (dollars per
**day**, from Azure's cost data):

| service | Nov 1 | Dec 1 | Dec 2 | Dec 3 | a normal day |
|---|---|---|---|---|---|
| **Container Apps** | **1.13** | **1.15** | 2.94 | 4.22 | 4.5 |
| PostgreSQL | 6.28 | 2.62 | 2.62 | 2.62 | 2.62 |
| Container Registry | 0.77 | 2.27 | 2.27 | 2.27 | 2.27 |
| Foundry Models | 0.91 | 1.42 | 1.42 | 1.42 | 1.42 |
| Foundry Tools | 0.58 | 1.37 | 1.37 | 1.37 | 1.37 |
| Load Balancer | 0.60 | 1.92 | 1.92 | 1.92 | 1.92 |
| Storage | 0.15 | 1.47 | 1.47 | 1.47 | 1.47 |
| Virtual Machines | 1.33 | 2.67 | 2.67 | 2.67 | 2.67 |
| Virtual Network | 0.24 | 1.56 | 1.56 | 1.56 | 1.56 |

(November 1 was before the automation existed, which is why most services were low that day. It is not part of the 60.)

What this shows:
- **Only Container Apps dips on the 1st**, from about $4.50 to about $1.15, and recovers over the next two days. It did
  not go below $1 on December 1. The likely cause is Container Apps' monthly free allowance, which resets on the 1st and
  absorbs the first day or two of usage (see section 6).
- **The other 8 services do not dip.** They are billed by the hour or by the day at a fixed price, or by our jobs, and
  have been flat every day since November 6.
- **Even if Container Apps falls under $1 on 2027-01-01, the grant is safe:**
  - Microsoft's page: "If any workload drops below the threshold, you fall under the required number." So the count
    drops from 9 to 8, and 7 are needed.
  - Under the strictest reading (the same 7 services every one of the 60 days), the 7 services other than Container Apps
    that have held $1 since day 1 are PostgreSQL, Container Registry, Foundry Models, Foundry Tools, Load Balancer,
    Storage and Virtual Machines: exactly 7, still enough for $50,000, and far above the 5 for $25,000.
- The automation already watches this: it alerts by email if fewer than 8 services hold $1 on any finished day.

**My recommendation: change nothing.** Changing the live app on a holiday adds risk for no gain. If you want extra
margin anyway, the one safe step is in section 4, step 5.

## 4. Your steps, in order

**1. Confirm the Business Verification date (do this first; 10 minutes).**
Business Verification is **already done**: Microsoft's Startup and Partner Programs Ops Desk emailed on **2026-07-15**
that it "has been completed successfully" (support ticket **2607100030006859**, which you opened on 2026-07-10 after
the first attempt failed). You do not need to verify again. What matters is the date Microsoft counts from, because the
milestone must be met within 180 days of it:

| if Microsoft counts from | 180 days end | our day 60 (2027-01-04) |
|---|---|---|
| 2026-07-15, verification completed (our record) | 2027-01-11 | **7 days inside** |
| 2026-07-10, ticket opened | 2027-01-06 | 2 days inside |
| 2026-07-08, the sponsorship's start | 2027-01-04 (or 01-03 if that day counts as day 1) | **on the line** |

So the likely deadline is 2027-01-11 and we are inside it. To be certain, find the email and confirm the date with
Microsoft (section 5 has the message to send). If they say the clock started on 2026-07-08, ask them in the same message
to let the milestone be assessed on 60 days completing 2027-01-04.

How Business Verification works, for the record (you have done it; this is only so you know the process):
- It is Microsoft's "Milestone 2": "Complete business verification to confirm your startup is a registered legal
  entity." The startup name and address you registered must match your legal documents.
- It is started from the **Verify your business** button on the Microsoft for Startups page in the Azure portal.
  Microsoft does not publish the list of documents or who checks them. Founders report the portal saying most reviews
  finish "within 7 business days".
- Yours took 5 days: the first attempt failed, you opened ticket 2607100030006859 on 2026-07-10, and it was confirmed on
  2026-07-15.
- Microsoft's FAQ: "After business verification, the $5,000 milestone is available for up to 180 days", and
  "extensions aren't available". So do not plan on an extension; the dates above are what count.

**Where to find the date yourself:** search your inbox for "2607100030006859" or for mail from the Startup and Partner
Programs Ops Desk around 15 July 2026. The Azure portal's Microsoft for Startups page ("Track your application status
and credit milestones") may also show it; Microsoft does not document a date field, and on 2026-11-06 its Milestones card
would not load for you.

**2. Read your real credit balance (5 minutes).**
Your sponsorship sits on a Microsoft Customer Agreement billing profile, so
`microsoftazuresponsorships.com` shows "no sponsorship" for you (checked 2026-11-06). Instead:
- Azure portal → **Cost Management + Billing** → your billing profile → **Azure credits** (Microsoft's FAQ also
  points to **Payment methods** on the same page). Note the remaining balance and its date.
- Tell me the number and I will recheck the projection.
- Also note: on 2026-11-06 the spending limit was recorded as **removed**. That means if the credit ran out, charges would
  go to your payment method. At ~₹1,860 a day and ~₹99,000 left, that is not close, but you should know it.

**3. Test the alert emails (5 minutes).**
Azure portal → **Monitor** → **Alerts** → **Action groups** → `m3-owner`. Check both email addresses say "Subscribed",
then press **Test action group** and pick the email action. You should get a test mail within a few minutes. This is how
you hear about any problem in the last 6 days without asking me.

**4. Leave everything running until at least 2027-01-06.**
Do not stop, scale down or delete: `taxila-web`, `taxila-cin-pg`, `taxila-m3-vm`, `taxila-m3-lb`, `taxilacr`,
`taxilaforge`, or the `m3-keeper` and `m3-verify` jobs. They have delete-locks (`m3-credit-do-not-delete`), but a stop or
a scale-down is not blocked by a lock. After the credit arrives we can switch the extra services off.

**5. Optional extra margin for 2027-01-01 (only if you want it; my recommendation is to skip it).**
Azure portal → Container Apps → `taxila-web` → **Scale** → set **Min replicas** from 1 to 2 → Save. Container Apps then
spends roughly double on the 1st, comfortably over $1 even after the free allowance. Set it back to 1 on 2027-01-03.
Cost: a few dollars. This is a change to the live app; it adds a second copy of it and does not change how it behaves.

**6. Before 2027-03-09: renew the automation's secret.**
The deploy account `sales-enabler-deployer` has a secret that expires 2027-03-30. After that the background jobs cannot
read costs. Azure portal → **Microsoft Entra ID** → **App registrations** → `sales-enabler-deployer` → **Certificates &
secrets** → **New client secret**, then put it in the environment as before. (Only needed if you keep the automation
running after the credit arrives.)

**7. Around 2027-01-25, if the credit has not appeared:** open a support request (section 5) asking for the Milestone 4
evaluation, with the dates from section 1.

## 5. Contacting Microsoft for Startups support

- **Where:** Azure portal → search "Microsoft for Startups" → **Program Overview** → **Overview** tab → **Your Microsoft
  Team** → **Get program support**. Microsoft lists "Business or domain verification (for application or level-up)" as a
  topic it handles, with "24/7 global coverage", in English.
- **If that button is missing** (many founders report it is): Azure portal → the **?** icon at the top → **Help +
  support** → **Create a support request**. Choose the issue type for subscription and billing, and write in the first
  line that it is for Microsoft for Startups program support and ask them to route it there.
- Response time: not published. Microsoft publishes no startup support email address.
- Mention your earlier ticket number (2607100030006859); it ties the request to your verification.

A message you can send (edit as you like):

> Subject: Business Verification date and Milestone 3/4 assessment, Azure sponsorship
>
> Hello. Our business verification was completed on 15 July 2026 (your ticket 2607100030006859). Please confirm the
> exact Business Verification date your system records for our account, which is the date the 180-day Milestone 3
> window counts from.
>
> Since 6 November 2026 our subscription has used at least 7 Azure services each spending over $1 every day; the 60
> days complete on 4 January 2027. Please confirm the account will be assessed for Milestone 4 on that basis, and, if
> your records put the start of the 180 days earlier than 15 July 2026, that the 60 days completing on 4 January 2027
> are accepted.
>
> Thank you.

## 6. Background facts

- **Container Apps' free monthly allowance** (Microsoft's billing page): "The following resources are free during each
  calendar month, per subscription": 180,000 vCPU-seconds, 360,000 GiB-seconds and 2 million HTTP requests. Usage inside
  the allowance costs nothing, which is why Container Apps' bill is lowest on the 1st and climbs back by the 3rd.
- **What counts as a "workload":** Microsoft says "an Azure service you actively use… Each unique service counts", and
  does not say whether that is a service name or a meter. We count one Azure Cost Management service name as one
  workload, and keep 9 to be safe.
- **$1 a day, not $1 in total:** the page's wording is not fully clear, so the automation treats it as every service,
  every day, which is the strict reading.
- **Credit amounts:** Milestone 3 = $25,000 (it also gives a one-time two-year extension to use your credits),
  Milestone 4 = $50,000, Milestone 5 = $150,000 (10+ services and about $3,000 a month for 60 days).
- **Your current sponsorship** (recorded 2026-11-06): $5,000, started 2026-07-08, ends 2027-04-04; about $4,770 of it
  was then due to expire on 2027-04-04.
- **Where the full technical record is:** `docs/design/round7/M3.md` (how the automation works, prices, alerts), on the
  `int/r6` branch.
