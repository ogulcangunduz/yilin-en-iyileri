/* Oy sunucusu ayarı. Boşken sayfa oyları yalnızca bu cihazda tutar.
   Değerler: Firebase > Proje ayarları > Genel > Web uygulaman. Bu bilgiler gizli değildir, sayfada görünmesi normaldir.
   Güvenliği database.rules.json kuralları sağlar. */
window.OY = {
  key: "",          // apiKey
  db: [],           // ["https://PROJE-default-rtdb.europe-west1.firebasedatabase.app"]
  alan: "",         // authDomain, yalnızca Google girişi için
  google: false     // Google girişi açılınca true yap
};
