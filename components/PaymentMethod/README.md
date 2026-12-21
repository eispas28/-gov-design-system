Saved payment-method rows for the order checkout — brand chip, masked number, "Credit Card (CC)" subtitle, and a radio affordance when selectable. Mirrors the order "Payment Method · ending with 9849" pattern.

```jsx
const [sel, setSel] = React.useState("visa");
<PaymentMethod brand="visa" last4="9849" selected={sel==="visa"} onSelect={() => setSel("visa")} />
<PaymentMethod brand="mastercard" last4="4021" />
```

Brands: visa, mastercard, amex, discover. Selected state uses the teal border + tint.

## Accessibility

**Built in**

- Card brand mark is `aria-hidden`; text names the method.

**You provide**

- Put selection inside a RadioGroupItem or a real radio.

**Keyboard**

- Follows the control you wrap it in.
