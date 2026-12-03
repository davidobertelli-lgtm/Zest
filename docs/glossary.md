# Glossary

Terms used across the Zest eSIM platform. Each entry says whether the term is ours, a provider's, or general telecom vocabulary. Orange's Travel B2B API uses some words differently from us; the first table maps them.

## Orange's words and ours

| Orange says  | We say         | Note                                |
| ------------ | -------------- | ----------------------------------- |
| Distributor  | Zest           | Us, as seen by Orange               |
| Supplier     | (none)         | A level inside one provider         |
| Product      | (none)         | Reaches us only as part of an offer |
| Offer        | Provider offer | Wholesale item we can buy           |
| Transaction  | Order          | One purchase                        |
| Resell value | Cost           | What Orange invoices us             |
| (none)       | Plan           | Retail item the customer buys       |
| (none)       | Price          | What the customer pays              |

## Business terms

**Provider** (ours). A company whose API we buy eSIMs from, such as Orange through its Travel B2B API.

**Distributor** (Orange). A reseller with an Orange Travel B2B account. Zest is a distributor.

**Supplier** (Orange). The operator platform behind a product in Orange's catalog, such as Orange France or Welcome Travelers. One provider can have several suppliers, and features such as usage balance vary by supplier.

**Product** (Orange). An item defined by Orange: type (eSIM or top-up), coverage, data and validity. A product cannot be bought directly.

**Offer** (Orange) / **provider offer** (ours). A product made available to one distributor at a negotiated cost. It is the thing we buy from a provider. Provider offers are copied from the provider's API and are read-only on our side.

**Plan** (ours). What we sell to a customer: a destination, a data amount, a validity period and our price.

**Plan offer** (ours). A link stating that a given provider offer can fulfil a given plan. A plan can have several, from different providers.

**Routing** (ours). Choosing, at purchase time, which provider offer fulfils an order.

**Order** (ours) / **transaction** (Orange). One purchase of an eSIM or a top-up. An order records both the plan the customer bought and the provider offer that fulfilled it.

**Request id** (Orange). The `x-oapi-request-id` header on an API call. Orange rejects a second transaction with the same request id, which makes retrying an order safe.

**Top-up**. Extra data added to an eSIM the customer already has. It can only come from the provider that issued the eSIM, and the eSIM must already be installed.

**Cost** (ours) / **resell value** (Orange). What the provider invoices us for one transaction.

**Price** (ours). What the customer pays us.

**Margin** (ours). Price minus cost.

**Distributor fees** (Orange). An optional markup a distributor can record on an offer. It does not change what Orange invoices.

**Billing mode** (Orange). How Orange charges a distributor. _Prepaid_: pay first, then sell. _Postpaid_: monthly invoice.

**Bucket** (Orange) / **stock** (ours). A per-offer count of the units a distributor may still sell. Each successful transaction lowers it by one.

**Wallet** (Orange). A prepaid euro balance that replaces buckets. Each successful transaction deducts its resell value.

**Destination** (ours). Where a plan works: a country or a region.

**Coverage zone** (Orange). The list of ISO country codes where a product works.

**Preset zone** (Orange). A named group of countries defined by a supplier, such as "Europe". Zones with similar names can cover different countries.

**Data-only**. Describes a plan or country that has mobile data but no calls or SMS.

**KYC** (know your customer). A legal identity check on the person using a line. Where it applies, the customer registers an identity document with the operator within a set period after purchase, and the line is deactivated if they do not.

**SIM status** (Orange). The state of a line, for example `not installed`, `available`, `suspended kyc default` or `expired`.

**Usage balance** (Orange). How much data, call time and SMS remain on a line.

**Sandbox**. A provider's test environment, separate from production.

## eSIM and telecom terms

**eSIM**. A SIM profile downloaded onto a chip built into the phone, instead of a plastic card.

**Activation code**. The text a phone needs to download an eSIM profile, usually shown to the customer as a QR code. Orange returns it encrypted with the distributor's public key.

**LPA string**. The standard format of an activation code: `LPA:1$<SM-DP+ address>$<matching id>`. LPA (local profile assistant) is the phone software that downloads the profile.

**SM-DP+**. The operator server that stores eSIM profiles and delivers them to phones.

**Matching ID**. The token that tells the SM-DP+ which profile to deliver.

**ICCID**. The serial number of a SIM profile, 19 to 22 digits.

**NSCE**. Orange's own SIM serial number, called `simId` in its API.

**MSISDN**. The phone number attached to a line.

**IMSI**. The subscriber identity a SIM presents to the mobile network.

**PIN / PUK**. The SIM's lock code, and the code that unlocks the SIM after too many wrong PIN attempts.
