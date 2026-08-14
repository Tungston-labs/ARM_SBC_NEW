import React from "react";
import {
    TermsContainer,
    TermsTitle,
    TermsContent,
    TermsItem,
    Main,
    NavbarContainer,
    TermsIntro,
} from "./PrivacyPolicy.style";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";

const PrivacyPolicy = () => {
    return (
        <Main>
            <NavbarContainer>
                <Navbar />
            </NavbarContainer>

            <TermsContainer>
                <TermsTitle>Privacy &amp; Policy</TermsTitle>

                <TermsContent>
                    <TermsIntro>
                        ARM-SBC L.L.C-FZ values your privacy and is committed to
                        protecting your personal information.
                    </TermsIntro>

                    <TermsItem>
                        <strong>Data Collection:</strong> We collect basic details
                        such as your name, contact information, and enquiry details
                        for communication and service improvement.
                    </TermsItem>

                    <TermsItem>
                        <strong>Use of Information:</strong> Your data is used solely
                        to process enquiries, manage accounts, and improve our services.
                    </TermsItem>

                    <TermsItem>
                        <strong>Data Security:</strong> All information is stored
                        securely and is not shared with third parties except when
                        required to deliver services or comply with legal obligations.
                    </TermsItem>

                    <TermsItem>
                        <strong>Cookies:</strong> Our website may use cookies to
                        enhance your browsing experience and track performance analytics.
                    </TermsItem>

                    <TermsItem>
                        <strong>User Rights:</strong> You can request access,
                        correction, or deletion of your personal data by contacting
                        us directly.
                    </TermsItem>

                    <TermsItem>
                        <strong>GDPR-style Rights:</strong> Where applicable, you may
                        request access, rectification, erasure, restriction,
                        portability, or objection to processing of your personal data.
                        Requests can be sent to sales@arm-sbc.com.
                    </TermsItem>

                    <TermsItem>
                        <strong>Retention:</strong> We retain account, enquiry, order,
                        and transaction information only as long as needed for service
                        delivery, legal compliance, accounting, tax, fraud prevention,
                        and dispute resolution.
                    </TermsItem>

                    <TermsItem>
                        <strong>Company Contact:</strong> ARM-SBC L.L.C-FZ, Meydan
                        Grandstand, 6th floor, Meydan Road, Nad Al Sheba, Dubai, U.A.E.
                        Email: sales@arm-sbc.com.
                    </TermsItem>

                    <TermsItem>
                        <strong>Policy Updates:</strong> This policy may be revised
                        occasionally, and updates will be reflected on this page.
                        By using our website, you consent to this Privacy Policy.
                    </TermsItem>
                </TermsContent>
            </TermsContainer>

            <Footer />
        </Main>
    );
};

export default PrivacyPolicy;