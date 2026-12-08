# Vehicle Price Alerts · n8n V1

Portfolio demo adapted from my original n8n workflow for used-car listings. The original Telegram bot let users select a region and engine-size range, checked prices against listings of the same model and year, and formatted Kazakh/Russian alerts. This repository demonstrates the original matching and message formatting with **synthetic data**.

## Try the demo

1. Import `vehicle-alert-v1.demo.json` into n8n using **Import from File**.
2. Run manually and open **Preview output**. The fictional 7.2 million ₸ listing should produce one bilingual alert.
3. To test without n8n, run `node --test test.mjs` (Node.js 20+).

`fixture.json` contains the three fictional listings and one fictional subscription. The public workflow makes no external requests and sends no messages. It excludes the live integration, credentials, real chat IDs and subscription history.

## What the tests check

- A qualifying listing generates a bilingual card.
- Reprocessing the same listing with the same state avoids a duplicate alert.
- No alert is generated without comparable prices or a matching active subscription.

The comparison is an estimate from the workflow's own samples, not an official market price. If building a live version, use an authorized listing source and your own Telegram bot and credentials.

## Қазақша

Бұл n8n жобасы көлік бағасын сол модель мен жылдағы ұсыныстармен салыстырады. Талапқа сай көлік табылса, қазақша және орысша хабарлама дайындайды. Ашық демо тек ойдан шығарылған деректермен жұмыс істейді және Telegram-ға хабарлама жібермейді.
