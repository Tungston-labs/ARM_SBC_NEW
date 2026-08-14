import React from "react";
import {
  TermsContainer,
  TermsTitle,
  TermsIntro,
  TermsContent,
  TermsItem,
  Main,
  NavbarContainer,
} from "./TermsAndConditions.style";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";

const TermsAndConditions = () => {
  return (
    <>
      <Main>
        <NavbarContainer>
          <Navbar />
        </NavbarContainer>

        <TermsContainer>
          <TermsTitle>Terms &amp; Conditions</TermsTitle>
          <TermsIntro>
            By accessing and using this website, you agree to comply with the
            following terms:
          </TermsIntro>
          <TermsContent>
            <TermsItem>
              <strong>Accuracy of Information:</strong> Users are responsible
              for providing accurate and updated details when submitting
              enquiries, registering an account, or placing an order.
            </TermsItem>

            <TermsItem>
              <strong>Orders and Acceptance:</strong> Adding a product to your
              cart and completing payment is an offer to purchase, not a
              guaranteed sale. ARM-SBC may decline, cancel, or limit any order
              at its discretion, including in cases of pricing errors, stock
              unavailability, or suspected fraud. If an order is declined or
              cancelled after payment has been taken, the full amount will be
              refunded.
            </TermsItem>

            <TermsItem>
              <strong>Pricing, Payment and Currency:</strong> Prices are shown
              in USD unless stated otherwise and exclude shipping charges, which
              are calculated at checkout based on destination and order weight.
              Payments are processed securely by Stripe, a third-party payment
              processor; ARM-SBC does not collect or store your full card
              details. Orders are processed only once payment has been
              successfully received.
            </TermsItem>

            <TermsItem>
              <strong>Use of Platform:</strong> You may use the website to
              browse products, submit enquiries, purchase products, or manage
              your account.
            </TermsItem>

            <TermsItem>
              <strong>Delivery and Shipping:</strong> Delivery timeframes shown
              at checkout or in order confirmations are estimates only and are
              not guaranteed. Risk of loss or damage to a product passes to the
              customer once it has been handed to the shipping carrier. For
              international orders, the customer is responsible for any customs
              duties, import taxes, or clearance delays imposed by the
              destination country.
            </TermsItem>

            <TermsItem>
              <strong>Returns, Refunds and Warranty:</strong> If a product
              arrives defective or damaged, contact us at sales@arm-sbc.com
              within 7 days of delivery to arrange a repair, replacement, or
              refund. Products are otherwise covered by the applicable
              manufacturer warranty. Returns of non-defective products are
              accepted only at ARM-SBC's discretion and may be subject to a
              restocking fee and return shipping costs.
            </TermsItem>

            <TermsItem>
              <strong>Taxes and Duties:</strong> Displayed prices do not include
              import duties, customs fees, or taxes that may be levied by the
              destination country. Where applicable, UAE value-added tax (VAT)
              will be applied in accordance with UAE law.
            </TermsItem>

            <TermsItem>
              <strong>Intellectual Property:</strong> All content, including
              text, images, and design, remains the property of the website
              owner and may not be copied or reproduced without permission.
            </TermsItem>

            <TermsItem>
              <strong>User Conduct:</strong> You agree not to use the platform
              for unlawful, fraudulent, or disruptive activities.
            </TermsItem>

            <TermsItem>
              <strong>Limitation of Liability:</strong> The website owner is not
              liable for any indirect damages, data loss, or interruptions
              caused by third-party issues, including delays or losses caused by
              shipping carriers, customs authorities, or payment processors.
            </TermsItem>

            <TermsItem>
              <strong>Governing Law:</strong> These terms are governed by the
              laws of the United Arab Emirates, and any disputes shall be
              subject to the exclusive jurisdiction of the courts of Dubai,
              U.A.E.
            </TermsItem>

            <TermsItem>
              <strong>Updates:</strong> These terms may be updated periodically,
              and continued use of the website implies acceptance of any
              changes.
            </TermsItem>
          </TermsContent>
        </TermsContainer>
        <Footer />
      </Main>
    </>
  );
};

export default TermsAndConditions;
