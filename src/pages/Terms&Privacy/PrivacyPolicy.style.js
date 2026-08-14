import styled from "styled-components";

export const Main = styled.div`
    width: 100%;
    min-height: 100vh;
    background: #ffffff;
    color: #111111;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
`;

export const NavbarContainer = styled.div`
    width: 100%;
    background: #151515;
    color: #ffffff;
    margin: 0;
    padding: 0;
    box-sizing: border-box;

    @media (max-width: 900px) {
        padding: 0;
    }
`;

export const TermsContainer = styled.section`
    width: calc(100% - 64px);
    max-width: 1600px;
    margin: 38px auto 74px;
    padding: 0;
    background: #ffffff;
    color: #111111;
    overflow: hidden;

    @media (max-width: 900px) {
        width: calc(100% - 40px);
        margin: 30px auto 50px;
    }

    @media (max-width: 600px) {
        width: calc(100% - 24px);
        margin: 25px auto 40px;
    }
`;

export const TermsTitle = styled.h2`
    margin: 0;
    padding: 0 0 0 0;

    font-family: 'Urbanist', sans-serif;
    font-size: 1.35rem;
    font-weight: 500;
    line-height: 1.2;
    text-align: left;
    color: #111111;

    @media (max-width: 600px) {
        font-size: 1.2rem;
    }
`;

export const TermsContent = styled.div`
    width: 100%;
    font-family: 'Urbanist', sans-serif;
    color: #111111;
`;

export const TermsIntro = styled.p`
    margin: 0;
    padding: 0 0 10px 0;

    font-family: 'Urbanist', sans-serif;
    font-size: 0.875rem;
    font-weight: 700;
    line-height: 1.4;
    text-align: left;

    color: #e5009d;

    @media (max-width: 600px) {
        font-size: 0.7rem;
    }
`;

export const TermsItem = styled.p`
    position: relative;

    margin: 0;
    padding: 8px 12px 8px 28px;

    font-family: 'Urbanist', sans-serif;
    font-size: 0.85rem;
    font-weight: 400;
    line-height: 1.85;
    text-align: left;

    color: #222222;


    box-sizing: border-box;

    &::before {
        content: "✓";

        position: absolute;
        left: 4px;
        top: 50%;
        transform: translateY(-50%);

        width: 11px;
        height: 11px;

        display: flex;
        align-items: center;
        justify-content: center;

        border: 1px solid #e5009d;
        border-radius: 50%;

        color: #e5009d;
        font-size: 7px;
        font-weight: 700;
        line-height: 1;
        background: #ffffff;
    }

    strong {
        color: #222222;
        font-weight: 500;
    }

    &:last-child {
        border-bottom: 0;
    }

    @media (max-width: 900px) {
        font-size: 0.7rem;
        padding: 9px 12px 9px 28px;
    }

    @media (max-width: 600px) {
        font-size: 0.68rem;
        line-height: 1.5;
        padding: 9px 10px 9px 27px;
    }
`;