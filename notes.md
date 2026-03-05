# MongoDB Necessary Notes

# **MongoDB Necessary Notes**

## **What is MongoDB?**

* MongoDB is a NoSQL database that stores data in documents instead of tables.

## **Basic Concepts**

* **Database**: A database is like a container that holds different types of data. It organizes and stores multiple collections.  
* **Collection**: A collection is a group of related data, similar to a table in SQL but without a fixed structure.  
* **Document**: A document is a single piece of data stored in JSON-like format with key-value pairs. Each document in a collection can have a different structure.

## **Important Commands**

**Insert Data**:  
 db.users.insertOne({ name: "John", age: 30 })

* 

**Find Data**:  
 db.users.find({ name: "John" })

* 

**Update Data**:  
 db.users.updateOne({ name: "John" }, { $set: { age: 31 } })

* 

**Delete Data**:  
 db.users.deleteOne({ name: "John" })

* 

A **database** is a place where data is **stored, organized, and managed** so it can be easily accessed and used.

# **📌 Mongoose & ODM – Complete Guide**

Mongoose is an **ODM (Object Data Modeling) library** that makes working with MongoDB easier in **Node.js**. It acts as a bridge between **MongoDB and JavaScript**, allowing developers to interact with the database using **JavaScript objects** instead of raw queries.

---

## **1️⃣ What is ODM (Object Data Modeling)?**

ODM is a **library** that helps convert **JavaScript objects** into **MongoDB documents** while maintaining a structured format(Making sure every document follows the same predefined shape (fields, data types, and rules).strict\_keyword in mongose

).

### **🔹 Without ODM → Manually write raw MongoDB queries**

// Insert a document without Mongoose  
 db.users.insertOne({ name: "Ali", age: 25 });

* No structure, no validation, queries can be complex.

### **🔹 With ODM (Mongoose) → Use JavaScript methods & objects**

// Insert a document using Mongoose  
await User.create({ name: "Ali", age: 25 });

* Mongoose handles **data conversion, validation, and structure enforcement**.

### **✅ Why Use ODM Instead of Raw MongoDB Queries?**

✔ **Object-to-document conversion** (ensures structured data).  
 ✔ **Schema-based validation** (prevents incorrect data from being stored).  
 ✔ **Easier queries** (simplifies database operations).

---

# **2️⃣ Core Concepts in Mongoose**

## **🔹 Schema → Defines the structure of data**

A **Schema** is a blueprint that defines how data should be stored in MongoDB. It specifies **fields, types, and validation rules**.

const userSchema \= new mongoose.Schema({  
  name: { type: String, required: true },  
  age: { type: Number, min: 18 }  
});

* `name` → Must be a **string** and is **required**.  
* `age` → Must be a **number** and at least **18**.

---

## **🔹 Model → The Interface to Interact with MongoDB**

A **Model** in Mongoose is a special object that **connects a schema to a specific MongoDB collection** and allows performing **CRUD operations** (Create, Read, Update, Delete) easily.

### **How to Create a Model?**

const User \= mongoose.model('User', userSchema);

Here, `User` is a **Model** that acts as a direct interface to the `users` collection in MongoDB.

### **🔹 Mongoose Model Methods (CRUD Operations)**

✅ **1\. Create a New Document**

const newUser \= new User({ name: "Ali", age: 25 });  
await newUser.save();

Or directly:

await User.create({ name: "Ali", age: 25 });

✅ **2\. Read Data**

const users \= await User.find(); // Get all users  
const user \= await User.findOne({ name: "Ali" }); // Find first matching user  
const userById \= await User.findById("650d45e2c6a4b5f98a5d1234"); // Find by ID

✅ **3\. Update a Document**

await User.updateOne({ name: "Ali" }, { age: 26 }); // Update one  
await User.findByIdAndUpdate("650d45e2c6a4b5f98a5d1234", { age: 30 }, { new: true }); // Update & return new value

✅ **4\. Delete a Document**

await User.deleteOne({ name: "Ali" }); // Delete one user  
await User.findByIdAndDelete("650d45e2c6a4b5f98a5d1234"); // Delete by ID

---

## **🔹 Document → A single record in the database**

A **Document** is an individual **record** stored in a MongoDB collection.

const user1 \= new User({ name: "Ali", age: 25 });  
await user1.save();  
console.log(user1.name); // Output: Ali

# **One-line memory**

**Mongoose validation auto-runs on save/create or insert,**  
 **but for updates you must use `runValidators: true`.**

# **🟢 Mongoose Document Methods – Quick Notes**

**Methods are functions defined on a schema that work on individual document instances.**

**Syntax:**

**`schema.methods.methodName = function() {`**  
  **`// 'this' = document`**  
**`}`**

**Usage:**

**`const user = await User.findById(id);`**  
**`user.methodName();`**

**Example:**

**`userSchema.methods.getFullName = function() {`**  
  **``return `${this.firstName} ${this.lastName}`;``**  
**`};`**

**`const user = await User.findById(id);`**  
**`console.log(user.getFullName()); // "Ali Khan"`**

**Memory Tip:**

* **Works on one document at a time**

* **Use `this` to access document fields**

* **Methods \= document actions**

#  **Mongoose Static Methods – Quick Notes**

**Definition:**  
 Functions defined on a **schema** that work on the **Model itself**, not on individual documents.  
 Used for **custom queries or model-wide actions**.

---

**Syntax:**

`schema.statics.methodName = function(args) {`  
  `// 'this' = Model`  
`}`

---

**Usage:**

`const user = await User.findByEmail("ali@mail.com");`

---

**Example:**

`userSchema.statics.findByEmail = function(email) {`  
  `return this.findOne({ email });`  
`};`

`const user = await User.findByEmail("ali@mail.com");`  
`console.log(user.firstName);`

---

**Memory Tip:**

* **Statics \= model actions**

* Works on the **entire collection**

* Called as `Model.methodName()`, **not on a document**

#  **Mongoose query – Quick Notes**

---

In Mongoose, `schema.query.methodName = function()` creates a **custom query helper**.

### **✅ Where you can use it**

* With query methods:

  * `find()`

  * `findOne()`

  * `where()`

  * `findById()` (because it returns a query)

* Works in **query chaining**:

   Model.find().byName("Saim").limit(5);

---

### **❌ Where you cannot use it**

* Not on documents:

   const user \= await Model.findById(id);  
  user.byName() ❌

* Not inside `save()`

* Not automatically triggered (you must call it)

* Not for aggregation (`Model.aggregate()` ❌)

---

### **⚠️ Limitations**

* `this` refers to **query**, not document

* Must `return this` to allow chaining

* Only affects queries, not schema validation or middleware

---

### **🔥 One-line idea**

Query helpers are reusable filters that work only in query chains, not on documents or aggregations.

#  **Mongoose Virtuals –** 

**Definition:**  
 A **virtual** is a **field that is not stored in the database**, but is **computed dynamically** when you access it.

* Useful for derived/computed data (like full name from first \+ last name).

* Works only in Mongoose documents, **not stored in MongoDB**.

---

### **1️⃣ Syntax**

`schema.virtual("virtualFieldName").get(function() {`  
  `return /* computed value */;`  
`});`

Optional: `set` for writable virtuals:

`schema.virtual("fullName")`  
  ``.get(function() { return `${this.firstName} ${this.lastName}`; })``  
  `.set(function(name) {`  
    `[this.firstName, this.lastName] = name.split(" ");`  
  `});`

---

### **2️⃣ Example**

`const userSchema = new mongoose.Schema({`  
  `firstName: String,`  
  `lastName: String`  
`});`

`userSchema.virtual("fullName").get(function() {`  
  ``return `${this.firstName} ${this.lastName}`;``  
`});`

`const User = mongoose.model("User", userSchema);`

`const user = new User({ firstName: "Ali", lastName: "Khan" });`  
`console.log(user.fullName); // Ali Khan`

✅ Works like a **normal field**, but **not stored in DB**.

### **3️⃣ Memory Tip**

* **Virtual \= computed field**

* **Not saved** in database

* Access with `doc.virtualName`

* Can have **getter** and **setter**

#  **Mongoose Virtual Getter & Setter – Easy Summary**

* **Getter → a function that computes a value when you read the field**

  * **Example: combine `firstName` \+ `lastName` → `fullName`**

* **Setter → a function that changes other fields when you assign a value**

  * **Example: set `fullName = "Sara Ahmed"` → automatically updates `firstName` and `lastName`**

**✅ Both can exist on the same virtual field**

# **🟢 Mongoose Middleware (Hooks) – Simple Notes**

**Definition:**  
 **Middleware (or hooks) are functions that run automatically before or after certain actions in Mongoose.**

* **You can use them to check, modify, or log data.**

* **Runs for actions like `save`, `validate`, `remove`, `find`, `update`, etc.**

---

### **1️⃣ Types**

1. **Pre-hook (`pre`) → runs before an action**

2. **Post-hook (`post`) → runs after an action**

---

### **2️⃣ Syntax**

**`schema.pre("save", function(next) {`**

  **`console.log("About to save:", this);`**

  **`next(); // must call next() to continue`**

**`});`**

**`schema.post("save", function(doc,next) {`**

  **`console.log("Saved document:", doc);`**

**`next()`**

**`});`**

---

### **3️⃣ Example**

**`const userSchema = new mongoose.Schema({`**

  **`firstName: String,`**

  **`lastName: String,`**

  **`age: Number`**

**`});`**

**`// Pre-save hook`**

**`userSchema.pre("save", function(next) {`**

  **`console.log("Before saving:", this.firstName);`**

  **`if (!this.age) this.age = 18; // set default age`**

  **`next();`**

**`});`**

**`// Post-save hook`**

**`userSchema.post("save", function(doc,next) {`**

  **`console.log("After saving:", doc.firstName);`**

**`next()`**

**`});`**

**`const User = mongoose.model("User", userSchema);`**

**`const user = new User({ firstName: "Ali", lastName: "Khan" });`**

**`await user.save();`**

**`// Output:`**

**`// Before saving: Ali`**

**`// After saving: Ali`**

---

### **4️⃣ Memory Tip**

| Type | Runs When? | Use Case |
| ----- | ----- | ----- |
| **`pre`** | **before an action** | **modify data, validation, log** |
| **`post`** | **after an action** | **logging, notifications, clean up** |

---

**✅ Key Points:**

1. **Middleware \= automatic functions for schema actions**

**2“Schema actions” means:**

* **Any operation that is done through that schema on documents or the model.**

* **Examples:**

  * **`save()` → save a document**

  * **`validate()` → check a document’s fields**

2. **Pre-hooks can change data before saving/updating**

3. **Post-hooks can run after action, cannot modify saved data**

   # **`🔥 Final Rule (Remember This)`**

* **`Normal function (sync) → No next()`**

* **`async function → No next()`**

* **`Function with (next) parameter → Must call next()`**  
    
  


| `Middleware` | `next included?` | `Must call next()?` | `Notes` |
| ----- | ----- | ----- | ----- |
| **`Pre (sync)`** | **`Yes`** | **`Not strictly, works anyway`** | **`Mongoose treats as finished if no Promise returned`** |
| **`Pre (async)`** | **`Async function`** | **`❌ No`** | **`await handles completion automatically`** |
| **`Post (sync)`** | **`Yes`** | **`✅ Must call`** | **`Otherwise middleware chain hangs`** |
| **`Post (async)`** | **`Async function`** | **`❌ No`** | **`Await handles it automatically`** |

# **Mongoose Plugins – Short Notes**

**Definition:**

* **A plugin is a reusable piece of code that you attach to a schema to extend its functionality.**

---

### **1️⃣ Key Points**

* **Attach to schema: `schema.plugin(pluginFunction, options)`**

* **Runs automatically once at registration → modifies schema (adds methods, middleware, or behavior)**

* **After registration: any methods added by plugin must be called manually**

  * **Example: `await User.paginate()`**

---

### **2️⃣ Example**

**`const mongoosePaginate = require("mongoose-paginate-v2");`**

**`const userSchema = new mongoose.Schema({ name: String });`**

**`// plugin runs automatically here to modify schema`**  
**`userSchema.plugin(mongoosePaginate);`**

**`const User = mongoose.model("User", userSchema);`**

**`// manually call the method added by plugin`**  
**`const result = await User.paginate({}, { page: 1, limit: 10 });`**

---

### **3️⃣ Memory Tip**

* **Plugin registration → automatic run (adds features to schema)**

* **Plugin methods → manual call (use whenever needed)**

---

**✅ Super short summary:**

| Term | Meaning |
| ----- | ----- |
| **Plugin** | **Reusable code attached to a schema** |
| **Automatic** | **Runs once when schema is registered** |
| **Manual** | **Call plugin-added methods yourself** |

| Feature | Works On | Example Usage |
| :---: | :---: | :---: |

| Methods | Document | `doc.sayHello()` |
| :---- | :---- | :---- |

| Statics | Model | `User.findByEmail()` |
| :---- | :---- | :---- |

| Query Helper | Query | `User.find().byName("Ali")` |
| :---- | :---- | :---- |

| Middleware | Document/Query/Aggregate | `pre("save") / post("find")` |
| :---- | :---- | :---- |

| Plugins | Schema | `schema.plugin(pluginFn)` |
| :---- | :---- | :---- |

| Virtuals | Document | `doc.fullName` |
| :---- | :---- | :---- |

**MongoDB bulkWrite:**

**\- Performs multiple write operations in a single request.**  
**\- Syntax: Model.bulkWrite(\[ {insertOne/updateOne/deleteOne/replaceOne} \])**  
**\- Example: Reduce stock for multiple products**

**const bulkOps \= orderItems.map(item \=\> ({**  
  **updateOne: {**  
    **filter: { \_id: item.productId },**  
    **update: { $inc: { stock: \-item.quantity } },**  
  **}**  
**}));**

**await Product.bulkWrite(bulkOps);**

**\- Faster than loop**  
**\- Can use transactions for atomic updates**  
**\- Can mix insert, update, delete, replace in same bulkWrite**

# Aggregation

# **MongoDB Aggregation — Clean Short Notes**

# **3\. One-line definition** 

**Aggregation in MongoDB is the process of summarizing or transforming multiple documents into meaningful results using the aggregation pipeline.**

## **1\. General Meaning of Aggregation**

**Aggregation \= “jama karna” (collecting \+ summarizing data).**

In MongoDB:

Taking many documents and producing a **single summary result**  
 like **count, sum, average, min, max**.

### **Real-life example**

Marks: **60, 70, 80, 90**

* Total \= **300**

* Average \= **75**

👉 This calculation \= **Aggregation**

---

## **2\. What is Pipeline?**

**Pipeline \= step-by-step processing.**

Like factory 🏭 or making tea ☕:

1. Boil water

2. Add tea leaves

3. Add sugar

4. Add milk

👉 These steps together \= **Pipeline**

---

## **3\. Aggregation Pipeline in MongoDB**

* **Aggregation → what result you want**

* **Pipeline → steps to get that result**

* Each step \= **Stage**

* Each stage starts with **`$`**

---

## **4\. Simple Aggregation Example**

**Question:**  
 Show students with **marks ≥ 70** and **sort by marks (descending)**

`db.students.aggregate([`  
  `{ $match: { marks: { $gte: 70 } } },`  
  `{ $sort: { marks: -1 } }`  
`])`

### **Meaning**

* `$match` → filter students

* `$sort` → arrange students

---

## **5\. What is a Stage?**

**Stage \= one step in pipeline**

Common stages:

* `$match` → filter data

* `$group` → group \+ calculate

* `$sort` → order data

* `$project` → select fields

---

## **6\. `$group` (Most Important)**

Used to **combine documents and calculate values**.

### **Count total students**

`db.students.aggregate([`  
  `{`  
    `$group: {`  
      `_id: null,`  
      `totalStudents: { $sum: 1 }`  
    `}`  
  `}`  
`])`

👉 `$sum: 1` counts documents.

---

## **7\. Aggregation vs find()**

| find() | aggregate() |
| ----- | ----- |
| Only shows data | Can process & calculate data |
| Simple query | Powerful pipeline |
| No grouping | Supports grouping |

---

## **8\. One-Line Summary (Very Important)**

**Aggregation → summary from many documents**  
 **Pipeline → step-by-step process to create that summary**

### **Memory Trick**

* **Aggregation \= Result**

* **Pipeline \= Steps**

**Operators in mongodb**

$project  
$lookup  
$bucket

# write conrent

In MongoDB, **write concern** specifies whether a write is acknowledged (`w:0` or `w:1`), whether it is saved to the journal for durability (`j:true`), and how long to wait before timeout (`wtimeout`

In MongoDB, a **journal** is a special on-disk log where MongoDB records write operations **before applying them to the main database**, ensuring that writes aren’t lost if the server crashes.

The `acknowledged` flag just tells whether the server **confirms the write**.

* `true` → server confirms (you can see it in result/logs)

* `false` → server gives **no confirmation**; you don’t know if the write happened.

# Evlution query operator

Evlution query operator   
In MongoDB, **evaluation query operators** are operators like `$expr`, `$mod`, `$regex`, and `$text` that let you **filter documents using expressions, calculations, or pattern matching**.

$text operator only used on field where we created text index,to use it we  have to create text index on field

# indexing

In MongoDB, **relevance score** (`$meta: "textScore"`) is a numeric value assigned to each document during a text search that indicates **how well the document matches the search query**.

It’s automatically calculated based on:

* Term frequency (how often query terms appear in the document)

* Inverse document frequency (how rare the terms are across all documents)

You can access it in a query using:

{ score: { $meta: "textScore" } }

It **ranks results** so higher scores \= more relevant.

# **Mongoose Index Cheat Sheet**

A quick reference for all types of indexes in Mongoose and how to use them.

---

## **1️⃣ Single Field Index**

const userSchema \= new mongoose.Schema({  
  username: { type: String, index: true } // single-field index  
});

* Speeds up queries like: `find({ username: 'John' })`

---

## **2️⃣ Compound Index**

userSchema.index({ firstName: 1, lastName: 1 }); // 1 \= ascending

* Optimizes queries filtering/sorting on multiple fields: `find({ firstName: 'John', lastName: 'Doe' })`

---

## **3️⃣ Multikey Index (Array Fields)**

const postSchema \= new mongoose.Schema({ tags: \[String\] });  
postSchema.index({ tags: 1 }); // indexes each element in the array

* Queries like `find({ tags: 'mongodb' })` are fast

---

## **4️⃣ Text Index**

const articleSchema \= new mongoose.Schema({ title: String, content: String });  
articleSchema.index({ title: 'text', content: 'text' });

* Full-text search:

Article.find({ $text: { $search: "mongodb tutorial" } })  
       .sort({ score: { $meta: "textScore" } });

---

## **5️⃣ Unique Index**

const userSchema \= new mongoose.Schema({ email: { type: String, unique: true } });

* Ensures no duplicate values for the field

---

## **6️⃣ Index Options**

userSchema.index({ username: 1 }, {  
  unique: true,   // no duplicates  
  sparse: true,   // ignore documents without this field  
  background: true // build index without blocking DB  
});

---

# Regix

Regix

**Regex (Regular Expression)** is a pattern used to **match, search, or validate text**.

In short:  
 👉 It’s a **text pattern language** used to find specific strings inside other strings.

# Capped collection

Capped collection

### **🔹 General Meaning of “Capped”**

**Capped** means:

A limit is fixed in advance, and it cannot grow beyond that limit.

Example in normal English:

* “The budget is capped at $1,000” → It cannot exceed $1,000.

* “Speed is capped at 100 km/h” → It cannot go beyond 100\.

---

# **🔥 Capped Collection in MongoDB**

In **MongoDB**, a **capped collection** is:

A collection with a fixed size that automatically overwrites the oldest documents when it becomes full.
