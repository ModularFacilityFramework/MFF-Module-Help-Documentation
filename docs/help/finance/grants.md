---
title: Grants
audience: all
updated: 18/12/2026
---

## What it is for {#grants}

GPU allocations, a list of PhD students who use EM IT, and the tracking of grants.

## Searching the lists {#grants-search}
Each status list, the GPU allocations and the PhD allocations have a search box above them. Type in the search box to see only the rows that contain what you typed. Several words: a row must contain all of them. Dates can be typed as dd/mm/yyyy. The box shows how many rows match ("3 of 40"). Your search is kept when you leave the page or reload.

## GPU allocations {#grants-gpu}
One line says that a group has a number of GPUs from a start date to an end date. Both days count. No end date means open-ended. A group can have several lines. The lines running today decide how many GPUs the group gets on the cluster.

To add one (managers only):
1. Click **+ Add GPU allocation**.
2. Choose the **Group** and, if you wish, the **PI**.
3. Give the number of GPUs and the **Start date**. Leave **End date** empty for open-ended.
4. Click **Save**.

The line belongs to the year that was selected when you added it.

- **⚠ set dates** marks an old line that never had dates. It is read as the whole financial year until someone edits it.
- **Total allocated today** adds every line running today, from all years, and compares it with the number of GPUs in the cluster. It shows how many are free, or that the cluster is **oversubscribed**.
- When a new year is made with **+**, the GPU allocations still running are copied into it, starting on its first day. The older line then counts only up to the day before, so the same GPUs are never counted twice, and the total allocated does not change. Changing the copy changes the total only from the new year's first day.
- **cluster size unknown** means the number of GPUs could not be read from the cluster's job system. The total allocated is still right.

## PhD student allocations (EM IT) {#grants-phd}
You cannot edit this list. It shows the PhD students who have a quantity of the service called **EM IT** on the [Recovery](finance/recovery#recovery) tab this year.

## Grant tracking {#grants-tracking}
A grant moves through three lists: **Costed**, **Active** and **Archived**.

1. Click **+ Add grant**.
2. Fill in at least the **Funder**, the **Costing year**, the **Length** (1 to 20 years) and the **Rate type** (Direct or FEC). For the **Contact name**, pick a person, or type a name and choose **Use "<name>" (not in the app)**; the last word of a typed name is taken as the last name. The email is still typed.
3. Give the quantity of each service costed, per year of the grant.
4. Click **Save**. The grant appears under **Costed**.
5. Click **Activate** when it starts, or **Archive** when it is over or not wanted. **Restore** brings an archived grant back to Active.

**Active period** begins with the financial year after the costing year and lasts the length of the grant. It names the first and last of those years by the calendar year in which each starts.

The lists show grants costed in the selected year, or active in it. Tick **Show grants of every year** to see them all.

A padlock beside a grant's costing year means that year is frozen: the grant has no buttons, even while you look at another year. A frozen year cannot be chosen as a costing year.
