# EduFlow: Google Play store listing

Everything Play Console asks for, ready to paste. The app is the website
https://eduflow.nexvoratechnologies.co.in in a Trusted Web Activity (`android/`).

- **Package name:** `in.co.nexvoratechnologies.eduflow`
- **The file to upload:** `android/app/build/outputs/bundle/release/app-release.aab`
- **Upload key:** `G:/1.AI-project/APP-Signing-Details/eduflow-android-signing/` (back it up; never in git)
- **Upload key SHA-256** (already in `/.well-known/assetlinks.json`):
  `A5:E9:2F:3D:94:AC:22:AA:EC:4F:6A:C0:7B:5F:4F:36:C0:85:51:D5:B1:3B:29:25:D1:AA:25:CB:C5:F2:FB:92`
- After the first upload, copy Play's **App signing key** SHA-256 (Setup → App
  signing) and add it to `public/.well-known/assetlinks.json` next to the one above.

## Graphics (this folder)

| Play Console field | File |
|---|---|
| App icon (512×512) | `icon-512.png` |
| Feature graphic (1024×500) | `feature-graphic.png` |
| Phone screenshots (1080×1920), in order | `screenshots/01-dashboard.png` … `06-tests.png` |

## Other fields

- **App category:** Business. **Tags:** Education, Productivity.
- **Contact email:** sarkarsantanu69@gmail.com · **Phone:** +91 98042 43159
- **Website:** https://eduflow.nexvoratechnologies.co.in
- **Privacy policy:** https://eduflow.nexvoratechnologies.co.in/privacy.html
- **Account deletion URL:** https://eduflow.nexvoratechnologies.co.in/delete-account.html
- **Free or paid:** Free. **In-app purchases:** No.

## App content forms (Policy → App content)

**App access:** "All or some functionality is restricted". Give Google:

```
Open the app. On the sign-in screen enter:
Username: demo-coaching
Password: demo1234
This is a demo coaching centre with sample students, fees, batches and tests; every feature is available.
Head office (franchise) view: username demo-ho, password demo1234.
Reviewers can also create their own centre from "Create an account" on the sign-in screen.
The demo centre cannot be deleted; a centre the reviewer creates can be deleted from My Profile → Delete my account.
```

Do not change those passwords while the app is in review.

**Ads:** No.

**Content rating:** category *Utility, Productivity, Communication or Other*.
Everything No. (No user-to-user chat, no location sharing, no purchases of
digital goods. WhatsApp reminders open in the owner's own WhatsApp.)

**Target audience:** 18 and over only. The app is for owners and teachers of
coaching centres; students and parents never sign in. Not designed for children.

**News / Health / Government app:** No.

**Financial features:** "My app doesn't provide any financial features". (It
records fees a centre collects; parents pay the centre directly by its own UPI
QR or in cash. No money moves through EduFlow.)

**Data safety:**

- Collects data: **Yes**. Shared with third parties: **No** (hosting, file
  storage and Google Analytics act as service providers for EduFlow, which
  Play does not count as sharing).
- Encrypted in transit: **Yes**. Users can request deletion: **Yes**
  (in the app: My Profile → Delete my account; on the web: the deletion URL above).

| Data type | Collected | Required? | Purpose |
|---|---|---|---|
| Personal info → Name | Yes | Required | App functionality, Account management |
| Personal info → Email address | Yes | Required | Account management |
| Personal info → Phone number | Yes | Required | App functionality, Account management |
| Personal info → Address | Yes | Optional | App functionality |
| Personal info → Other info (student date of birth, school, class) | Yes | Optional | App functionality |
| Financial info → Other financial info (fees, payments, centre UPI ID) | Yes | Required | App functionality |
| Photos and videos → Photos (student photos, logo, UPI QR) | Yes | Optional | App functionality |
| App activity → App interactions (Google Analytics page counts) | Yes | Required | Analytics |

Not collected: location, contacts, messages, audio, health, calendar, files,
web history, device IDs, crash logs.

---

## English (en-IN)

### App name (30 max)

```
EduFlow: Coaching Centre App
```

### Short description (80 max)

```
Students, fees, attendance and WhatsApp fee reminders for your coaching centre.
```

### Full description (4000 max)

```
EduFlow runs the office of your coaching class, tuition centre or activity school, so you can spend your time teaching.

Built for abacus and Vedic maths centres, coaching classes, tuition centres, computer institutes, spoken English, dance, music, drawing and yoga schools, preschools and multi-activity centres.

ADMISSIONS AND STUDENTS
• Add students with photo, parents' contacts, course and batch
• Import your existing list from Excel or CSV in one go
• Auto-generated student IDs and printable ID cards
• Search, filter by batch or status, and export any list

FEES WITHOUT THE CHASING
• Monthly fees are raised automatically for every active student
• Record cash and UPI payments and print receipts
• See today's collection, this month's total and every pending fee
• Parents pay you directly by your own UPI QR. EduFlow takes no commission.

WHATSAPP REMINDERS
• Ready-written fee reminders open in your own WhatsApp with the parent's name and amount filled in. You just press send.
• Absent alerts, birthday wishes and announcements to the parents' group
• No message packs and nothing to top up

BATCHES, ATTENDANCE AND TESTS
• Batches with days and timings
• Mark attendance in seconds; parents of absent students can be told at once
• Record test scores and get automatic rank lists and result cards
• Level promotions for abacus and graded courses

CERTIFICATES AND MORE
• Course and level certificates with a QR code anyone can scan to verify
• Materials and books issued, events, expenses and profit
• Teacher logins that see only attendance and marks, never your money

FOR FRANCHISES
• A head office view across all your centres

SAFE AND PRIVATE
• Each centre's data is kept separate and is never shared with another centre
• Deleted records go to Trash first, so a slip is never a loss
• Export everything to Excel at any time, or delete your account from My Profile

Sign in with the username and password you chose when you created your centre.
```
