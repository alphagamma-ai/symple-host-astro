---
title: "How to Add a Guest's GST Details to an Invoice"
description: "Add a business guest's company name, GSTIN and billing address to their invoice, and make sure your own GSTIN shows on every guest invoice."
category: platform-guides
section: Quotes & payments
sectionOrder: 4
tags:
  - Invoices
  - GST
  - GSTIN
  - Taxes
  - India
date: '2026-12-31'
draft: false
---

Business guests in India often ask for their company name, GSTIN (their GST registration number) and billing address on the invoice. You add these on the invoice itself, after the booking is created.

The same steps work for any tax number, such as a VAT number.

## Add the Guest's GST Details

1. Go to **Reservations** and open the booking.
2. Find the **Charges & invoices** card.
3. Next to the invoice, click **Open invoice**. It opens in a new tab.

![The Charges & invoices card on a reservation, with the Open invoice button next to the invoice](/uploads/add-guest-gst-details-to-an-invoice/open-invoice.png)

4. Scroll down to **Additional Information** and click **Edit**.
5. Type the guest's details. You can copy this layout:

```text
Bill to: Acme Travel Private Limited
GSTIN: 29ABCDE1234F1Z5
Billing address: 12 Example Road, Bengaluru, Karnataka 560001
```

6. Click **Save**.

![The Additional Information box with a company name, GSTIN and billing address typed in, and the Save button](/uploads/add-guest-gst-details-to-an-invoice/edit-additional-information.png)

The details now show on the invoice, on the guest's copy and in the PDF. To change them later, click **Edit** again.

![The saved company name, GSTIN and billing address under Additional Information on the invoice](/uploads/add-guest-gst-details-to-an-invoice/saved-details.png)

⚠️ **Check the GSTIN before you save.** SympleHost prints exactly what you type and doesn't check the number.

## Good to Know

- **There are no GST fields on the booking form.** Add the details to the invoice right after you create the booking, so you don't forget.
- **Each invoice has its own details.** If a booking has more than one invoice, for example a separate one for extra services, add the details to each.
- **Monthly invoices for long stays work differently.** You can't add these details to them yet. Email [support@symplehost.ai](mailto:support@symplehost.ai) if a guest needs their GSTIN on one.
- **The name under Bill To doesn't change.** It stays as the guest's name. The company name shows under **Additional Information**.
- **Add the details before you send the invoice.** If you already sent a PDF, download it again and send the new one.

## Show Your Own GSTIN on Invoices

You do this once, and it shows at the bottom of every invoice PDF.

1. Click your name in the top right, then **Settings**.
2. Click **Company**, then **Edit Details**.
3. Enter your full GSTIN in **Tax ID / EIN**.
4. If **VAT Number** already has a number, type that one again in full too.
5. Fill in the other fields marked * and save your changes.
6. Open any guest invoice, click **Download PDF**, and check the **Tax Number** at the bottom.

![Company Details in Settings, with the Tax ID / EIN and VAT Number fields side by side](/uploads/add-guest-gst-details-to-an-invoice/company-tax-id.png)

⚠️ **Use Tax ID / EIN, not VAT Number.** The PDF shows one number, labelled **Tax Number**, and it comes from **Tax ID / EIN**. If you put your PAN there and your GSTIN in **VAT Number**, guests see your PAN.

⚠️ **Type your tax numbers in full every time you edit this page.** Saved numbers appear with some characters hidden as `*`. If you save the page like that, the `*` characters replace your real number, even if you only changed your address.

Only an Account Owner or Account Admin can change company details.

## Common Problems

**I can't see Edit next to Additional Information.** Your account may not be allowed to change reservations. Ask your Account Owner or an Account Admin.

**My invoice shows my PAN, not my GSTIN.** Put your GSTIN in **Tax ID / EIN**, as shown above. Then download the PDF again.

**My invoice shows `*` in the tax number.** The page was saved with the number hidden. Type the full number in **Tax ID / EIN** again and save.

**I can't see my GSTIN on the invoice page.** It only appears in the PDF. Click **Download PDF** to check it.

**The GST amount is missing or wrong.** That comes from your tax settings, not from these details. See [How to Set Up Fees and Taxes for Direct Bookings](/platform-guides/set-up-fees-and-taxes/).

SympleHost does not give tax advice. Ask your accountant what your GST invoices must include.

## Related Articles

- [How to Set Up Fees and Taxes for Direct Bookings](/platform-guides/set-up-fees-and-taxes/)
- [Setting Up Your Company Profile](/getting-started/setting-up-company-profile/)
- [Creating a Reservation Manually](/platform-guides/creating-a-reservation-manually/)
