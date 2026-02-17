export default function TermsAndConditions() {
  const html = `<h4>TERMS & CONDITIONS</h4>
Welcome to Evargo Courier Booking Portal. By accessing or using this portal, you agree to comply with and be bound by the following terms and conditions. These conditions are designed in line with prevailing practices in the courier booking industry and shall govern all transactions conducted through the portal.<br>
<b>1. Service Nature</b>
1.1 The portal functions as a digital marketplace connecting Customers with multiple Courier Partners.
1.2 Evargo Services Pvt. Ltd. (“Company”) acts purely as a technology facilitator and not as a direct carrier.
1.3 All delivery operations, timelines, and service quality remain the responsibility of the respective Courier Partner selected by the Customer.
1.4 The Company does not guarantee any particular delivery timeframe, route, or performance beyond what the Courier Partner commits.
1.5 Customers acknowledge that the portal only facilitates communication and payment between Customers and Courier Partners.<br>
<b>2. Booking Charges</b>
2.1 All booking charges are dynamic and market-driven, reflecting courier industry trends.
2.2 Charges depend on package weight, dimensions, destination, delivery speed, service type, and other operational factors.
2.3 Customers must review applicable rates at the time of booking.
2.4 The Company may offer promotional or discounted rates from time to time, which are subject to terms and conditions.
2.5 Any service taxes, GST, or government levies applicable on bookings shall be borne by the Customer.<br>
<b>3. Payments & Refunds</b>
3.1 All payments must be made online and in advance through the portal’s integrated payment gateways.
3.2 Once a booking is confirmed, charges are non-refundable, except in cases where the shipment cannot be serviced due to operational limitations.
3.3 Refund eligibility will be verified and processed within timelines determined by the Company.
3.4 The Company is not responsible for any delay or failure in payment processing due to technical issues or bank failures.
3.5 Refunds, if approved, shall only be made to the original payment method.<br>
<b>4. Franchise Fees</b>
4.1 Franchise/Partner enrollment requires payment of a one-time registration fee.
4.2 This registration/franchise fee is strictly non-refundable under any circumstances, whether or not the franchise partner continues operations.
4.3 By submitting the franchise fee, the partner acknowledges full understanding and acceptance of this condition.
4.4 Franchise partners are expected to adhere strictly to all Company operational, branding, and compliance guidelines.<br>
<b>5. Liability</b>
5.1 Customers are responsible for proper packaging and declaration of shipment contents.
5.2 The Company and Courier Partners shall not accept or transport prohibited, illegal, hazardous, or misdeclared shipments.
5.3 Any loss, theft, damage, or delay shall be the responsibility of the respective Courier Partner.
5.4 Customers should report shipment issues immediately for processing claims as per Courier Partner policy.
5.5 The Company is not liable for indirect, incidental, or consequential damages arising from shipment delays or losses.<br>
<b>6. User Responsibilities</b>
6.1 Users must provide accurate and verifiable information, including name, address, contact details, shipment weight, and dimensions.
6.2 Misrepresentation or fraudulent booking may lead to immediate suspension or termination of services.
6.3 Users must not misuse the portal for unlawful purposes or non-courier-related activities.
6.4 Users must cooperate with Courier Partners for delivery, pickup, and verification purposes.<br>
<b>7. Data Privacy</b>
7.1 Customer data will be securely stored and used solely for courier booking services.
7.2 The Company complies with applicable data protection laws.
7.3 Courier Partners receive only necessary shipment details to fulfill deliveries.
7.4 The Company will not sell or share customer data with third parties outside operational needs.<br>
<b>8. Dispute Resolution</b>
8.1 Any disputes shall be resolved first through amicable negotiation.
8.2 If unresolved, disputes may be referred to arbitration under the Arbitration and Conciliation Act, 1996.
8.3 Courts at [City/Location] shall have exclusive jurisdiction over any legal proceedings.<br>
<b>9. Force Majeure</b>
9.1 Neither the Company nor Courier Partners shall be liable for failure or delay in performance due to circumstances beyond reasonable control, including natural disasters, strikes, government restrictions, or technical failures.<br>
<b>10. Amendments</b>
10.1 The Company reserves the right to update, revise, or modify these Terms & Conditions.
10.2 Continued use of the portal constitutes acceptance of revised terms.<br>
By proceeding further, you confirm that you have read, understood, and agreed to these Terms & Conditions, which are binding upon all users of the Evargo Courier Booking Portal.<br>
Evargo Services Pvt. Ltd.
  `;

  return (
    <div
      style={{
        fontSize: 14,
        color: '#000',
        lineHeight: 1.4,
        whiteSpace: 'pre-wrap',
        marginTop: '8px',
      }}
      // insert exact HTML text (bold and <br> preserved)
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
