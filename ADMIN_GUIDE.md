# Echoloop - Admin Guide for Community Heads

## Overview

As a community head, you have access to comprehensive analytics and management tools to track resource conservation across your blocks and households.

---

## Dashboard Navigation

### Main Dashboard (`/community/overview`)

**Shows:**
- Total community credits earned
- Active household percentage
- Total water saved (liters)
- Total waste diverted (kg)
- Total energy saved (hours)
- 30-day trend chart
- Block performance cards

**Actions:**
- 📊 View detailed analytics
- 📤 Export data as CSV
- 📋 Generate reports
- ⚙️ Access settings

---

## Block Management

### View Block Details (`/community/block/:blockId`)

1. **Block Header**
   - Total households in block
   - Active households count & percentage
   - Total credits earned
   - Week-over-week growth

2. **Household Grid**
   - See all 10 houses per block
   - Cards show:
     - House number
     - Resident names
     - Status badge (🟢 Active, ⚪ Inactive, 🔵 New)
     - Credits this week
     - Total reports
     - Current streak
     - Last activity timestamp

3. **Filtering & Sorting**
   - **Search**: By house number or resident name
   - **Filter Status**: All, Active, Inactive, Top performers
   - **Sort By**: Credits (high to low), Recent activity, House number
   - **Pagination**: 20 houses per page

### Monitor Household Activity

Each household card shows key metrics:

| Metric | Meaning |
|--------|---------|
| 🟢 Active | Reported in last 7 days |
| ⚪ Inactive | No reports in last 7+ days |
| 🔵 New | Joined less than 7 days ago |
| 🔥 Streak | Consecutive days reporting |
| 📝 Reports | Lifetime report count |

---

## Household Deep Dive

### View Household Details (`/community/house/:houseId`)

**Household Information**
- House number and resident names
- Status badge
- Total credits (all-time & this month)
- Block rank
- Join date

**Activity Timeline**
- Chronological report history
- Pagination: 10 reports per page
- Filter by category: All, Water, Waste, Energy
- Offline sync status indicator

**Charts & Visualizations**

1. **Weekly Bar Chart**
   - Last 8 weeks of data
   - Credits earned per week
   - Hover to see exact numbers

2. **Category Breakdown Pie Chart**
   - Distribution: Water %, Waste %, Energy %
   - Visual representation of weak areas
   - Legend with percentages

3. **Streak Indicator**
   - Current consecutive days reporting
   - 🔥 Animated flame icon
   - Contextual message ("Amazing!", "Keep it up!")

**Comparison Metrics**
- vs Block Average: Shows % above/below
- vs Top Performer: Shows gap
- Month-over-Month Growth: Track improvement

---

## Leaderboard & Rankings

### Access Leaderboard (`/community/leaderboard`)

**Three Ranking Categories:**

1. **🥇 Top Performers** (Tab 1)
   - Rank 1-10 by credits this month
   - Each entry shows:
     - Rank number (with badge emoji)
     - House number
     - Resident names
     - Credits earned this month
     - Reports submitted this week
     - Total reports
     - Share button

2. **📈 Most Improved** (Tab 2)
   - Top 5 with biggest credit gain vs last month
   - Shows:
     - Improvement amount & %
     - Current total credits
     - Month-over-month comparison
     - Share button for celebration

3. **🔥 Consistency Award** (Tab 3)
   - Top 5 by longest reporting streak
   - Shows:
     - Current streak (🔥 X days)
     - Reports submitted
     - Total credits earned
     - Encouragement message
     - Share button

**Features:**
- Click any household to view details
- Share achievements via WhatsApp, Email
- View info card explaining rankings
- Tap household name to see more details

---

## Data Export & Reporting

### Generate Reports

**Export Block Data as CSV**
1. Open Block View
2. Tap **"Export Data"** button
3. Choose format: CSV or PDF
4. File downloads automatically

**CSV Includes:**
- House numbers
- Resident names
- Credits this week
- Total credits
- Last active date
- Total reports
- Status

**Export Household Data**
1. Open Household Details
2. Tap **"Export Activity"**
3. Select date range
4. Download includes all reports with timestamps

---

## Analytics & Insights

### Key Metrics to Monitor

**Engagement Metrics**
- % Active households
- Average reports per household
- Trend direction (↗ improving, ↘ declining)

**Impact Metrics**
- Total water saved (liters)
- Total waste diverted (kg)
- Total energy conserved (kWh)
- CO2 prevented (kg)

**Performance Metrics**
- Top block in community
- Most improved block
- Lowest engagement block (needs attention)

### Trend Analysis

- 📊 30-day sparkline shows pattern
- Peak reporting days/times
- Seasonal variations
- Week-over-week comparison

---

## Social Proof & Motivation

### Share Achievements

1. **Household Achievement**
   - Go to Leaderboard
   - Tap **"Share"** button
   - Choose: WhatsApp, Email, or Copy link
   - Pre-written message auto-generates

2. **Block Celebration**
   - After major milestone (e.g., 1000 credits)
   - Generate message
   - Share to community group

3. **Sample Messages**
   - "🏆 House 5, Block A ranked #1 in credits! 🎉"
   - "📈 Block B improved by 45% this month! 📈"
   - "🔥 Block C: 7-day reporting streak!"

---

## Community Engagement

### Block Challenges

1. **Create Challenge**
   - Settings → Create Challenge
   - Set period (weekly/monthly)
   - Define goal (total credits, % active)
   - Choose competing blocks

2. **Monitor Progress**
   - Real-time leaderboard updates
   - Notifications when blocks advance
   - Winner announcement

3. **Rewards**
   - Bonus credits for winning block
   - Public recognition
   - Certificates (printable)

---

## Managing Households

### Add New Household

1. Block View → "Add Household"
2. Enter house number
3. Add resident names & count
4. Send invite via SMS/WhatsApp
5. Resident receives invite link

### Edit Household Information

1. Open Household Details
2. Tap **"Edit"**
3. Update resident info
4. Save changes

### Remove Household

1. Open Household Details
2. Tap **"..."** menu
3. Select **"Remove Household"**
4. Confirm action
5. Data archived (not deleted)

### Reset Credits

1. Block View → Select household
2. Tap **"..."** menu
3. Select **"Reset Credits"**
4. Choose: Reset to 0, Reset month only
5. Enter reason for audit trail
6. Confirm

---

## Advanced Features

### Household Segmentation

**By Status:**
- Active (reported in last 7 days)
- Inactive (7+ days without report)
- New (joined < 7 days ago)

**By Performance:**
- Top 10% (highest credits)
- Middle 80%
- Bottom 10% (needs engagement boost)

### Weak Area Analysis

1. View community-wide breakdown by category
2. Identify trends (e.g., "low waste segregation")
3. Send targeted tips
4. Track category-specific improvements

### Anomaly Detection

The system flags suspicious patterns:
- Sudden credit spikes (possible fraud)
- Reports at unusual times
- Unusually high amounts
- Manual review recommended

---

## Settings & Configuration

### Account Settings

1. Tap **Settings** ⚙️
2. Update profile information
3. Change password
4. Manage two-factor authentication

### Block Management

1. **Edit Block Info**
   - Block name, location
   - Target credits
   - Active rules

2. **Invite Residents**
   - Generate bulk invite links
   - Send via email/SMS
   - Track sign-up status

3. **Reports & Export**
   - Scheduled reports (daily/weekly/monthly)
   - Email delivery
   - Format preference (PDF/CSV)

### Notification Preferences

1. **Engagement Alerts**
   - When household goes inactive
   - When block hits milestone
   - New challenge results

2. **Report Notifications**
   - Daily summary
   - Weekly analytics
   - Monthly leaderboard

---

## Troubleshooting

### Dashboard Loads Slowly

1. Check internet connection
2. Clear browser cache
3. Try different browser
4. Contact support

### Export Fails

1. Check file size (>100MB may take time)
2. Reduce date range
3. Try CSV instead of PDF
4. Try again later

### Household Data Missing

1. Check if household is marked "active"
2. Verify household created successfully
3. Check for data sync issues
4. Contact support if persisted

### Rankings Not Updating

1. Clear cache and refresh
2. Check if calculation is still running
3. Wait 5 minutes for background update
4. Contact support

---

## Best Practices

### Engagement Strategies

1. **Recognition**: Share top performers
2. **Challenges**: Monthly block competitions
3. **Transparency**: Show impact visualizations
4. **Incentives**: Bonus credits for milestones
5. **Communication**: Weekly status updates

### Data Quality

1. Monitor for unusual patterns
2. Verify high outlier reports
3. Keep household info updated
4. Respond to issue reports

### Regular Reviews

- Weekly: Check active % and trends
- Monthly: Full analytics review
- Quarterly: Engagement strategy review
- Annually: Community impact assessment

---

## Support & Resources

### Get Help

1. **In-App Help**: Settings → Admin Help
2. **Community Forum**: [forum.echoloop.app](https://forum.echoloop.app)
3. **WhatsApp Support**: [Send message](https://wa.me/918800000000)
4. **Email**: admin@echoloop.app

### Documentation

- User Guide: [User Guide](USER_GUIDE.md)
- Architecture: [Architecture Docs](ARCHITECTURE.md)
- API Reference: [API Docs](API.md)

---

## FAQ

**Q: How often does data update?**
A: Real-time with 1-2 minute delay for aggregations.

**Q: Can I see individual report details?**
A: Yes, open household details and scroll timeline.

**Q: How do I contact residents?**
A: Use "Send Message" in household details (SMS/WhatsApp).

**Q: Can I print reports?**
A: Yes! Use browser print function or export to PDF.

**Q: How is security maintained?**
A: End-to-end encryption, role-based access, audit logs.

---

**Thank you for leading your community!** 🌱

---

*Echoloop v1.0.0 | Last Updated: April 2026*
