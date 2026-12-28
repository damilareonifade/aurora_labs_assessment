# Property data

The developments, homes and prices the assistant quotes. Edit these two files (any
spreadsheet app can open them), then load them:

```bash
make seed-homes      # from the repository root; needs `make db`, no API keys
```

The assistant answers from the new data straight away; no restart. Loading **replaces** all
property data with what is in the files. If any row is wrong, nothing is changed and every
problem is listed with its line number.

## developments.csv: one row per building

| Column | Example | Required |
|---|---|---|
| development | Aurora Zahra Court | yes, unique |
| street | 48 Oduduwa Crescent | yes |
| completion | 2028, or December 2026 | yes |
| features | Pool, gym, lift | no |

## homes.csv: one row per home, or per group of identical homes

| Column | Example | Required |
|---|---|---|
| development | Aurora Zahra Court | yes, spelled as in developments.csv |
| unit | 102 | no; leave empty for a group |
| floor | 1 | no |
| position | front, rear | no |
| home_type | apartment, penthouse, terrace, home | yes |
| bedrooms | 3 | no |
| size_sqm | 175 | no |
| price_ngn | 450000000, or ₦450,000,000 | yes if available or reserved |
| status | available, reserved, sold | yes |
| quantity | 2 | no, 1 if empty; must be 1 when `unit` is set |

A development with no available homes is reported as sold out. You do not set that yourself.

## Where the current rows came from (snapshot, 28 December 2026)

- Zahra Court, Signature II, Belle Court: the published price sheet the website's unit pickers read.
- Crescent Court, Signature I, Golf View: the text of their pages on the website, which gives
  counts but no unit numbers.

The files are not synced with the sheet or the website. **Check before relying on them:** the
Belle Court web page says one home remains, the sheet shows all twelve sold. The sheet's sizes
also differ from the sizes written on the development pages.
