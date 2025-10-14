# **App Name**: MedTrack Package System for FLMC & FAMC

## Core Features:

- Package Logging with Smart Checklist: Log received packages, reconcile against existing orders via an auto-linked checklist UI, and allow for partial receipts.
- Order Management: Create, view, and edit orders with vendor, order number, items, and quantities. Track remaining quantities and order status.
- Office Supply Requests: Submit and track office supply requests with status updates (new, approved, ordered, declined).
- Reporting Dashboard: Generate reports on packages received, orders placed, fill rate, and open alerts, with filters for center, time granularity (week/month/year), and date range. Export to CSV.
- Alerting and Notifications: Automatically identify missing items after package reconciliation, create/update alerts, and trigger email notifications to admin@firstlithonia.com. Supports a daily digest of active alerts. The LLM will act as a tool in this system to check to make sure it's been enough time for orders to have been received, and add an indicator based on this in its reporting
- Role-Based Authentication: Secure the application with role-based access control (admin, staff).
- Data Reconciliation Engine: Auto-link packages to orders, reconcile received quantities, update order status, and manage missing item alerts based on defined business rules.

## Style Guidelines:

- Primary color: Maroon (#800000) to align with the medical centers' branding. Maroon conveys sophistication and trust. It is important to choose an appropriate maroon that doesn't make text hard to read. It must also stand out from the selected background.
- Background color: Light gray (#F0F0F0) to offer a clean and neutral backdrop, ensuring that the maroon and other design elements stand out.
- Accent color: Light Blue (#ADD8E6) to highlight key actions and interactive elements. It offers good readability when on the background or against maroon.
- Font pairing: 'Inter' (sans-serif) for body text to ensure readability and a modern feel; 'Belleza' (sans-serif) for headlines for a stylish, artful flair.
- Use clear and consistent icons to represent actions and statuses (e.g., package status, order status, alert status). Consider using icons from a library like FontAwesome or Material Icons.
- Employ a clean, structured layout using Tailwind CSS grid and flexbox. Prioritize key information and ensure intuitive navigation. Utilize white space effectively to avoid clutter.
- Incorporate subtle animations to enhance user experience (e.g., loading spinners, transition effects, and hover states). Ensure animations are performant and do not distract from core functionality.