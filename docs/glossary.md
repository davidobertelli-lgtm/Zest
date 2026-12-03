# Glossary

Terms used across the Zest eSIM platform.

Domain terms are provider-neutral: they mean the same thing whichever provider fulfils an order, and they are the words used in the database, the API and the site. Each provider's own vocabulary stays inside that provider's adapter, and this glossary maps it to the domain terms.

## Domain terms

**Provider**. A company whose API we buy eSIMs from, such as Orange.

**Offer**. A wholesale item a provider sells us: a coverage area, a data amount and a validity period at a cost. Offers are copied from the provider's API and are read-only on our side.

**Plan**. What we sell to a customer: a destination, a data amount, a validity period and our price.

**Plan offer**. A link stating that a given offer can fulfil a given plan. A plan can have several, from different providers.

**Routing**. Choosing, at purchase time, which offer fulfils an order.

**Order**. One purchase of an eSIM or a top-up. An order records both the plan the customer bought and the offer that fulfilled it.

**Top-up**. Extra data added to an eSIM the customer already has. It can only come from the provider that issued the eSIM, and the eSIM must already be installed.

**Cost**. What the provider invoices us for one order.

**Price**. What the customer pays us.

**Margin**. Price minus cost.

**Stock**. The number of units of an offer we may still sell, where the provider limits it.

**Destination**. Where a plan works: a country or a region.

**Data-only**. Describes a plan or country that has mobile data but no calls or SMS.

**KYC** (know your customer). A legal identity check on the person using a line. Where it applies, the customer registers an identity document with the operator within a set period after purchase, and the line is deactivated if they do not.

**Sandbox**. A provider's test environment, separate from production.

## Orange Travel B2B terms

| Orange says  | Domain term | Note                                  |
| ------------ | ----------- | ------------------------------------- |
| Distributor  | (Zest)      | Us, as seen by Orange                 |
| Supplier     | (none)      | A level inside Orange, below provider |
| Product      | (none)      | Reaches us only as part of an offer   |
| Offer        | Offer       | Same meaning                          |
| Transaction  | Order       | One purchase                          |
| Resell value | Cost        | What Orange invoices us               |
| Bucket       | Stock       | Per-offer count of units left to sell |
| Top-up       | Top-up      | Same meaning                          |

**Distributor**. A reseller with an Orange Travel B2B account. Zest is a distributor.

**Supplier**. The network platform behind a product in Orange's catalog, such as Orange France or Welcome Travelers. It sits one level below a provider: Orange is the provider, and it has several suppliers. Features such as usage balance vary by supplier.

**Product**. An item defined by Orange: type (eSIM or top-up), coverage, data and validity. A product cannot be bought directly; it is sold through an offer.

**Transaction**. Orange's record of one purchase. It corresponds to one order.

**Request id**. The `x-oapi-request-id` header on an API call. Orange rejects a second transaction with the same request id, which makes retrying an order safe.

**Resell value**. The amount Orange invoices a distributor for one transaction.

**Distributor fees**. An optional markup a distributor can record on an offer. It does not change what Orange invoices.

**Billing mode**. How Orange charges a distributor. _Prepaid_: pay first, then sell. _Postpaid_: monthly invoice.

**Bucket**. A per-offer count of the units a distributor may still sell. Each successful transaction lowers it by one.

**Wallet**. A prepaid euro balance that replaces buckets. Each successful transaction deducts its resell value.

**Coverage zone**. The list of ISO country codes where a product works.

**Preset zone**. A named group of countries defined by a supplier, such as "Europe". Zones with similar names can cover different countries.

**SIM status**. The state of a line, for example `not installed`, `available`, `suspended kyc default` or `expired`.

**Usage balance**. How much data, call time and SMS remain on a line.

**NSCE**. Orange's own SIM serial number, called `simId` in its API.

## eSIM and telecom terms

**eSIM**. A SIM profile downloaded onto a chip built into the phone, instead of a plastic card.

**Activation code**. The text a phone needs to download an eSIM profile, usually shown to the customer as a QR code.

**LPA string**. The standard format of an activation code: `LPA:1$<SM-DP+ address>$<matching id>`. LPA (local profile assistant) is the phone software that downloads the profile.

**SM-DP+**. The operator server that stores eSIM profiles and delivers them to phones.

**Matching ID**. The token that tells the SM-DP+ which profile to deliver.

**ICCID**. The serial number of a SIM profile, 19 to 22 digits.

**MSISDN**. The phone number attached to a line.

**IMSI**. The subscriber identity a SIM presents to the mobile network.

**PIN / PUK**. The SIM's lock code, and the code that unlocks the SIM after too many wrong PIN attempts.
