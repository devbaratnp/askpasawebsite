# AskPasa Product Requirements Document (PRD)

**Product:** AskPasa  
**Domain:** askpasa.com  
**Market:** Nepal  
**Platforms:** Responsive website, mobile application, business dashboard and admin panel  
**Document status:** Initial product definition for discovery and planning

## 1. Product summary

AskPasa is a Nepal-focused business directory and discovery platform. Customers use it to search and explore businesses by name, category and location. Businesses can submit or manage their profiles. Administrators review submissions and verify business information.

The long-term commercial model is audience-led: first build a useful, trusted platform and grow reach; then monetise visibility through advertising slots, sponsorships and paid business listings.

## 2. Product goals

- Help users find relevant businesses and services.
- Build a useful and structured directory of businesses in Nepal.
- Give businesses a simple way to submit, claim and maintain listings.
- Establish a review and verification workflow.
- Build a scalable foundation for advertising and sponsorship.
- Deliver a consistent experience across website and mobile app.

## 3. User roles

### Visitor
Can browse, search, filter and view public business profiles.

### Registered user
Can manage account details and, subject to final product decisions, save favourite businesses and submit feedback.

### Business owner / representative
Can submit a business listing, claim an existing listing, update permitted profile fields and track listing status.

### Administrator / moderator
Can review submissions, verify information, approve or reject listings, manage categories and locations, and moderate content.

### Advertising / sales manager
Can manage advertiser enquiries, sponsorship inventory, campaigns and performance reporting. This role may be introduced after the initial launch.

## 4. Core customer journeys

### 4.1 Discover a business
1. User opens AskPasa.
2. User searches by business name, service, keyword or category.
3. User optionally selects a city, district or location.
4. AskPasa displays relevant results.
5. User opens a business profile.
6. User views contact details, description, category, location and map.
7. User contacts the business or opens directions.

### 4.2 Submit a business
1. Business representative creates an account or signs in.
2. Representative opens “Add Your Business”.
3. Representative enters business information.
4. Representative submits the listing.
5. Listing receives a pending-review status.
6. Administrator reviews the information and may request changes.
7. Administrator approves or rejects the listing.
8. Approved listing becomes publicly discoverable.

### 4.3 Claim an existing business
1. Representative finds an existing business profile.
2. Representative selects “Claim This Business”.
3. Representative submits ownership or representation details.
4. Administrator reviews the claim and supporting evidence.
5. Administrator approves or rejects the claim.
6. Approved representative receives permitted management access.

The exact verification evidence and claim process must be defined before implementation.

### 4.4 Admin verification
1. Admin opens the pending listing queue.
2. Admin checks required fields and supporting information.
3. Admin checks for duplicates and misleading content.
4. Admin approves, rejects or requests changes.
5. System records the decision, reviewer and timestamp.
6. Business owner can see the listing status.

## 5. Functional requirements

### 5.1 Public website

**Homepage**
- Brand identity, primary navigation and search.
- Search by business, service or keyword.
- Location selector.
- Browse-by-category section.
- Featured or sponsored business placements when available.
- Popular or recently added businesses.
- City and location discovery sections.
- Editorial or local business guide content, if included in the content strategy.
- Clear “Add Your Business” and “Advertise With Us” calls to action.

**Search and directory**
- Search businesses by name and keyword.
- Filter by category and location.
- Sort results using clearly defined options.
- Show listing cards with business name, category, location and relevant status.
- Clearly label sponsored placements.
- Provide useful empty states and no-result suggestions.

**Business profile**
- Business name and logo or cover image.
- Industry and one or more categories.
- Description.
- Address and location.
- Map / Google Maps integration.
- Contact details such as phone, website and WhatsApp where provided.
- Opening hours, photos and social links where supported.
- Verification status.
- Related businesses.
- Sponsored or featured labels where applicable.

**Category and location pages**
- Dedicated pages for business categories.
- Dedicated pages for supported cities or areas.
- Dynamic headings and listing results based on the selected category or location.
- Search-engine-friendly page titles, descriptions and URLs.

### 5.2 Business dashboard
- Account registration and login.
- Add a new business.
- Claim an existing business.
- View listing status: draft, pending, changes requested, approved or rejected.
- Edit permitted business information.
- Upload or update business images.
- Manage contact and location details.
- View basic listing performance when analytics are available.
- Submit advertising or sponsorship enquiries.

### 5.3 Admin panel
- Admin authentication and role-based access.
- Dashboard summary.
- Manage users and business accounts.
- Review pending business submissions.
- Approve, reject or request changes.
- Verify business claims.
- Manage categories, industries, cities and locations.
- Detect and manage duplicate listings.
- Manage featured placements and sponsored labels.
- Moderate descriptions, images and contact information.
- Manage homepage content and editorial content if required.
- Maintain an audit trail of important admin actions.

### 5.4 Mobile application
The mobile app should share the same business data and backend as the website.

Initial mobile capabilities:
- Browse and search businesses.
- Filter by category and location.
- View business profiles and maps.
- Call or open supported contact channels.
- Save favourites if included in the launch scope.
- Sign in and manage an account.
- Submit a business listing or manage an existing listing, depending on the agreed mobile scope.

The app should not become a separate directory with independently maintained data.

## 6. Data model: initial entities

The following entities are a starting point for technical design, not a final database schema:

- User
- Business
- BusinessCategory
- Industry
- Location (country, province, district, city/municipality and area as needed)
- BusinessImage
- BusinessContact
- BusinessClaim
- VerificationRecord
- ListingStatusHistory
- SponsoredPlacement
- AdvertisingCampaign
- Favourite
- Article / Guide
- AdminAuditLog

A business may belong to multiple categories. Location hierarchy and address fields should support Nepal's administrative structure without making the form unnecessarily difficult.

## 7. Trust, safety and quality

- Do not mark a business as verified until the defined review process is completed.
- Display sponsored placements distinctly from organic results.
- Prevent unauthorised edits to claimed business profiles.
- Provide a way to report inaccurate or misleading information.
- Protect user and business-owner accounts.
- Apply file type and size restrictions to uploaded media.
- Keep a record of admin verification and moderation decisions.
- Define a process for duplicate, closed or outdated businesses.

## 8. Search, SEO and content requirements

- Use crawlable public business profile pages.
- Use readable, stable URLs.
- Generate unique page titles and meta descriptions.
- Create category and location landing pages with useful content.
- Add structured data where appropriate and accurate.
- Provide XML sitemaps and canonical URLs.
- Optimise images and page performance.
- Avoid generating large numbers of thin or duplicate pages.
- Build editorial content around genuinely useful local discovery topics.

SEO traffic is a strategic goal, but rankings and traffic outcomes cannot be guaranteed.

## 9. Advertising and monetisation requirements

Monetisation should be introduced after the platform has useful inventory and audience evidence.

Potential products:
- Homepage banner slots.
- Sponsored business listings.
- Featured placements within categories or locations.
- Category sponsorship.
- Sponsored articles or business features.
- Direct brand sponsorship packages.
- Paid enhanced business profiles.

Requirements:
- Clearly label paid placements as sponsored or featured.
- Define placement duration, creative specifications and targeting.
- Provide campaign start/end dates and approval workflow.
- Track impressions and clicks where technically and legally appropriate.
- Provide advertisers with understandable reporting.
- Keep advertising from undermining organic relevance or user trust.

## 10. Non-functional requirements

- Responsive and accessible user interface.
- Secure authentication and authorisation.
- Validated inputs and protected file uploads.
- Reliable backups and operational monitoring.
- Search and listing pages that remain performant as data grows.
- API access for the website and mobile app.
- Maintainable code and documented deployment process.
- Privacy-conscious collection and handling of personal data.
- Localisation readiness for English and Nepali if both are approved.

## 11. Suggested delivery phases

### Phase 0: Discovery and validation
Confirm launch geography, user roles, verification policy, content strategy, mobile scope, technology stack and legal requirements.

### Phase 1: Directory MVP
Build the public website, business search, category/location pages, business profiles, business submission, admin review and essential SEO foundations.

### Phase 2: Business tools and mobile
Build business account management and the mobile app using the shared backend and API.

### Phase 3: Audience and content growth
Improve search quality, expand listing coverage, publish useful guides and establish analytics and reporting.

### Phase 4: Monetisation
Introduce sponsored listings, ad inventory, category sponsorships and advertiser reporting once audience and inventory are ready.

## 12. Acceptance criteria for the initial MVP

- Visitors can search and browse published businesses.
- Visitors can filter by supported category and location.
- Each approved business has a public profile page.
- Business representatives can submit a listing.
- New submissions are not publicly published before admin approval.
- Admins can approve, reject or request changes.
- Business profiles display their available contact and location information.
- Sponsored content, when introduced, is visibly labelled.
- Public pages work on common mobile and desktop screen sizes.
- Public business and category pages have basic SEO metadata.

## 13. Open questions

These decisions require client confirmation:
1. Which cities or regions are included in the first launch?
2. Is the launch interface English-only, Nepali-only or bilingual?
3. Will visitors need accounts to save or review businesses?
4. Will reviews and ratings be included in the first release?
5. What documents or evidence are required for business verification?
6. Which contact methods are supported?
7. Which mobile platforms are required at launch?
8. Which features must be available in the mobile app versus the website?
9. Who supplies and maintains the initial business data?
10. What advertising formats and approval rules will be supported?
11. What technology stack and hosting constraints has the client approved?
12. What privacy, terms and business-listing policies must be published?
