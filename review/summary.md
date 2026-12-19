RINGKASAN REVIEW
- Repo: https://github.com/allfito/latihan-ci-cd (branch review/pair-fito)
- Reviewer: Fito Al Anshori (E41252686)
- Total temuan: 10 (Critical: 1, Major: 4, Minor: 3, Nitpick: 2)
- Temuan paling signifikan: Kredensial hardcoded PASSWORD="admin123" pada
  review/user.js:3 yang berisiko bocor bila repo publik (OWASP A07:2021).
- Rekomendasi utama: Pindahkan secret ke environment variable, beri nama
  deskriptif pada fungsi/parameter, dan tambahkan JSDoc sebelum kode di-merge.
