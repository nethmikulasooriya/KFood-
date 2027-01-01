# KFood — Software Requirements

**Version 1 · Planned scope · Single restaurant**

KFood helps diners explore a Korean instant ramen menu, build a bowl within their budget and reserve a table. At the restaurant, diners can show their selection at the counter and either cook the ramen themselves or ask staff to prepare it.

A **saved bowl** is a personal menu selection. A **reservation** holds a table. Neither action places a food order or takes payment.

## Users and access

| User | Access |
| --- | --- |
| Guest | Browse the menu, build and save a bowl on the current device, and use the cooking guide. |
| Registered customer | Use the public features and create, view or cancel their own reservations. |
| Administrator | Use the public features and manage the menu, tables and reservations through a protected dashboard. |

Guests do not need accounts. Public registration creates a customer account. Only authorized administrators can access management functions.

## Functional requirements

### Menu and in-store experience

| ID | Requirement |
| --- | --- |
| FR01 | Show featured products, opening hours, location and contact details on the home page. |
| FR02 | Display menu items by category with a photo, name, price in LKR and a visible sold-out label when unavailable. |
| FR03 | Let diners search by name, filter by category, flavour, price and spice level, and sort by price. |
| FR04 | Show product details, including available ingredient information and cooking instructions where applicable. |
| FR05 | Let diners build a bowl from one available ramen product and optional available toppings. |
| FR06 | Show an itemized total and recalculate it whenever the ramen or toppings change. |
| FR07 | Offer a simple 3D bowl preview. Keep the selection, price and summary usable without 3D. |
| FR08 | Let diners save a bowl in the current browser and reopen its summary to show staff. Recheck prices and availability when reopening it. |
| FR09 | Show step-by-step instructions for self-cooking and offer a countdown based on the selected ramen’s cooking time. Support start, pause, resume, reset and a completion alert. |

### Accounts and reservations

| ID | Requirement |
| --- | --- |
| FR10 | Allow customers to register with an email address and password. Reject duplicate email addresses. |
| FR11 | Allow customers and administrators to sign in and sign out. Deny access to blocked accounts. |
| FR12 | Let customers check availability by date, time and group size before confirming a reservation. |
| FR13 | Confirm a reservation only when a suitable table is available. Show the confirmed date, time and group size. |
| FR14 | Provide a My Bookings page where customers can view their reservations and cancel upcoming confirmed bookings. |

### Administration

| ID | Requirement |
| --- | --- |
| FR15 | Let administrators create, edit and remove menu items, including prices, images and cooking details. |
| FR16 | Let administrators mark products as featured, available or sold out. |
| FR17 | Let administrators add, edit and remove toppings and update their prices and availability. |
| FR18 | Let administrators manage table numbers, seating capacity and active status. |
| FR19 | Let administrators view reservations by date and mark confirmed bookings as cancelled or completed. |
| FR20 | Show daily reservation counts by status and the expected guest count for confirmed bookings. |

## Business rules

- **Bowl pricing.** The total equals the current base price plus the prices of the selected toppings. Flag unavailable items when a saved bowl is reopened.
- **Booking eligibility.** Accept only future slots within opening hours. Group size must be a positive integer and fit the assigned table.
- **Double-booking prevention.** A table can have at most one confirmed reservation for a given slot, even when requests arrive simultaneously. Different tables can be booked at the same time.
- **Cancellation.** Cancelling a confirmed reservation releases the table for that slot. Keep the cancelled record in the booking history.
- **Cooking preference.** Diners request staff preparation at the counter. The website provides instructions for diners who choose to cook.

### Proposed booking rules to confirm with the restaurant

Use fixed one-hour slots, assign one active table per reservation and display times in Sri Lanka local time (Asia/Colombo). Allow cancellation until the slot starts. Confirm the slot duration, cancellation cutoff and table assignment policy before implementing reservations.

## Non-functional requirements

| ID | Quality | Acceptance criterion |
| --- | --- | --- |
| NFR01 | Mobile usability | Diners can browse the menu, build a bowl and book a table on phone and desktop screens without horizontal scrolling. |
| NFR02 | Access control | The backend checks permissions on every protected request, including requests sent directly to the API. |
| NFR03 | Credential protection | Store only password hashes. Exclude passwords and hashes from API responses and keep database credentials out of version control. |
| NFR04 | Data integrity | Reject invalid prices, spice levels, group sizes and booking times before saving changes. |
| NFR05 | Error handling | Explain validation failures and booking conflicts without exposing stack traces or connection details. |
| NFR06 | Performance | Load 3D assets only when needed. Diners can browse the menu without downloading the 3D model. |
| NFR07 | Maintainability | Keep backend routing, request handling and data models in separate modules. |

## Acceptance examples

| Scenario | Expected result |
| --- | --- |
| A guest selects ramen at LKR 1,200, cheese at LKR 150 and an egg at LKR 100. | The total is LKR 1,450. Removing cheese changes it to LKR 1,300. |
| A saved topping sells out before the next visit. | The reopened bowl flags the topping and lets the diner revise the selection. |
| Two customers simultaneously request the last suitable table for the same slot. | Exactly one booking is confirmed. The other customer sees an availability conflict. |
| A customer tries to cancel another customer’s reservation. | The backend rejects the request and the reservation stays unchanged. |
| A customer cancels an upcoming reservation. | The booking remains visible as cancelled and the slot becomes available again. |
| The browser cannot render the 3D preview. | The diner can still select toppings, see the total and save the bowl. |

## Outside version 1

Online ordering, shopping carts, payments, delivery, order tracking, live queues, AI recommendations and cross-device bowl syncing are outside this release.
