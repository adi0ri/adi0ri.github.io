---
layout: portfolio-article
title: Seerlink
description: An internal tool for finding and reviewing local business opportunities at Seeryn.
permalink: /seerlink/
area: projects
---

I co-built Seerlink with my business partner at Seeryn. We use it to find local businesses, see what their websites need, and decide which opportunities deserve a closer look.

[Open the hosted app (sign-in required)](https://seerlink.seeryn.com/)

## A sample review

_Pine & Thread Tailoring is fictional. This example uses synthetic data._

<a href="/assets/img/seerlink-demo.jpg">
  <img class="img-fluid rounded" src="/assets/img/seerlink-demo.jpg" width="1684" height="764" alt="Seerlink demo record showing the contact source, priority score, and mobile viewport audit">
</a>

| Step       | What the reviewer sees                                                                                             |
| ---------- | ------------------------------------------------------------------------------------------------------------------ |
| Discover   | A local tailoring business and its official website, matched to one record.                                        |
| Audit      | The audit flags a missing mobile viewport and records the website that was checked.                                |
| Prioritize | Separate signals for the website opportunity, the business fit, and confidence in the published contact.           |
| Review     | The reviewer checks the evidence and approves or skips the opportunity. An unreachable site goes to manual review. |

## An engineering decision I worked on

I worked on recovery in the research workflow and on keeping the review view current. A failed re-audit preserves the last completed scores. A site the crawler has never reached gets an unavailable audit status. That lets a reviewer distinguish a finding with evidence from an incomplete check.

The application uses a Next.js dashboard, a SQLite persistence layer, and Google Places for business discovery. Website checks use a bounded crawler, and a reviewer makes the final outreach decision.
