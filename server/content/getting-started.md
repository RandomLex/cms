# Getting Started

Welcome! This guide will help you understand how to work with TechVision and what to expect from our engagement process.

## Step 1: Discovery Call

We start with a free 30-minute call to understand:
- Your business goals and challenges
- Current technology landscape
- Timeline and budget expectations

## Step 2: Proposal

Based on our conversation, we'll prepare a detailed proposal including:
- Recommended approach and technology stack
- Project timeline with milestones
- Cost estimate and payment schedule
- Team composition

## Step 3: Kickoff

Once the proposal is approved:
1. We assign a dedicated project manager
2. We schedule a kickoff meeting with all stakeholders
3. We set up communication channels (Slack, Jira, or your preferred tools)
4. Development begins!

## Step 4: Development & Delivery

During development:
- **Weekly demos** — see progress every week
- **Bi-weekly reports** — track timeline and budget
- **Continuous feedback** — we iterate based on your input

## Step 5: Launch & Support

After launch:
- We monitor the application for the first 2 weeks
- We fix any issues that arise at no extra cost
- We hand over documentation and training materials
- Ongoing support is available if needed

---

## Code Examples

Here are some integration snippets our team commonly uses:

**JavaScript — API call example:**

```javascript
async function fetchPages() {
  const response = await fetch('/api/pages');
  const pages = await response.json();
  console.log('Loaded pages:', pages.length);
  return pages;
}
```

**Python — data processing script:**

```python
import json
import requests

def get_pages(base_url):
    response = requests.get(f"{base_url}/api/pages")
    pages = response.json()
    for page in pages:
        print(f"  - {page['title']} ({page['slug']})")
    return pages
```

**HTML — embedding the portal:**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>CMS Portal</title>
  </head>
  <body>
    <div id="root"></div>
    <script src="/main.js"></script>
  </body>
</html>
```

**CSS — custom theme override:**

```css
:root {
  --brand-color: #3399ff;
  --sidebar-bg: #f5f5f5;
  --content-bg: #ffffff;
}

.sidebar { background: var(--sidebar-bg); }
.nav-item.active { color: var(--brand-color); }
```

---

Ready to start? [Contact us](contact.md) today!
