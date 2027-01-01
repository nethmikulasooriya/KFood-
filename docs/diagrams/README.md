# KFood system design

These diagrams describe the planned first release for one restaurant. See the [software requirements](../requirements.md) for the business rules and acceptance examples.

## Use cases

Visitor represents public access shared by everyone. Guest represents a visitor who can register. Signing in gives customers access to their bookings and administrators access to restaurant management.

![KFood use cases for public browsing, bowl customization, cooking, customer bookings and administration](use-case-diagram.png)

[Editable use case diagram](use-case-diagram.drawio)

## Domain classes

The five teal classes represent MongoDB models. The browser stores a saved bowl locally and resolves its product and topping IDs against the current menu. A reservation holds a table independently of the bowl.

![User and Table each have many Reservations. A SavedBowl references one ramen Product and optional Toppings.](class-diagram.png)

[Editable class diagram](class-diagram.drawio)

## Editing

Open the relevant source in [diagrams.net](https://app.diagrams.net/), save the edited source and export a PNG with the same base filename. Commit both versions together.
