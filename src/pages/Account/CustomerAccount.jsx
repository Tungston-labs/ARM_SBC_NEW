import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../../Components/Navbar/Navbar";
import { NavbarContainer } from "../product/singleProduct.style";
import { FiEdit3 } from "react-icons/fi";
import {
  AccountCard,
  AccountShell,
  AddressPanel,
  Actions,
  Button,
  DetailsPanel,
  DetailsSummary,
  Field,
  FormGrid,
  HeaderRow,
  InlineActions,
  Input,
  OrderCard,
  OrderHeader,
  OrderItems,
  OrderList,
  OrderMeta,
  OrderMetaGrid,
  PhoneRow,
  Section,
  Select,
  StatusBadge,
  StatusText,
  TitleBlock,
  EditIconButton,
} from "./CustomerAccount.styles";
import {
  getCustomerProfile,
  requestCustomerEmailChange,
  updateCustomerProfile,
} from "../../services/authService";
import { getCustomerOrders } from "../../services/cartService";
import {
  COUNTRIES,
  getDefaultCountry,
  PHONE_NUMBER_MAX_LENGTH,
  PHONE_NUMBER_MIN_LENGTH,
} from "../../utils/countries";
import { formatApiError } from "../../utils/apiError";

const emptyAddress = () => ({
  contact_name: "",
  company: "",
  country: "",
  city: "",
  state: "",
  postal_code: "",
  address_line1: "",
  address_line2: "",
  phone: "",
  tax_id: "",
  delivery_notes: "",
});

const isAddressEmpty = (details) => !details || Object.values(details).every((value) => !value);

const CustomerAccount = () => {
  const location = useLocation();
  const browserCountry = getDefaultCountry();
  const [form, setForm] = useState({
    email: "",
    full_name: "",
    company: "",
    country: browserCountry.name,
    city: "",
    phone_country_code: browserCountry.code,
    phone: "",
    billing_address_details: emptyAddress(),
    shipping_address_details: emptyAddress(),
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [emailSaving, setEmailSaving] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [emailChange, setEmailChange] = useState("");
  const [emailStatus, setEmailStatus] = useState("");
  const [emailError, setEmailError] = useState("");
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const selectedCountry = COUNTRIES.find((country) => country.name === form.country) || browserCountry;

  useEffect(() => {
    let mounted = true;
    getCustomerProfile()
      .then((profile) => {
        if (!mounted) return;
        setForm({
          email: profile.email || "",
          full_name: profile.full_name || "",
          company: profile.company || "",
          country: profile.country || browserCountry.name,
          city: profile.city || "",
          phone_country_code: profile.phone_country_code || browserCountry.code,
          phone: (profile.phone || "").replace(profile.phone_country_code || "", ""),
          billing_address_details: {
            ...emptyAddress(),
            ...(profile.billing_address_details || {}),
          },
          shipping_address_details: {
            ...emptyAddress(),
            ...(profile.shipping_address_details || {}),
          },
        });

        if (isAddressEmpty(profile.billing_address_details) && isAddressEmpty(profile.shipping_address_details)) {
          setIsEditing(true);
        }
      })
      .catch((err) => setError(formatApiError(err.response?.data, "Could not load account details.")))
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, [browserCountry.code, browserCountry.name]);

  useEffect(() => {
    let mounted = true;
    getCustomerOrders()
      .then((data) => {
        if (mounted) setOrders(Array.isArray(data) ? data : data.results || []);
      })
      .catch((err) => {
        if (mounted) setOrdersError(formatApiError(err.response?.data, "Could not load orders."));
      })
      .finally(() => mounted && setOrdersLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!ordersLoading && (location.hash === "#orders" || location.state?.showOrders)) {
      document.getElementById("orders")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.hash, location.state, ordersLoading]);

  const update = (field, value) => {
    setStatus("");
    setError("");
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCountryChange = (countryName) => {
    const country = COUNTRIES.find((item) => item.name === countryName) || browserCountry;
    setForm((prev) => ({
      ...prev,
      country: country.name,
      phone_country_code: country.code,
    }));
  };

  const updateAddress = (addressKey, field, value) => {
    setStatus("");
    setError("");
    setForm((prev) => ({
      ...prev,
      [addressKey]: {
        ...prev[addressKey],
        [field]: value,
      },
    }));
  };

  const copyBillingToShipping = () => {
    setStatus("");
    setError("");
    setForm((prev) => ({
      ...prev,
      shipping_address_details: { ...prev.billing_address_details },
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const phoneDigits = form.phone.replace(/\D/g, "");

    if (phoneDigits.length < PHONE_NUMBER_MIN_LENGTH || phoneDigits.length > PHONE_NUMBER_MAX_LENGTH) {
      setError(`Phone number should be ${PHONE_NUMBER_MIN_LENGTH}-${PHONE_NUMBER_MAX_LENGTH} digits.`);
      return;
    }

    setSaving(true);
    setError("");
    setStatus("");

    updateCustomerProfile({
      full_name: form.full_name,
      company: form.company,
      country: selectedCountry.name,
      city: form.city,
      phone_country_code: selectedCountry.code,
      phone: phoneDigits,
      billing_address_details: form.billing_address_details,
      shipping_address_details: form.shipping_address_details,
    })
      .then((profile) => {
        localStorage.setItem("customerUser", JSON.stringify(profile));
        setForm((prev) => ({
          ...prev,
          ...profile,
          phone: (profile.phone || "").replace(profile.phone_country_code || "", ""),
        }));
        setIsEditing(false);
        setStatus("Address details updated.");
      })
      .catch((err) => setError(formatApiError(err.response?.data, "Could not update account details.")))
      .finally(() => setSaving(false));
  };

  const handleEmailChangeRequest = (event) => {
    event.preventDefault();
    setEmailSaving(true);
    setEmailStatus("");
    setEmailError("");

    requestCustomerEmailChange(emailChange)
      .then((response) => {
        setEmailStatus(response.message || "Confirmation link sent to your current email address.");
        setEmailChange("");
      })
      .catch((err) => setEmailError(formatApiError(err.response?.data, "Could not request email change.")))
      .finally(() => setEmailSaving(false));
  };

  const formatMoney = (value) => {
    const amount = Number(value);
    if (Number.isNaN(amount)) return "To be confirmed";
    return `$${amount.toFixed(2)}`;
  };

  const formatDate = (value) => {
    if (!value) return "N/A";
    return new Date(value).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatStatus = (value) => (value || "submitted").replace(/_/g, " ");
  const highlightedOrderNumber = location.state?.orderNumber || orders[0]?.order_number;

  return (
    <AccountShell>
      <NavbarContainer>
        <Navbar />
      </NavbarContainer>
      <AccountCard>
        <HeaderRow>
          <TitleBlock>
            <h1>Customer Account</h1>
            <p>Manage your contact details and addresses used for inquiries and shipping.</p>
          </TitleBlock>
        </HeaderRow>

        {loading ? (
          <StatusText>Loading account details...</StatusText>
        ) : (
          <form onSubmit={handleSubmit}>
            <DetailsPanel open={location.hash !== "#orders"}>
<DetailsSummary>
  <span>
    Account & Addresses
    <EditIconButton
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsEditing(true);
      }}
      aria-label="Edit account and address details"
    >
      <FiEdit3 />
    </EditIconButton>
  </span>
</DetailsSummary>              <InlineActions>
              
              </InlineActions>

              <fieldset disabled={!isEditing} style={{ border: 0, margin: 0, padding: 0 }}>
                <Section>
                  <h2>Contact Details</h2>
                  <FormGrid>
                    <Field>
                      Email
                      <Input value={form.email} disabled />
                    </Field>
                    <Field>
                      Full name
                      <Input value={form.full_name} onChange={(e) => update("full_name", e.target.value)} required />
                    </Field>
                    <Field>
                      Company
                      <Input value={form.company} onChange={(e) => update("company", e.target.value)} />
                    </Field>
                    <Field>
                      Country
                      <Select value={form.country} onChange={(e) => handleCountryChange(e.target.value)} required>
                        {COUNTRIES.map((country) => (
                          <option key={country.name} value={country.name}>
                            {country.name}
                          </option>
                        ))}
                      </Select>
                    </Field>
                    <Field>
                      City
                      <Input value={form.city} onChange={(e) => update("city", e.target.value)} required />
                    </Field>
                    <Field>
                      Phone
                      <PhoneRow>
                        <Select value={form.country} onChange={(e) => handleCountryChange(e.target.value)} required>
                          {COUNTRIES.map((country) => (
                            <option key={country.name} value={country.name}>
                              {country.code} {country.name}
                            </option>
                          ))}
                        </Select>
                        <Input
                          value={form.phone}
                          onChange={(e) => update("phone", e.target.value.replace(/[^\d\s-]/g, ""))}
                          inputMode="tel"
                          maxLength={PHONE_NUMBER_MAX_LENGTH + 4}
                          required
                        />
                      </PhoneRow>
                    </Field>
                  </FormGrid>
                </Section>

            <Section>
              <h2>Change Email</h2>
              <FormGrid as="div">
                <Field>
                  New email
                  <Input
                    value={emailChange}
                    onChange={(e) => {
                      setEmailStatus("");
                      setEmailError("");
                      setEmailChange(e.target.value);
                    }}
                    type="email"
                    placeholder="new-email@example.com"
                  />
                </Field>
              </FormGrid>
              <Actions>
                <Button type="button" disabled={emailSaving || !emailChange} onClick={handleEmailChangeRequest}>
                  {emailSaving ? "Sending..." : "Send confirmation to old email"}
                </Button>
                {emailStatus && <StatusText>{emailStatus}</StatusText>}
                {emailError && <StatusText error>{emailError}</StatusText>}
              </Actions>
            </Section>

                <Section>
                  <h2>Addresses</h2>
                  <FormGrid>
                <AddressPanel>
                  <h3>Billing / Invoice Address</h3>
                  <FormGrid>
                    <Field>
                      Contact name
                      <Input value={form.billing_address_details.contact_name} onChange={(e) => updateAddress("billing_address_details", "contact_name", e.target.value)} />
                    </Field>
                    <Field>
                      Company
                      <Input value={form.billing_address_details.company} onChange={(e) => updateAddress("billing_address_details", "company", e.target.value)} />
                    </Field>
                    <Field>
                      Country
                      <Select value={form.billing_address_details.country} onChange={(e) => updateAddress("billing_address_details", "country", e.target.value)}>
                        <option value="">Select country</option>
                        {COUNTRIES.map((country) => (
                          <option key={country.name} value={country.name}>{country.name}</option>
                        ))}
                      </Select>
                    </Field>
                    <Field>
                      City
                      <Input value={form.billing_address_details.city} onChange={(e) => updateAddress("billing_address_details", "city", e.target.value)} />
                    </Field>
                    <Field>
                      State / Region
                      <Input value={form.billing_address_details.state} onChange={(e) => updateAddress("billing_address_details", "state", e.target.value)} />
                    </Field>
                    <Field>
                      Postal code
                      <Input value={form.billing_address_details.postal_code} onChange={(e) => updateAddress("billing_address_details", "postal_code", e.target.value)} />
                    </Field>
                    <Field>
                      Address line 1
                      <Input value={form.billing_address_details.address_line1} onChange={(e) => updateAddress("billing_address_details", "address_line1", e.target.value)} />
                    </Field>
                    <Field>
                      Address line 2
                      <Input value={form.billing_address_details.address_line2} onChange={(e) => updateAddress("billing_address_details", "address_line2", e.target.value)} />
                    </Field>
                    <Field>
                      Phone
                      <Input value={form.billing_address_details.phone} onChange={(e) => updateAddress("billing_address_details", "phone", e.target.value)} />
                    </Field>
                    <Field>
                      Tax / VAT ID
                      <Input value={form.billing_address_details.tax_id} onChange={(e) => updateAddress("billing_address_details", "tax_id", e.target.value)} />
                    </Field>
                  </FormGrid>
                </AddressPanel>

                <AddressPanel>
                  <h3>Shipping Address</h3>
                  <Button type="button" onClick={copyBillingToShipping}>
                    Copy billing address
                  </Button>
                  <FormGrid style={{ marginTop: 16 }}>
                    <Field>
                      Recipient name
                      <Input value={form.shipping_address_details.contact_name} onChange={(e) => updateAddress("shipping_address_details", "contact_name", e.target.value)} />
                    </Field>
                    <Field>
                      Company
                      <Input value={form.shipping_address_details.company} onChange={(e) => updateAddress("shipping_address_details", "company", e.target.value)} />
                    </Field>
                    <Field>
                      Country
                      <Select value={form.shipping_address_details.country} onChange={(e) => updateAddress("shipping_address_details", "country", e.target.value)}>
                        <option value="">Select country</option>
                        {COUNTRIES.map((country) => (
                          <option key={country.name} value={country.name}>{country.name}</option>
                        ))}
                      </Select>
                    </Field>
                    <Field>
                      City
                      <Input value={form.shipping_address_details.city} onChange={(e) => updateAddress("shipping_address_details", "city", e.target.value)} />
                    </Field>
                    <Field>
                      State / Region
                      <Input value={form.shipping_address_details.state} onChange={(e) => updateAddress("shipping_address_details", "state", e.target.value)} />
                    </Field>
                    <Field>
                      Postal code
                      <Input value={form.shipping_address_details.postal_code} onChange={(e) => updateAddress("shipping_address_details", "postal_code", e.target.value)} />
                    </Field>
                    <Field>
                      Address line 1
                      <Input value={form.shipping_address_details.address_line1} onChange={(e) => updateAddress("shipping_address_details", "address_line1", e.target.value)} />
                    </Field>
                    <Field>
                      Address line 2
                      <Input value={form.shipping_address_details.address_line2} onChange={(e) => updateAddress("shipping_address_details", "address_line2", e.target.value)} />
                    </Field>
                    <Field>
                      Phone
                      <Input value={form.shipping_address_details.phone} onChange={(e) => updateAddress("shipping_address_details", "phone", e.target.value)} />
                    </Field>
                    <Field>
                      Delivery notes
                      <Input value={form.shipping_address_details.delivery_notes} onChange={(e) => updateAddress("shipping_address_details", "delivery_notes", e.target.value)} />
                    </Field>
                  </FormGrid>
                </AddressPanel>
                  </FormGrid>
                </Section>
              </fieldset>

              <Actions>
              <Button type="submit" disabled={!isEditing || saving}>
                {saving ? "Saving..." : "Save address"}
              </Button>
              {status && <StatusText>{status}</StatusText>}
              {error && <StatusText error>{error}</StatusText>}
              </Actions>
            </DetailsPanel>

            <DetailsPanel id="orders" open>
              <DetailsSummary>Orders</DetailsSummary>
              {location.state?.orderNumber && (
                <StatusText>
                  Order {location.state.orderNumber} has been submitted.
                </StatusText>
              )}
              {ordersLoading ? (
                <StatusText>Loading orders...</StatusText>
              ) : ordersError ? (
                <StatusText error>{ordersError}</StatusText>
              ) : orders.length === 0 ? (
                <StatusText>No orders submitted yet.</StatusText>
              ) : (
                <OrderList>
                  {orders.map((order) => (
                    <OrderCard key={order.id} $highlight={order.order_number === highlightedOrderNumber}>
                      <OrderHeader>
                        <div>
                          <h3>{order.order_number}</h3>
                          <p>Submitted {formatDate(order.created_at)}</p>
                        </div>
                        <StatusBadge>{formatStatus(order.status)}</StatusBadge>
                      </OrderHeader>
                      <OrderMetaGrid>
                        <OrderMeta>
                          <span>Subtotal</span>
                          <strong>{formatMoney(order.subtotal)}</strong>
                        </OrderMeta>
                        <OrderMeta>
                          <span>Shipment</span>
                          <strong>{formatMoney(order.shipping_charge)}</strong>
                        </OrderMeta>
                        <OrderMeta>
                          <span>Total</span>
                          <strong>{formatMoney(order.total)}</strong>
                        </OrderMeta>
                        <OrderMeta>
                          <span>Delivery</span>
                          <strong>{order.tracking_number || order.carrier || "Pending"}</strong>
                        </OrderMeta>
                      </OrderMetaGrid>
                      {order.tracking_url && (
                        <StatusText>
                          Tracking: <a href={order.tracking_url} target="_blank" rel="noreferrer">{order.tracking_number || order.tracking_url}</a>
                        </StatusText>
                      )}
                      {order.payment_note && <StatusText>{order.payment_note}</StatusText>}
                      <OrderItems>
                        {order.items.map((item) => (
                          <li key={item.id}>
                            <span>{item.product_name} x {item.quantity}</span>
                            <strong>{formatMoney(item.line_total)}</strong>
                          </li>
                        ))}
                      </OrderItems>
                    </OrderCard>
                  ))}
                </OrderList>
              )}
            </DetailsPanel>
          </form>
        )}
      </AccountCard>
    </AccountShell>
  );
};

export default CustomerAccount;
