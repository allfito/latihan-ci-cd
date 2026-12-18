# latihan-ci-cd

Latihan automasi CI/CD — pipeline kualitas kode dengan coverage gate minimal 80%.

## Cara Menjalankan Secara Lokal

```bash
npm install        # instalasi dependencies
npm run lint       # ESLint (static analysis)
npm run format:check  # Prettier (cek format)
npm test           # Jest (unit test)
npm run test:coverage # Jest + coverage + gate >= 80%
```

## Ringkasan Pipeline CI (GitHub Actions)

File: `.github/workflows/ci.yml`

| Langkah | Tool | Perintah |
|---|---|---|
| Lint | ESLint | `npm run lint` |
| Format check | Prettier | `npm run format:check` |
| Test + coverage | Jest | `npm run test:coverage` |

Trigger: setiap `push` dan `pull_request` ke branch `main`, dijalankan pada Node.js 20.

## Coverage Threshold

- Nilai gate: **80%** (`jest.coverageThreshold.global.lines` di `package.json`)
- Jika coverage di bawah 80%, `npm run test:coverage` keluar dengan kode gagal
  sehingga pipeline CI merah dan merge ke `main` terblokir.

## Pre-commit Hook

Husky + lint-staged menjalankan `eslint --fix` dan `prettier --write` pada file
yang di-stage di setiap commit. Kode yang melanggar aturan tidak bisa masuk
kecasi lolos hook.
