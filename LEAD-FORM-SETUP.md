# THV Lead Form Setup — 27 Dec (v2 zip ke saath)

**Kal wala zip (`thvtechnologies-fixed-dec26.zip`) deploy mat karna.** Usme
prerender/title/audit-button/footer-LinkedIn/www-redirect fix hain, lekin
audit form aur contact form ab bhi kahin mail nahi bhejte — lead kho jayegi.

**Naya zip (`thvtechnologies-fixed-dec27-v2.zip`)** me woh sab fix bhi hain
aur dono form ab asal me mail bhejte hain. Bas ek line tumhe badalni hai.

## Sirf 1 line badlo

File: `src/data/site.js` — `CONTACT` ke andar ye line hai:

```js
leadEmail: 'PASTE-YOUR-SECOND-EMAIL-HERE',
```

`PASTE-YOUR-SECOND-EMAIL-HERE` ki jagah apni **dusri mail** likh do
(admin@ wali nahi — jis par leads chahiye). Bas. Aur kuch mat chhuo.

> Agar dusri mail yahan chat me bhej do, to main line bhar kar final zip
> bhej dunga — tumhe code kholna bhi nahi padega.

## Phir ye 4 step

1. **Deploy** karo (project replace karke, jaise kal plan tha).
2. Live site par `/audit` form khud ek baar test naam se bhar kar bhejo.
3. Dusri mail par **FormSubmit ka activation email** aayega (spam folder bhi
   check karna) — usme **Activate / Confirm** par click karo. Ye ek hi baar
   karna hai. Activation se pehle bheji gayi lead FormSubmit rok kar rakhta
   hai aur activate hote hi bhej deta hai.
4. Form ek baar phir bharo — is baar lead seedha dusri mail me aani chahiye,
   subject hoga "New free audit request — …". Homepage contact form ka
   subject hoga "New website inquiry — …". Reply dabane se jawab seedha
   client ko jayega.

## Dhyaan rahe

- Jab tak `leadEmail` wali line me dusri mail nahi bhari, form jaan-boojh
  kar **error dikhayega** ("try again / WhatsApp") — jhootha "received"
  nahi dikhayega, taaki koi lead chup-chaap kho na jaye.
- Dusri mail ka address page ke code me dikhega. Activation ke baad
  FormSubmit ek **random alias** bhejta hai — woh alias mujhe bhej dena ya
  usi `leadEmail` line me daal dena, phir asli mail code me nahi dikhegi.
- Deploy ke baad "ho gaya" likh dena — main live check karunga: har page ka
  alag title, audit button, footer, www redirect. Phir Search Console me
  sitemap dobara submit karenge (30 Dec wale check se pehle).

## Maine kya test kiya (27 Dec subah)

- `npm run build` safal — "Prerendered head tags + H1 for 30 routes"
- Homepage title: "Websites & Local SEO for US Home Services | THV Technologies"
- `/audit` aur `/pricing` ke alag title confirm
- Dono form ka mail bhejne wala code bundle me confirm
- Live site subah check ki: purana generic title aur footer LinkedIn link
  ab bhi live hain — matlab kal wala zip abhi deploy nahi hua, isliye v2
  hi pehla deploy hona chahiye, do baar deploy ki zaroorat nahi.
