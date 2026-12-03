# Glossary

Terms used across the Zest eSIM platform. Orange's API uses some words differently from us, so each entry says whose term it is.

## Orange's words and ours

| Orange says  | We say          | Note                              |
| ------------ | --------------- | --------------------------------- |
| Distributor  | Zest            | Us, as seen by Orange             |
| Supplier     | (no equivalent) | One level below our "provider"    |
| Product      | (no equivalent) | We only store it inside the offer |
| Offer        | Provider offer  | Wholesale item we can buy         |
| Transaction  | Order           | One purchase                      |
| Resell value | Cost            | What Orange invoices us           |
| (none)       | Plan            | Retail item the customer buys     |
| (none)       | Price           | What the customer pays            |

## Business terms

**Provider** (ours). A company whose API we buy eSIMs from: Orange (Travel B2B API) and, later, Telna. Table: `providers`.

**Distributor** (Orange). A reseller with an Orange Travel B2B account. Zest is a distributor.

**Supplier** (Orange). The operator platform behind a product inside Orange's catalog: Orange France, Orange Spain, Orange Poland, Welcome Travelers, Orange Travel B2B. One provider (Orange) has several suppliers, and features such as usage balance vary by supplier.

**Product** (Orange). An item defined by Orange: type (eSIM or top-up), coverage, data, validity. A product is not purchasable by itself.

**Offer** (Orange) / **provider offer** (ours). A product made available to one distributor at a negotiated cost. It is the thing we buy. We sync offers into `provider_offers` and never edit them.

**Plan** (ours). What we sell on the site: a destination, a data amount, a validity period and our price. Table: `plans`.

**Plan offer** (ours). A link saying "this provider offer can fulfil this plan". A plan can have several, one per provider. Table: `plan_offers`.

**Routing** (ours). Choosing, at purchase time, which enabled plan offer fulfils an order. Default rule: cheapest.

**Order** (ours) / **transaction** (Orange). One purchase of an eSIM or a top-up. Our order id is sent to Orange as the request id. Table: `orders`.

**Request id** (Orange). The `x-oapi-request-id` header. Orange uses it to reject duplicate transactions, so a retried order is not bought twice.

**Top-up**. Extra data added to an eSIM the customer already has. It must go to the provider that issued the eSIM, and the eSIM must already be installed.

**Cost** (ours) / **resell value** (Orange). What the provider invoices us for one transaction.

**Price** (ours). What the customer pays us. **Margin** is price minus cost.

**Distributor fees** (Orange). An optional markup a distributor can record on an offer. It does not change what Orange invoices. We keep our pricing in `plans` and do not use it.

**Billing mode** (Orange). How Orange charges a distributor. _Prepaid_: pay first, then sell. _Postpaid_: monthly invoice.

**Bucket** (Orange) / **stock** (ours). A per-offer counter of how many units we may still sell. It drops by one per successful transaction.

**Wallet** (Orange). A prepaid euro balance used instead of buckets. Each transaction deducts its resell value.

**Destination** (ours). Where a plan works: a country or a region. Table: `destinations`.

**Coverage zone** (Orange). The list of ISO country codes where a product works.

**Preset zone** (Orange). A named group of countries defined by a supplier, such as "Europe" or "Europe Plus". Two zones with similar names can cover different countries.

**Data-only**. A plan or country with mobile data but no calls or SMS.

**KYC** (know your customer). A legal identity check. Orange requires the buyer of a prepaid eSIM to register an identity document on an Orange-hosted form within 30 days, or the line is deactivated.

**SIM status** (Orange). The state of a line, for example `not installed`, `available`, `suspended kyc default`, `expired`.

**Usage balance** (Orange). How much data, call time and SMS remain on a line.

**Sandbox**. Orange's test environment, at a separate base URL from production.

## eSIM and telecom terms

**eSIM**. A SIM profile downloaded onto a chip built into the phone, instead of a plastic card. Table: `esims`.

**Activation code**. The text a phone needs to download an eSIM profile, normally shown to the customer as a QR code. Orange returns it encrypted with our public key.

**LPA string**. The standard format of an activation code: `LPA:1$<SM-DP+ address>$<matching id>`. LPA is the phone software that downloads the profile.

**SM-DP+**. The operator server that stores eSIM profiles and delivers them to phones.

**Matching ID**. The token that tells the SM-DP+ which profile to deliver.

**ICCID**. The serial number of a SIM profile, 19 to 22 digits.

**NSCE**. Orange's own SIM serial number, also called `simId` in the API.

**MSISDN**. The phone number attached to a line.

**IMSI**. The subscriber identity a SIM presents to the mobile network.

**PIN / PUK**. The SIM's lock code and the code that unlocks it after too many wrong PIN attempts.
