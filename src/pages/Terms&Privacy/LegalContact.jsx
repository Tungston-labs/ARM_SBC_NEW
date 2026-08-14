import React from "react";
import Footer from "../../Components/Footer/Footer";
import Navbar from "../../Components/Navbar/Navbar";
import {
  LegalCard,
  LegalGrid,
  LegalLabel,
  LegalValue,
  NavbarContainer,
  TermsContainer,
  TermsContent,
  TermsIntro,
  TermsItem,
  TermsTitle,
  Main,
} from "./LegalContact.style";

const LegalContact = () => {
  return (
    <Main>
      <NavbarContainer>
        <Navbar />
      </NavbarContainer>

      <TermsContainer>
        <TermsTitle>Legal Information & Contact</TermsTitle>
        <TermsIntro>
          Official company information for ARM-SBC L.L.C-FZ and contact details
          for product inquiries, orders, privacy, and legal requests.
        </TermsIntro>

        <TermsContent>
          <LegalCard>
            <LegalGrid>
              <div>
                <LegalLabel>License Number</LegalLabel>
                <LegalValue>2423431.01</LegalValue>
              </div>
              <div dir="rtl">
                <LegalLabel>رقم الرخصة</LegalLabel>
                <LegalValue>2423431.01</LegalValue>
              </div>

              <div>
                <LegalLabel>Company Name</LegalLabel>
                <LegalValue>ARM-SBC L.L.C-FZ</LegalValue>
              </div>
              <div dir="rtl">
                <LegalLabel>اسم الشركة</LegalLabel>
                <LegalValue>ارم-اس بي سي ش.ذ.م.م-منطقة حرة</LegalValue>
              </div>

              <div>
                <LegalLabel>Company Type</LegalLabel>
                <LegalValue>Limited Liability Company</LegalValue>
              </div>
              <div dir="rtl">
                <LegalLabel>الشكل القانوني</LegalLabel>
                <LegalValue>شركة ذات مسؤولية محدودة</LegalValue>
              </div>

              <div>
                <LegalLabel>Formation Number</LegalLabel>
                <LegalValue>2423431</LegalValue>
              </div>
              <div dir="rtl">
                <LegalLabel>رقم التأسيس</LegalLabel>
                <LegalValue>2423431</LegalValue>
              </div>

              <div>
                <LegalLabel>Address</LegalLabel>
                <LegalValue>
                  Meydan Grandstand, 6th floor, Meydan Road, Nad Al Sheba,
                  Dubai, U.A.E.
                </LegalValue>
              </div>
              <div dir="rtl">
                <LegalLabel>العنوان</LegalLabel>
                <LegalValue>
                  ميدان جراند ستاند، الطابق السادس، شارع الميدان، ند الشبا،
                  دبي، الإمارات العربية المتحدة
                </LegalValue>
              </div>
            </LegalGrid>
          </LegalCard>

          <TermsItem>
            <strong>Contact email:</strong> sales@arm-sbc.com
          </TermsItem>
          <TermsItem>
            <strong>Product inquiries and orders:</strong> Please use the
            website enquiry form or your customer account order section. Our
            sales team will respond from sales@arm-sbc.com.
          </TermsItem>
          <TermsItem>
            <strong>Privacy and GDPR-style requests:</strong> Customers may
            request access, correction, export, restriction, or deletion of
            personal data by contacting sales@arm-sbc.com. We may retain records
            where required for legal, accounting, tax, fraud prevention, order
            fulfillment, or dispute-resolution purposes.
          </TermsItem>
        </TermsContent>
      </TermsContainer>
      <Footer />
    </Main>
  );
};

export default LegalContact;
