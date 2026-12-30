# Urban shopping experience

Reference direction agreed with the user: My City App Tadipatri, Zepto and Blinkit. Keep Urban's branding and implement features page by page.

## Reference sources

- [My City App Tadipatri](https://mycitiapps.in/): local store discovery and delivery of everyday needs.
- [Zepto groceries](https://www.zepto.com/buy-grocery): product selection, pack sizes, location-dependent availability, order tracking and checkout.
- [Blinkit](https://blinkit.com/) and [FAQ](https://blinkit.com/faq): everyday shopping, order support and local delivery.

These are product references, not a requirement to reproduce their branding, imagery, delivery guarantees or offers.

## Home page implemented

- Compact illustrated banner with a direct shopping action.
- Persistent search, cart and delivery-area information.
- Image-led category shortcuts and working grocery/fashion promotions.
- Product variants, stock indicators, quantities, search and price sorting.
- Nearby store cards filtered by approval, open status and distance from the configured Tadipatri centre.
- Mobile layouts and light/dark themes.

Only the existing grocery and men's fashion catalogue is shown. Additional categories need actual catalogue and stock data.

## Stage 3 cart and checkout

- The bag shows product variants, quantities, line totals and a delivery estimate. It checks whether a nearby store can supply the complete bag.
- Guest checkout returns customers to order review after sign-in. Customers can edit the bag before submitting a cash-on-delivery order.
- The delivery area is fixed to central Tadipatri. Prices and times are estimates. The server selects the store and calculates the final total.

## Stage 5 customer account

- Profile shows the customer's contact details, current delivery area and shortcuts to the bag and orders.
- Settings saves the device, light or dark theme in the current browser. Help answers common order and delivery questions.
- Contact details are read-only. Saved addresses, profile editing and direct support require additional services.

## Stage 6 partner dashboards

Store, rider and admin accounts see searchable work queues. Spring is the default API. Store inventory is read-only with Spring and admins manage availability. For the optional Node API, set `VITE_BACKEND=node` before launching Vite or building to enable its inventory editor, store toggle and pickup action. This flag configures the interface only.

The Spring pickup and delivery actions do not validate codes on the server. The frontend checks codes when present, but server-side verification is still needed. The customer map destination is the demo centre.

## Stage 7 rider dashboard

Riders see their assigned deliveries, pickup and drop-off steps, cash due, directions and completed orders. The active queue prioritizes deliveries already on the road. Refresh checks the existing state endpoint. Dispatch and server-side code verification remain backend work.

## Stage 8 admin dashboard

Admins can filter the loaded orders, review partner applications, manage store availability and assign approved riders. The overview sums sales and commission for delivered orders only. Rider workloads count active assignments, not GPS or online availability. Activity lists audit records when supplied by the API.

## Product preview

Select a product illustration or name on the home or category page to preview its details. The preview uses the catalogue’s available variants and prices, and updates the shared bag. Escape or Close returns to the catalogue. View bag opens checkout with the selected quantities.

## Next page-by-page work

1. Login/signup: Stage 2 implements email/password login, customer/store/rider signup, inline validation, optional contact phones, password visibility, loading/error states, and a separate demo-account section. Genuine OTP delivery and password-reset email require provider integration and remain future work.
2. Future checkout integrations include saved addresses, address-specific serviceability, fees and online payments.
3. Orders: reliable status transitions, cancellation, tracking and reorder.
4. Profile integrations include editing contact details, managing addresses and contacting support.
5. Store/rider/admin: fulfilment controls, inventory, assignments and operations.

Promotions currently link to categories. Discounts, coupons, reviews, live rider maps, refunds and online payments are not implemented by these home-page changes. Add them with corresponding backend services and data when their page is developed.
