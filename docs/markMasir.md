✅ روش استفاده:

[ ] = هنوز کار نکردی

[✔] = کامل یاد گرفتی

🔹 = در حال بررسی یا تمرین

# مسیر آموزش Front-End

## فاز 1 — پایه‌ریزی فرانت‌اند

- HTML: ✔ (ساختاردهی صفحات و فرم‌ها انجام شد)
- CSS: ✔ (استایل‌دهی پایه، Flexbox و Grid ساده انجام شد)
- JS-P (JavaScript پایه): ✔ (متغیر، شرط، حلقه، تابع، آرایه و آبجکت کار شد)
- DOM: ✔ (دستکاری DOM، Event Listener‌ها انجام شد)
- Storage: ✔ (localStorage، IndexedDB، JSON تمرین شد)
- تمرین پروژه کوچک (ToDo List یا فرم ساده): ✔ (پروژه ToDo List اولیه ساخته شد)

## فاز 2 — تسلط کاربردی و ورود به دنیای واقعی

### بخش 1 — JavaScript پیشرفته

- 1. ES6+ syntax

  - [✔] let / const
    ```javascript
    let x = 10; // قابل تغییر
    const y = 20; // ثابت
    ```
  - [✔] arrow functions
    ```javascript
    const greet = () => console.log("سلام");
    const sum = (a, b) => a + b;
    ```
  - [✔] template literals
    ```javascript
    const name = "Ali",
      age = 25;
    const msg = `سلام ${name}, سن شما ${age + 1} سال است.`;
    const multi = `خط اول
     خط دوم
     خط سوم`;
    ```
  - [✔] destructuring
    ```javascript
    const numbers = [10, 20, 30];
    const [a, b, ...rest] = numbers;
    const person = { name: "Ali", lastName: "Amiri", age: 25 };
    const { name, age, ...other } = person;
    const { lastName: surname, country = "Iran" } = person;
    ```
  - [✔] spread / rest operators

    ```javascript
    const arr1 = [1, 2],
      arr2 = [3, 4];
    const combined = [...arr1, ...arr2];

    const obj1 = { a: 1 },
      obj2 = { b: 2 };
    const merged = { ...obj1, ...obj2 };

    function sumAll(...nums) {
      return nums.reduce((acc, n) => acc + n, 0);
    }
    const [first, ...rest] = [10, 20, 30];
    ```

- 2. Modules (import/export)

  - [✔] نحوه تقسیم کد به فایل‌های جداگانه
  - [✔] استفاده از import/export در پروژه

- 3. Class و Prototype

  - [✔] تعریف کلاس‌ها

        ```javascript
            class ClassName {
        constructor(param1, param2) {// مقداردهی اولیه ویژگی‌ها
        }
        methodName() {
            // تعریف متد
        }
        }
        🔹 نکات:
        class برای تعریف کلاس جدید استفاده می‌شود.
        متد constructor() هنگام ایجاد نمونه (instance) اجرا می‌شود.
        متدها بدون function تعریف می‌شوند.
        ایجاد نمونه:

        const obj = new ClassName(args);
        ```

  - [✔] وراثت (Inheritance)

    ```javascript
    class ChildClass extends ParentClass {
    constructor(args) {
    super(args); // فراخوانی سازنده والد
    }
    methodName() {
    // بازنویسی (override) متد والد
    }
    }

        🔹 نکات:
        از extends برای ارث‌بری از کلاس والد استفاده می‌شود.
        super() باید قبل از استفاده از this در سازنده فرزند فراخوانی شود.
        متدهای مشترک از کلاس والد به ارث می‌رسند.

        ⚙️ Getter و Setter

        class Example {
        constructor(value) {
            this._value = value;
        }
        get value() {
            return this._value;
        }
        set value(newValue) {
            this._value = newValue;
        }
        }

        🔹 نکات:
        متد get برای خواندن مقدار به‌صورت ویژگی (property) استفاده می‌شود.
        متد set برای تغییر مقدار و اعمال کنترل روی ورودی‌هاست.
        فراخوانی بدون پرانتز انجام می‌شود:

    ```

  - [✔] prototype و نحوه استفاده در Objectها

        ```javascript
        obj.value;     // فراخوانی getter
        obj.value = x; // فراخوانی setter
        ⚒️ Prototype
        javascript
        Copy code
        function ConstructorName() {
        this.property = "value";
        }
        ConstructorName.prototype.methodName = function() {
        // متد مشترک بین تمام نمونه‌ها
        };
        🔹 نکات:
        تمام اشیاء به prototype متصل‌اند.
        متدهای تعریف‌شده در prototype بین همه نمونه‌ها مشترک‌اند.
        کلاس‌ها در واقع نحوی مدرن‌تر برای کار با prototype هستند.

- 4. Asynchronous JS (تمرکز اصلی)

  - [✔] Promise
  - [✔] async / await
  - [✔] fetch API
  - [✔] مدیریت خطا (try/catch و بررسی status)

        1️⃣ GET Request

    ```javascript
    async function getData(url) {
      try {
        const response = await fetch(url);
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        console.log(data);
      } catch (error) {
        console.error("خطا در دریافت داده:", error);
      }
    }

    getData("https://jsonplaceholder.typicode.com/posts/1");
    ```

        2️⃣ POST Request

    ```javascript
    async function postData(url, payload) {
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        console.log("داده ارسال شد:", data);
      } catch (error) {
        console.error("خطا در ارسال داده:", error);
      }
    }
    postData("https://jsonplaceholder.typicode.com/posts", {
      title: "foo",
      body: "bar",
      userId: 1,
    });
    ```

        3️⃣ PUT Request

    ```javascript
    async function putData(url, payload) {
      try {
        const response = await fetch(url, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        console.log("داده بروزرسانی شد:", data);
      } catch (error) {
        console.error("خطا در بروزرسانی:", error);
      }
    }

    putData("https://jsonplaceholder.typicode.com/posts/1", {
      id: 1,
      title: "foo",
      body: "bar",
      userId: 1,
    });
    ```

        4️⃣ DELETE Request

    ```javascript
    async function deleteData(url) {
      try {
        const response = await fetch(url, { method: "DELETE" });
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        console.log("داده حذف شد:", response.status);
      } catch (error) {
        console.error("خطا در حذف:", error);
      }
    }

    deleteData("https://jsonplaceholder.typicode.com/posts/1");
    ```

        🔹 جدول مرجع HTTP Status

    ```javascript
        Status معنی نمونه واکنش
        200 OK موفقیت درخواست GET داده‌ها بازگردانده شد
        201 Created موفقیت ایجاد (POST) داده جدید ایجاد شد
        204 No Content موفقیت حذف (DELETE) بدون بدنه بازگشتی
        400 Bad Request خطای سمت کلاینت پارامتر اشتباه یا ناقص
        401 Unauthorized نیاز به احراز هویت کاربر لاگین نشده
        403 Forbidden دسترسی غیرمجاز کاربر اجازه دسترسی ندارد
        404 Not Found مورد پیدا نشد URL اشتباه یا داده موجود نیست
        500 Internal Server Error خطای سمت سرور مشکلی در سرور رخ داده
    ```

    🔹 نمونه هدر و بدنه درخواست

    ```javascript
    // Header برای ارسال JSON
            headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer token_here'
            }
            // Body نمونه برای POST/PUT
            body: JSON.stringify({ title: 'foo', body: 'bar', userId: 1 })
    ```

- 5. Event Loop و Execution Context

  - [✔] درک نحوه کار JS با عملیات همزمان و ناهمزمان
  - [✔] call stack و queue
    🔄 سازوکار Event Loop

    ```javascript
        جاوااسکریپت چند بخش مهم داره:

        Call Stack ← کارهای فوری و همزمان (sync) اینجا اجرا می‌شن.

        Web APIs ← کارهای زمان‌بر مثل fetch, setTimeout, click می‌رن اینجا.

        Task Queue ← وقتی Web API تموم شد، نتیجه‌ش (callback) می‌ره اینجا تا بعداً اجرا شه.

        Event Loop ← کارش اینه که هی بررسی کنه:

        اگه Stack خالیه → بره از Queue یه کار برداره و اجراش کنه.
    ```

- 6. Higher-Order Functions و Object/Array Methods

  - [V] map
    ```javascript
    const numbers = [1, 2, 3, 4];
    const doubled = numbers.map((n) => n * 2);
    console.log(doubled); // [2, 4, 6, 8]
    ```
  - [V] filter
    ```javascript
    const numbers = [1, 2, 3, 4, 5];
    const even = numbers.filter(n => n % 2 === 0);
    console.log(even); // [2, 4]
    reduce
    جمع‌بندی یا تبدیل آرایه به یک مقدار
    const even = numbers.filter(n => n % 2 === 0);
    console.log(even); // [2, 4]
    reduce
    جمع‌بندی یا تبدیل آرایه به یک مقدار
    ```
  - [V] reduce
    ```javascript
    const numbers = [1, 2, 3, 4, 5];
    const numbers = [1, 2, 3, 4];
    const sum = numbers.reduce((acc, n) => acc + n, 0);
    console.log(sum); // 10
    forEach
    پیمایش آرایه و اجرای تابع روی هر المان، بدون تولید آرایه جدید
    ```
  - [V] forEach
    ```javascript
    const numbers = [1, 2, 3, 4];
    numbers.forEach((n) => console.log(n * 2));
    // خروجی: 2 4 6 8
    ```
  - [V] callback functions

    ```javascript
    🔹 نکات مهم
    توابعی که به HOF داده می‌شن رو callback functions می‌نامیم.
    HOF ها برای پردازش آرایه‌ها خیلی کاربرد دارن.
    بعضی HOF های معروف: map, filter, reduce, forEach, sort

    const obj = {a: 1, b: 2, c: 3};
    // فقط مقادیر
    const values = Object.values(obj).map(v => v * 2);
    console.log(values); // [2, 4, 6]

    // کلیدها و مقادیر
    const entries = Object.entries(obj).map(([key, val]) => [key, val * 2]);
    console.log(entries); // [['a', 2], ['b', 4], ['c', 6]]
    ```

  - [V] map, filter, reduce, forEach, some, every, find, findIndex, includes

    🔹 توابع پرکاربرد آرایه
    | تابع | کاربرد | خروجی | نکته |
    |-------|--------|--------|------|
    | `map()` | تبدیل هر عنصر به مقدار جدید | آرایه جدید | اصل آرایه تغییر نمی‌کنه |
    | `filter()` | فیلتر کردن عناصر با شرط | آرایه جدید | فقط عناصر مطابقت‌دار باقی می‌مونن |
    | `reduce()` | جمع‌بندی یا محاسبه کلی | هر نوع (number, object, array...) | نیاز به مقدار اولیه (initialValue) دارد |
    | `forEach()` | اجرای تابع روی هر عنصر | undefined | آرایه اصلی تغییر می‌کنه اگر تغییر بدی |
    | `some()` | بررسی حداقل یک شرط | boolean | |
    | `every()` | بررسی اینکه همه شرط را دارند | boolean | |
    | `find()` | پیدا کردن اولین عنصر مطابق | element / undefined | |
    | `findIndex()` | پیدا کردن اندیس اولین عنصر مطابق | number | |
    | `includes()` | بررسی وجود مقدار | boolean | |

  - [V] نحوه استفاده از توابع آرایه روی آبجکت‌ها

    🔹 تبدیل آبجکت به آرایه

    | روش                   | مثال                                              | توضیح             |
    | --------------------- | ------------------------------------------------- | ----------------- |
    | `Object.keys(obj)`    | `Object.keys({a:1,b:2})` → `["a","b"]`            | کلیدها            |
    | `Object.values(obj)`  | `Object.values({a:1,b:2})` → `[1,2]`              | مقادیر            |
    | `Object.entries(obj)` | `Object.entries({a:1,b:2})` → `[["a",1],["b",2]]` | جفت [کلید, مقدار] |

    🔹 تبدیل آرایه به آبجکت

    | روش                       | مثال                                                  | توضیح                  |
    | ------------------------- | ----------------------------------------------------- | ---------------------- |
    | `Object.fromEntries(arr)` | `Object.fromEntries([["a",1],["b",2]])` → `{a:1,b:2}` | معکوس `Object.entries` |

    🔹 نمونه استفاده

    ```javascript
    const person = { a: 1, b: 2, c: 3 };
    // تبدیل به آرایه و ضرب مقادیر در 2
    const doubled = Object.values(person).map((v) => v * 2);
    console.log(doubled); // [2,4,6]
    // استفاده از filter برای مقادیر بزرگتر از 1
    const filtered = Object.values(person).filter((v) => v > 1);
    console.log(filtered); // [2,3]
    // تبدیل آرایه جفت به آبجکت جدید
    const newPerson = Object.fromEntries(
      Object.entries(person).map(([k, v]) => [k, v * 2])
    );
    console.log(newPerson); // {a:2, b:4, c:6}
    ```

- 7. Storage و API (ارتباط با Backend)

  - [✔] localStorage/ SessionStorage
    ```javascript
    localStorage.setItem("username", "Ali"); // ذخیره داده
    const user = localStorage.getItem("username"); // دریافت داده
    localStorage.removeItem("username"); // حذف داده
    localStorage.clear(); // پاک کردن همه داده‌ها
    // مشابه LocalStorage اما فقط تا پایان نشست
    sessionStorage.setItem("token", "123456");
    const token = sessionStorage.getItem("token");
    sessionStorage.removeItem("token");
    sessionStorage.clear();
    ```
  - [V] IndexedDB

    ```javascript
      🔹 IndexedDB: مراحل استاندارد و نکات کلیدی
      باز کردن یا ایجاد دیتابیس
      const request = indexedDB.open("DataBasePersonal", 1);
      request.onupgradeneeded = (event) => {
          const db = event.target.result;
          if (!db.objectStoreNames.contains("contacts")) {
              db.createObjectStore("contacts", { keyPath: "id", autoIncrement: true });
              db.createIndex("firstName", "firstName", { unique: false });
              db.createIndex("lastName", "lastName", { unique: false });
          }
      };
      request.onsuccess = (event) => {
          db = event.target.result; // دیتابیس آماده است
          ReadData(); // بعد از آماده شدن می‌توان داده‌ها را خواند
      };
      request.onerror = (event) => console.error("خطا در باز کردن دیتابیس:", event.target.error);

      افزودن داده‌ها (AddData)
      function AddData(item) {
          if (!db) {
              console.error("دیتابیس هنوز آماده نیست!");
              return;
          }
          const transaction = db.transaction(["contacts"], "readwrite");
          const store = transaction.objectStore("contacts");
          store.add(item).onsuccess = () => console.log("Data added successfully");
          store.add(item).onerror = () => console.log("Error adding data");
      }

      خواندن داده‌ها (ReadData)
      function ReadData() {
          if (!db) return;
          const transaction = db.transaction("contacts", "readonly");
          const store = transaction.objectStore("contacts");
          store.openCursor().onsuccess = (e) => {
              const cursor = e.target.result;
              if (cursor) {
                  // داده‌ها را به DOM اضافه کنید
                  console.log(cursor.value);
                  cursor.continue();
              }
          };
      }

      حذف داده‌ها (DeleteDataByIndex)
      function DeleteDataByIndex(id) {
          if (!db) return;
          const transaction = db.transaction(["contacts"], "readwrite");
          const store = transaction.objectStore("contacts");
          store.delete(id).onsuccess = () => console.log("Deleted successfully");
          store.delete(id).onerror = (e) => console.error("Error deleting data", e.target.error);
      }
      🔹 نکات کلیدی:
      همیشه قبل از هر عملیاتی مطمئن شوید که دیتابیس آماده است (onsuccess اجرا شده و db مقداردهی شده).
      ObjectStore و Indexها فقط در onupgradeneeded ایجاد می‌شوند.
      هر عملیات روی ObjectStore باید در یک تراکنش مناسب (readwrite یا readonly) انجام شود.
      مدیریت خطاها (onerror) برای هر request و transaction ضروری است.
      برای نمایش داده‌ها در DOM بهتر است ReadData() در window.onload یا DOMContentLoaded فراخوانی شود.
    ```

  - [✔] Fetch API (GET, POST, PUT, DELETE)
  - [✔] مدیریت خطا و status

### بخش 2 — Git و GitHub

- [✔] مقدمه و نصب

      🔹 نصب Git
      برای Windows: از سایت git-scm.com دانلود و نصب کن
      برای Mac: brew install git
      برای Linux: sudo apt install git

      🔹 تنظیمات اولیه
      بعد از نصب، باید نام و ایمیل خودت رو تعریف کنی، چون هر Commit به نام تو ثبت می‌شه:

      git config --global user.name "Jafar Keihani"
      git config --global user.email "jafar@example.com"

- [✔] Git پایه (Local Repository)
  🔹 ساخت مخزن محلی
  فرض کن پروژه‌ای داری و می‌خوای Git کنترلش کنه:
  git init
  داستان: با این کار، یک پوشه مخفی .git ایجاد می‌شه و از این به بعد Git تغییرات تو رو دنبال می‌کنه.
  🔹 اضافه کردن فایل‌ها به Stage
  وقتی فایل تغییر کرد یا فایل جدید اضافه شد، باید به Stage اضافه کنیم:
  git add filename
  git add .
  Stage مثل دفتر آماده برای ثبته
  git add . یعنی همه فایل‌ها رو آماده ثبت کن
  🔹 ثبت تغییرات (Commit)
  بعد از Stage کردن فایل‌ها، باید تغییرات رو ثبت کنیم:
  git commit -m "اولین کامیت من"
  داستان: هر Commit مثل یک عکس فوری از پروژهه که می‌تونی بعداً برگردی.
  🔹 مشاهده وضعیت و تاریخچه
  git status # فایل‌هایی که تغییر کردند و هنوز Commit نشدند
  git log # لیست Commitها با جزئیات
  🔹 مدیریت شاخه‌ها (Branches)
  Branches مثل خط داستانی موازی هستن. فرض کن می‌خوای ویژگی جدید اضافه کنی بدون اینکه نسخه اصلی پروژه خراب بشه:

      git branch new-feature
      git checkout new-feature

- [✔] GitHub پایه (Remote Repository)
  🔹 ساخت حساب GitHub
  GitHub مثل یک فضای ابری برای پروژه‌ها هست. اینجا می‌تونی مخازن بسازی و به اشتراک بذاری.
  🔹 ساخت مخزن آنلاین
  روی GitHub، New Repository بساز
  می‌تونی انتخاب کنی مخزن خالی باشه یا با README
  🔹 کلون کردن مخزن
  فرض کن مخزن آنلاین رو می‌خوای روی سیستم داشته باشی:
  git clone https://github.com/username/repo.git
  داستان: این کار مثل کپی گرفتن از مخزن روی سیستمه و آماده کار می‌شی.

- [✔] اتصال Git به GitHub
  🔹 اضافه کردن Remote
  مخزن محلی رو به GitHub وصل می‌کنیم:
  git remote add origin https://github.com/username/repo.git
  origin اسم پیش‌فرض مسیر راه دوره
  🔹 ارسال تغییرات (Push)
  بعد از Commit کردن، تغییرات رو به GitHub می‌فرستیم:
  git push -u origin main
  🔹 دریافت تغییرات (Pull)
  اگر کسی از تیم تغییر داده، باید بگیری:
  git pull origin main

- [✔] همکاری تیمی و نکات پیشرفته
  شاخه برای ویژگی جدید بساز: Feature Branch
  Merge و حل تعارض‌ها: وقتی دو نفر همزمان روی یک فایل کار کنند، Git کمک می‌کنه که تغییرات رو ترکیب کنی
  Pull Request: پیشنهاد ادغام شاخه‌ها روی GitHub
  .gitignore: فایل‌ها یا پوشه‌هایی که نمی‌خوای Git دنبال کنه
  بهترین شیوه‌ها: Commit کوچک و توضیح‌دار، نام‌گذاری شاخه واضح

### بخش 3 — ابزارهای توسعه (Dev Tools و Build Tools)

- [✔] Dev Tools: ✔ (قبلاً کار شده و مسلط شدی)
- [🔹] Build Tools: 🔹 (در حال بررسی یا تمرین، بعداً انجام می‌دیم)
  NPM نصب کن و یک پروژه ساده JS ایجاد کن (npm init)
  Vite یا Webpack یاد بگیر و یک پروژه React ساده بس

### بخش 4 — طراحی واکنش‌گرا

- [V] **Viewport و Meta Tag**

- [V] **Media Queries**
  ```javascript
  /_ وقتی عرض صفحه حداکثر 768px است _/
  @media (max-width: 768px) {
  body {
  background-color: lightblue;
  }
  }

  ```

  ```

- [V] **Flexbox**

  - 1-🎯 ۱. تعریف و هدف  
     📦 **Flexbox** = سیستم چیدمان برای کنترل چینش، ترازبندی و اندازه‌ی آیتم‌ها در یک خط یا ستون، بدون نیاز به float یا position.  
     🎯 هدف: _مرتب‌سازی منعطف عناصر در فضاهای واکنش‌گرا._

  - 2-🧱 ۲. ساختار پایه

    - کانتینر → `display: flex;`
    - فرزندان مستقیم → **Flex Items**
      > 💡 فقط فرزندان مستقیم آیتم می‌شن، نه نوه‌ها!

  - 3-⚙️ ۳. محور‌ها  
     - **محور اصلی:** main axis  
     - **محور عمود:** cross axis

        | ویژگی | مقدار | توضیح |
        |--------|--------|--------|
        | `flex-direction: row` | افقی (پیش‌فرض) | آیتم‌ها در یک ردیف |
        | `flex-direction: column` | عمودی | آیتم‌ها در یک ستون |

    📍 `justify-content` روی محور اصلی  
     📍 `align-items` روی محور عمود

  - 4-🧩 ۴. تنظیم چیدمان آیتم‌ها

        | ویژگی | نقش | محور | مثال‌های معمول |
        |--------|------|-------|----------------|
        | `justify-content` | چینش افقی | main | start, center, space-between |
        | `align-items` | چینش عمودی | cross | start, center, stretch |
        | `align-content` | چند خطی (wrap) | cross | space-between, space-around |
        | `flex-wrap` | چند خطی کردن آیتم‌ها | — | wrap / nowrap |
        | `flex-direction` | جهت اصلی چینش | — | row / column / row-reverse |

  - 5-📏 ۵. کنترل اندازه آیتم‌ها

        | ویژگی | کاربرد | توضیح سریع |
        |--------|----------|-------------|
        | `flex-grow` | کشش در فضای خالی | نسبت گسترش |
        | `flex-shrink` | جمع شدن در تنگنا | نسبت فشردگی |
        | `flex-basis` | اندازه اولیه | شبیه width |
        | `flex` | خلاصه‌ی سه‌تایی بالا | `flex: 1 1 200px` |

  - 6-🎛️ ۶. ترازبندی تکی  
     اگر فقط یک آیتم خاص رو باید کنترل کنی:

        ```css
        align-self: center | flex-start | flex-end;

- [V] **CSS Grid**

  - 1-🧱 ۲. ساختار پایه

    - کانتینر → `display: grid;`
    - فرزندان مستقیم → **Grid Items**

    > 💡 فقط فرزندان مستقیم در شبکه شرکت می‌کنن، نه نوه‌ها.

  - 2- ⚙️ ۳. تعریف خطوط شبکه

        | ویژگی | توضیح | مثال |
        |--------|--------|------|
        | `grid-template-columns` | تعیین تعداد و اندازه ستون‌ها | `grid-template-columns: 200px 1fr 2fr;` |
        | `grid-template-rows` | تعیین تعداد و اندازه ردیف‌ها | `grid-template-rows: 100px auto;` |
        | `gap` یا `grid-gap` | فاصله بین خانه‌ها | `gap: 20px;` |

        > 📍 واحد `fr` به معنی “fraction” است (سهم از فضای آزاد).

  - 3- 📐 ۴. موقعیت‌دهی آیتم‌ها

        | ویژگی | کاربرد | مثال |
        |--------|----------|--------|
        | `grid-column-start` / `grid-column-end` | موقعیت افقی آیتم | `grid-column: 1 / 3;` |
        | `grid-row-start` / `grid-row-end` | موقعیت عمودی آیتم | `grid-row: 2 / 4;` |
        | خلاصه | `grid-area: row-start / col-start / row-end / col-end;` | `grid-area: 1 / 1 / 3 / 2;` |

  - 4- 🧩 ۵. چینش و تراز در شبکه

        | ویژگی | نقش | توضیح |
        |--------|------|--------|
        | `justify-items` | ترازبندی افقی آیتم‌ها در سلول | start, center, end, stretch |
        | `align-items` | ترازبندی عمودی آیتم‌ها در سلول | start, center, end, stretch |
        | `justify-content` | ترازبندی کل شبکه در محور افقی | center, space-between |
        | `align-content` | ترازبندی کل شبکه در محور عمودی | center, space-around |

        ---

  - 5- 🧠 ۶. قالب‌های پویا (Responsive)

        | مفهوم | توضیح | مثال |
        |--------|--------|------|
        | `repeat()` | تکرار الگوها | `grid-template-columns: repeat(3, 1fr);` |
        | `minmax()` | محدوده اندازه ستون | `minmax(200px, 1fr);` |
        | `auto-fit` / `auto-fill` | پر کردن خودکار فضا | `repeat(auto-fit, minmax(250px, 1fr));` |

        > 💡 این سه ویژگی قلب طراحی واکنش‌گرا با Grid هستند.

  - 6- 🎛️ ۷. تراز تکی آیتم‌ها  
     اگر فقط یک آیتم خاص رو بخوای تنظیم کنی:

        ```css

    justify-self: center | start | end;
    align-self: center | start | end;

- [V] **Positioning و Layout کلاسیک**
  (درک رفتار static, relative, absolute, fixed, sticky و نحوهٔ ترکیبش با فلکس و گرید)  
   📐 جدول خلاصه Position در CSS

            | مقدار | توضیح کوتاه | رفتار و کاربرد معمول |
            |--------|---------------|------------------------|
            | **static** | پیش‌فرض همه المنت‌ها | در جریان عادی صفحه، بدون جابه‌جایی خاص |
            | **relative** | نسبت به موقعیت اولیه خودش | برای جابه‌جایی جزئی یا مبنای absoluteها |
            | **absolute** | نسبت به نزدیک‌ترین والد *غیر static* | جدا از جریان صفحه، دقیق و شناور |
            | **fixed** | نسبت به *پنجره مرورگر (viewport)* | همیشه در یک جای ثابت هنگام اسکرول |
            | **sticky** | ترکیب relative و fixed | تا حدی می‌چسبد، سپس ثابت می‌ماند هنگام اسکرول |

  - 1- 🎯 ۱. تعریف و هدف  
     📍 **Positioning** = نحوه‌ی تعیین موقعیت دقیق عناصر در صفحه.  
     هدف: کنترل محل قرارگیری المان‌ها نسبت به **سند (document)**، **والد (container)** یا **کاربر (viewport)**.

  - 2- ⚙️ ۲. مقدارهای اصلی position

          | مقدار | توضیح | ویژگی کلیدی |
          |--------|--------|-------------|
          | `static` | پیش‌فرض تمام عناصر | بدون موقعیت خاص (در جریان عادی صفحه) |
          | `relative` | نسبت به موقعیت خودش | می‌تونه با `top`, `left`, `right`, `bottom` جابجا شه بدون خروج از جریان صفحه |
          | `absolute` | نسبت به والد دارای position | از جریان صفحه جدا می‌شه |
          | `fixed` | نسبت به **پنجره مرورگر (viewport)** | همیشه در جای خود ثابت می‌مونه حتی با اسکرول |
          | `sticky` | ترکیب `relative` و `fixed` | تا حدی همراه اسکرول حرکت می‌کنه، سپس در موقعیت خاص می‌چسبد |

  - 3- 🧱 ۳. ویژگی‌های مکان‌دهی

          ویژگی	کاربرد	توضیح
          top, left, right, bottom	جابجایی عنصر	نسبت به نوع position عمل می‌کند
          z-index	تعیین لایه‌ها	عدد بیشتر یعنی جلوتر در صفحه نمایش داده می‌شود

  - 4-🧩 ۴. رفتار هر نوع Position
    نوع در جریان صفحه؟ مبنا برای موقعیت توضیح
    static ✅ بله — جای طبیعی خودش
    relative ✅ بله موقعیت خودش فقط جابجا می‌شود
    absolute ❌ نه والد دارای position از جریان حذف می‌شود
    fixed ❌ نه پنجره مرورگر با اسکرول تکان نمی‌خورد
    sticky ✅ تا حدی والد اسکرولی در محدوده‌ای “می‌چسبد”

  - 5- 🧠 ۵. مفاهیم کلیدی
    اگر absolute استفاده می‌کنی و عنصر به مکان اشتباهی می‌ره،
    🔸 احتمالاً والدش position: relative نداره.
    اضافه کن تا مبنا درست بشه.

            fixed همیشه نسبت به صفحه (viewport) محاسبه می‌شه،
            حتی اگر داخل المنت دیگه باشه.

            sticky زمانی کار می‌کنه که عنصر درون یک ناحیه اسکرولی باشه
            و top یا bottom مشخص شده باشه.

  - 6-🧮 ۶. استفاده‌های رایج
    کاربرد ویژگی مناسب توضیح
    منوی همیشه بالا position: fixed; top: 0; هدر ثابت
    پنل در گوشه صفحه position: absolute; bottom: 10px; right: 10px; دکمه یا اعلان شناور
    بخش چسبنده در اسکرول position: sticky; top: 0; نگه‌داشتن عنوان یا فهرست
    کنترل جزئی جابجایی position: relative; top: -5px; تنظیم ظریف موقعیت

  - 7-🪄 ۷. نکته طلایی برای یادسپاری
    💬 “Relative پایه است، Absolute وابسته است، Fixed سفت است، Sticky چسبنده است!”

          ⚡ ۸. ترکیب با Flex و Grid
          Flex و Grid خودشان سیستم موقعیت‌دهی داخلی دارند.

          فقط در موارد خاص از position استفاده کن (مثلاً عناصر خاص، منو، یا دکمه شناور).

          absolute داخل Flex یا Grid معمولاً نسبت به کانتینر تنظیم می‌شود، نه کل صفحه.

- [V] **واحدها و اندازه‌ها (CSS Units)**
  (درک تفاوت %, px, em, rem, vh, vw, vmin, vmax و انتخاب درستش)

        | نوع واحد | واحد | توضیح کوتاه | مثال کاربرد |
        |------------|--------|---------------|---------------|
        | **نسبی به فونت** | `em` | نسبت به اندازه فونت عنصر والد | `2em` = دو برابر اندازه فونت والد |
        | **نسبی به ریشه (html)** | `rem` | نسبت به اندازه فونت ریشه (معمولاً 16px) | `1.5rem` = 24px اگر ریشه 16px باشد |
        | **درصدی** | `%` | نسبت به اندازه والد (عرض یا ارتفاع) | `width: 50%` نصف عرض والد |
        | **نمایشگر افقی** | `vw` | درصدی از عرض پنجره مرورگر | `50vw` = نصف عرض صفحه |
        | **نمایشگر عمودی** | `vh` | درصدی از ارتفاع پنجره مرورگر | `100vh` = تمام ارتفاع صفحه |
        | **پیکسل مطلق** | `px` | واحد ثابت و غیرنسبی | `20px` همیشه 20 پیکسل |
        | **نسبی به viewport کوچک‌تر** | `vmin` | درصدی از کوچک‌تر بین عرض و ارتفاع | `10vmin` = 10٪ از بُعد کوچک‌تر |
        | **نسبی به viewport بزرگ‌تر** | `vmax` | درصدی از بزرگ‌تر بین عرض و ارتفاع | `10vmax` = 10٪ از بُعد بزرگ‌تر |

- [V] **Responsive Design Techniques**
  (کار با Media Queries، breakpoints، fluid layout و adaptive scaling)
  | مفهوم | توضیح کوتاه | نکته کلیدی |
  |--------|---------------|-------------|
  | **Fluid Layouts** | استفاده از واحدهای نسبی مثل `%`, `vw`, `em` | اندازه عناصر با صفحه تغییر می‌کند |
  | **Media Queries** | شرط برای اعمال CSS در اندازه‌های مختلف | `@media (max-width: 768px)` برای تغییر در موبایل |
  | **Flexible Images/Videos** | رسانه‌ها با باکس والد تطبیق پیدا می‌کنند | `img { max-width: 100%; height: auto; }` |
  | **Breakpoints** | نقاطی برای تغییر چیدمان | 480px (موبایل), 768px (تبلت), 1024px (لپ‌تاپ) |
  | **Mobile First Design** | طراحی از موبایل به دسکتاپ | از `min-width` استفاده کن |
  | **Grid / Flex ترکیبی** | تغییر چیدمان با Media Query | در موبایل: ستون، در دسکتاپ: ردیف |

  - 🧭 حالت ۱: استفاده از `<img>`

        | مورد | هدف / توضیح | نمونه یا نکته |
        |------|---------------|----------------|
        | ✅ `max-width: 100%; height: auto;` | جلوگیری از کشیدگی در نمایش واکنش‌گرا | ```css img { max-width:100%; height:auto; }``` |
        | ✅ `display: block;` | حذف فاصله‌ی اضافی پایین عکس | ```css img { display:block; }``` |
        | ✅ ویژگی `loading="lazy"` | افزایش سرعت بارگذاری صفحه | `<img src="a.jpg" loading="lazy" />` |
        | ✅ `object-fit: cover;` یا `contain;` | کنترل برش و تناسب تصویر | ```css img { object-fit:cover; }``` |
        | ✅ تعیین `width` و `height` در HTML | جلوگیری از پرش چیدمان هنگام لود | `<img src="pic.jpg" width="800" height="600" />` |
        | ⚠️ عدم استفاده از px ثابت | از بین رفتن واکنش‌گرایی | ❌ `width:500px;` |
        | ⚠️ فشرده‌سازی تصویر | بهبود سرعت در موبایل | ابزارهای پیشنهادی: TinyPNG, Squoosh, WebP |

  - 🎨 حالت ۲: استفاده از `background-image`

        | مورد | هدف / توضیح | نمونه یا نکته |
        |------|---------------|----------------|
        | ✅ `background-size: cover;` یا `contain;` | تناسب صحیح تصویر در باکس | ```css background-size:cover;``` |
        | ✅ `background-position: center;` | تراز وسط تصویر | ```css background-position:center;``` |
        | ✅ تعیین ارتفاع برای div | چون div خالی ارتفاع ندارد | ```css height:400px;``` یا `min-height:50vh;` |
        | ✅ استفاده از overlay | برای خوانایی متن روی تصویر | ```css background: linear-gradient(...), url(...);``` |
        | ✅ media query برای ریسپانسیو | تغییر عکس در سایزهای مختلف | ```css @media (max-width:600px){...}``` |
        | ⚠️ تصویر تزئینی = background-image | تصویر محتوایی = `<img>` | (برای SEO و دسترس‌پذیری مهم است) |

        ⚙️ نکات کلی

        - 💡 تصویر **محتوایی** → `<img>`
        - 💡 تصویر **تزئینی** → `background-image`
        - 🧩 حفظ نسبت تصویر با `aspect-ratio`
          ```css
          img { aspect-ratio: 16/9; object-fit: cover; }
        ⚡ استفاده از فرمت‌های جدید: WebP, AVIF
        🔍 فعال‌سازی بارگذاری تنبل (lazy loading) در صفحات پرعکس
        📘 نکته نهایی:
        اگر هدفت نمایش تصویر در یک چارچوب خاص (مانند کارت یا بنر) است، background-image کنترل بیشتری می‌دهد.
        اگر تصویر محتوای اصلی دارد (مثلاً نقشه، نمودار، لوگو)، همیشه از <img> استفاده کن..

  - 1- ✅ ۱. استفاده از `<img>` (برای تصاویر محتوایی) - وقتی تصویر بخشی از محتواست (مثل لوگو، محصول، عکس کاربر و ...) - موتورهای جست‌وجو (SEO) تصویر رو می‌بینن. - مناسب برای: مقالات، گالری، پروفایل، محصولات فروشگاه

        **قوانین استاندارد:**
        ```css
        img {
          max-width: 100%;
          height: auto;
          object-fit: cover;   /* یا contain بسته به نیاز */
          display: block;
        }
        نکات:
        cover: فضا را پر می‌کند (ممکن است کمی برش بخورد)
        contain: کل تصویر دیده می‌شود (ممکن است فضا خالی بماند)
        همیشه ویژگی alt را بنویس برای دسترس‌پذیری و SEO
        در نیاز به بارگذاری بهینه از loading="lazy" استفاده کن

  - 2- ✅ ۲. استفاده از background-image (برای تصاویر تزئینی)
    وقتی تصویر نقش پس‌زمینه دارد، نه محتوایی
    مناسب برای: هدرها، بنرها، سکشن‌های بزرگ و تزئینی
    قوانین استاندارد:
    ```css
    Copy code
    div.hero {
    background-image: url("banner.jpg");
    background-size: cover; /_ پر کردن کامل با حفظ نسبت _/
    background-position: center; /_ تمرکز روی وسط تصویر _/
    background-repeat: no-repeat;
    }
    نکات:
    برای افزودن متن روی تصویر، داخل همان div بنویس (راحت‌تر کنترل می‌شود)
    نیازی به alt ندارد چون تزئینی است
    اگر می‌خواهی کل سکشن در ارتفاع صفحه دیده شود:
    height: 100vh;

- [V] **Transition و Animation**
  (حرکت، افکت، hoverها، و تعاملات نرم و حرفه‌ای)

        | مفهوم | توضیح کوتاه | مثال یا نکته کلیدی |
        |--------|---------------|--------------------|
        | **Transition** | ایجاد تغییر نرم بین دو حالت (مثلاً hover) | `transition: all 0.3s ease;` |
        | **Properties** | ویژگی‌هایی که تغییر می‌کنن | `color`, `background`, `transform`, `opacity` |
        | **Timing Function** | شتاب تغییر | `ease`, `linear`, `ease-in`, `ease-out`, `ease-in-out` |
        | **Duration** | زمان تغییر | `0.3s`, `1s` |
        | **Delay** | تأخیر قبل از شروع | `transition-delay: 0.2s;` |
        | **Transform** | تغییر شکل عنصر | `scale()`, `rotate()`, `translate()`, `skew()` |
        | **Animation (keyframes)** | تغییرات پی‌درپی در چند مرحله | استفاده از `@keyframes` و `animation:` |
        | **Animation Properties** | کنترل انیمیشن | `duration`, `iteration-count`, `direction`, `fill-mode` |
        | **Combine** | ترکیب با pseudo-class مثل `:hover`, `:focus` | برای تعامل کاربر (مثل دکمه‌ها یا کارت‌ها) |

        📌 **نکته کلیدی:**
        Transition برای تغییر بین دو حالت مشخصه (مثلاً قبل و بعد از hover)،
        اما Animation برای حرکت مداوم یا چندمرحله‌ای استفاده می‌شه (مثل حرکت موج یا بارگذاری).

- [ ] **تمرین نهایی صفحه واکنش‌گرا**
  - ساخت یک صفحه نمونه با همه اصول بالا
  - تست در مرورگر و Dev Tools (Device Toolbar)

### بخش 5 — AJAX و APIها

- [ ] **مقدمه بر AJAX و ارتباط با Backend**

  - مفهوم Asynchronous JS
  - تفاوت با درخواست‌های سنتی صفحه

- [ ] **Fetch API**

  - ارسال درخواست GET و دریافت داده
  - ارسال POST و ارسال داده به سرور
  - مدیریت خطاها و بررسی status

- [ ] **Axios (اختیاری ولی رایج)**

  - نصب و استفاده برای درخواست‌های HTTP
  - مزیت نسبت به Fetch API

- [ ] **کار با JSON**

  - دریافت و پردازش داده‌های JSON
  - تبدیل JS Object به JSON و برعکس

- [ ] **تمرین عملی**
  - اتصال به یک API عمومی (مثل JSONPlaceholder)
  - دریافت لیست کاربران یا پست‌ها و نمایش در صفحه
  - ارسال داده‌ها با فرم و POST

### بخش 6 — پروژه نهایی فاز 2

- [ ] **انتخاب موضوع پروژه**

  - ToDo List پیشرفته
  - فرم ثبت‌نام و لاگین
  - Dashboard ساده با نمودار و API

- [ ] **ساختار پروژه**

  - فایل‌ها و پوشه‌بندی مناسب
  - تقسیم کد به ماژول‌ها

- [ ] **پیاده‌سازی Front-End**

  - HTML, CSS, JS (واکنش‌گرا)
  - تعامل با APIها و LocalStorage

- [ ] **استفاده از Media Queries و Flex/Grid**

  - طراحی واکنش‌گرا برای موبایل و دسکتاپ

- [ ] **مدیریت خطاها و اعتبارسنجی فرم‌ها**

  - Validation ورودی‌ها
  - نمایش پیام خطا و موفقیت

- [ ] **تست و دیباگ پروژه**

  - استفاده از Dev Tools
  - بررسی عملکرد و رفع باگ‌ها

- [ ] **نهایی‌سازی و ارائه پروژه**
  - اضافه کردن README
  - آپلود روی GitHub (در آینده)

## 🔹 فاز ۳: کتابخانه‌ها و فریم‌ورک‌ها

اینجا از «جاوااسکریپت خام» می‌ری به دنیای حرفه‌ای‌تر.


### بخش 1 — ✅ React (پیشنهاد من)

- 1. ES6+ syntax
  - [✔] React ComponentGuide.jsx
       ```javascript
           * یک راهنمای ساده برای ساختار کامپوننت‌ها و استفاده از useState و useEffect
          import React, { useState, useEffect } from "react";
          const ReactComponentGuide = () => {
                // useState: مدیریت state در کامپوننت
                // مقدار اولیه count برابر 0 است
                const [count, setCount] = useState(0);
                // useEffect: انجام side-effect ها
                // این تابع بعد از mount کامپوننت و هر بار که count تغییر کند اجرا می شود
                useEffect(() => {
                    console.log();
                    // مثال: ایجاد timer یا event listener
                    // return داخل useEffect: cleanup هنگام unmount یا تغییر dependency
                    return () => {
                    "🛑 پاکسازی timer هنگام unmount یا تغییر count"
                     };
                 }, [count]); // dependency array: useEffect وقتی count تغییر کند اجرا می‌شود
            // -----------------------------
            // return کامپوننت: JSX که روی صفحه نمایش داده می‌شود
          return (
                  <div>
                    write cod with jax
                  </div>
            );
          };
          export default ReactComponentGuide;

  - [✔] let / const
    ```javascript
        ✅ توضیحات داخل فایل:
        useState: مدیریت stateهای داخلی کامپوننت
        useEffect: انجام side-effectها (مثل fetch داده، timer، event listener)
        return کامپوننت: JSX که UI نمایش داده می‌شود
        return داخل useEffect: cleanup برای پاکسازی منابع

JSX و Componentها

Props و State

useState و useEffect

روتر (react-router-dom)

Context API / Redux برای مدیریت حالت

Fetch و API Calls در React

استفاده از TailwindCSS یا Material UI برای طراحی

گزینه‌های دیگه (در صورت تمایل):

Vue.js

Svelte

Angular (سنگین‌تر و سازمانی‌تره)

## 🔹 فاز ۴: پیشرفته و واقعی‌سازی پروژه‌ها

حالا باید پروژه‌های واقعی بسازی تا رزومه‌ات شکل بگیره:

✅ تمرین‌ها:

To-Do List (با LocalStorage و بعد React)

فرم ثبت‌نام و لاگین با ولیدیشن

وب‌سایت شخصی/رزومه

Dashboard ساده با نمودار و API

پروژه نهایی: وب‌اپلیکیشن کامل (مثلاً مدیریت کارها، فروشگاه، یا بلاگ)

## 🔹 فاز ۵: بهینه‌سازی و تسلط نهایی

SEO مقدماتی

Performance Optimization

PWA (اپلیکیشن‌های وب قابل نصب)

کار با REST API و GraphQL

Unit Testing (مثلاً Jest برای React)

TypeScript

## 🔹 فاز ۶: مسیر حرفه‌ای و درآمد

بعد از چند پروژه قابل‌نمایش، باید بتونی:

پورتفولیوی آنلاین (Portfolio) بسازی

GitHub فعال داشته باشی

توی سایت‌هایی مثل Upwork, Freelancer, یا پروژه‌های داخلی کار بگیری

```

```
