# Retirement Financial Planner

A standalone static web app for estimating retirement readiness. The planner supports English and Traditional Chinese, models monthly and annual expenses, travel plans, mortgage payments, inflation, pension income, and required monthly saving or investing before retirement.

## Features

- Interactive retirement projection with live recalculation
- English / Traditional Chinese language toggle
- Retirement asset, required fund, surplus or gap, and confidence summary
- Monthly fixed expenses:
  - Living expenses
  - Entertainment
  - Utilities, gas, internet
- Annual fixed expenses:
  - Land value tax
  - House tax
  - Car insurance
  - Fuel tax
  - License tax
  - Pre-retirement annual tax
- Travel plan modeling:
  - Asia trip: minimal, moderate, luxury
  - Europe / Americas trip: minimal, moderate, luxury
- Mortgage settings:
  - Monthly mortgage payment
  - Mortgage years remaining
- Pre-retirement annual cash flow calculation
- Retirement conclusion showing required monthly saving or investing
- Calculation method and process table
- Exportable HTML report

## Project Structure

```text
.
├── index.html
├── styles.css
├── script.js
└── README.md
```

## How To Use

Open `index.html` directly in a browser.

No build step is required. This project does not use Node, npm, React, Vue, Vite, or any backend service.

## Deployment

Because this is a static website, deploy these files to any static hosting service:

- `index.html`
- `styles.css`
- `script.js`

Examples:

- GitHub Pages
- Netlify
- Vercel
- Internal web server
- Any static file hosting service

## Calculation Overview

The planner estimates:

1. Years until retirement:

```text
retirement age - current age
```

2. Retirement duration:

```text
life expectancy - retirement age
```

3. Projected assets at retirement:

```text
current savings compounded monthly
+ monthly contribution compounded monthly until retirement
```

4. First-year retirement expenses:

```text
(monthly fixed expenses x 12)
+ annual fixed expenses
+ two planned trips
inflated to retirement year
+ remaining mortgage payments, if any
```

5. First-year portfolio withdrawal:

```text
max(0, first-year retirement expenses - first-year pension income)
```

6. Estimated required retirement fund:

```text
present value of monthly retirement withdrawals
discounted by retirement return
```

7. Surplus or gap:

```text
projected assets at retirement - estimated required retirement fund
```

8. Required monthly saving or investing:

```text
monthly contribution needed for current savings to reach required retirement fund
by retirement age
```

## Export Report

Use the `Export report` / `匯出報告` button in the top-right corner to download a standalone HTML report. The exported report includes:

- Input settings
- Projection results
- Pre-retirement cash flow
- Monthly saving or investing target
- Conclusion

## Notes

This is a planning tool, not financial advice. The results depend on the assumptions entered by the user, especially return rates, inflation, retirement age, life expectancy, expenses, travel spending, mortgage duration, and pension income.
