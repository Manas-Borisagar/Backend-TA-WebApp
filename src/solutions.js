export const solutions = {
  "1": [
    "Open the browser console to see console.log(). document.write() writes into the page while it is being parsed; alert() opens a dialog. Use each only to compare output destinations.",
    "Place a script block in the page for embedded code; put the same JavaScript in a .js file and reference it with a script src attribute for external code.",
    "Use let score = 10; then console.log(score). The variable name identifies a value you can reuse.",
    "Create a five-name array, then use for...of or forEach() to display each name.",
    "Define function add(a, b) { return a + b; } and call add(3, 4). Keep output separate from the function.",
    "Use number % 2 === 0 for even; otherwise the number is odd. The remainder operator checks divisibility.",
    "A for loop groups initialization, condition, and update. A while loop repeats while its condition stays true; increment inside the loop.",
    "Read the name with prompt(), show confirm() and branch on its true/false result, then display a welcome with alert(). Handle Cancel as well.",
    "Create a student object with name, age, and enrollmentNumber fields, then read each property by dot notation.",
    "Give the button an id. On click, set heading.textContent and document.body.style.backgroundColor.",
    "Add click and keydown listeners with addEventListener(). For keyboard events, focus the element and inspect event.key.",
    "Trim the name and check it is not empty. For a 10-digit mobile number, test /^[0-9]{10}$/; formats vary by country.",
    "Write function runTask(callback) { callback(); } and call it with a named function. A callback is a function passed as a value."
  ],
  "2": [
    "Try the same variable inside a block with var, let, and const. Explain function scope versus block scope, reassignment, and that const objects can still be edited.",
    "Write const add = (a, b) => a + b; then call add(2, 3). The expression after the arrow is returned automatically.",
    "Use a backtick-delimited string with dollar-brace expressions for the student name, age, and branch.",
    "Use const [first, second] = names and const { name, age } = student. Match each variable to its source value.",
    "Use const copy = [...firstArray] and const combined = [...firstArray, ...secondArray]. Spread makes a shallow copy.",
    "Define function showNumbers(...numbers); the rest parameter collects all arguments into an array.",
    "Use function greet(name = \"Guest\"). The default applies when the argument is omitted or undefined.",
    "Use for (const key in student), then print key and student[key]. This iterates enumerable property keys.",
    "Use for (const name of names) to iterate values in an array.",
    "forEach() performs an action for each item; map() returns a new array, such as marks.map(mark => mark + 5).",
    "filter() returns all matching students; find() returns only the first match or undefined. Try a condition such as mark >= 50."
  ],
  "3": [
    "Create the folder, enter it, and run npm init. Check that package.json was created.",
    "npm init asks questions and writes your answers; npm init -y accepts the default answers immediately.",
    "Run npm install cors in the project folder; it appears under dependencies in package.json.",
    "Run npm install -g nodemon. Global installation makes the command available outside this project.",
    "Run npm install express@4.21.1 and check the resolved version with npm list express.",
    "Run npm outdated to see the installed and current versions, then npm update express.",
    "List local packages first, then npm uninstall each package. Remove the local node_modules folder only after recording what was installed.",
    "Run npm uninstall -g nodemon; -g targets the global installation.",
    "Declare package names under dependencies in package.json, then run npm install to install them as a group.",
    "Explain name/version, scripts, dependencies, devDependencies, and the lockfile. Distinguish package.json ranges from exact lockfile resolutions.",
    "Run npm ls --depth=0 from the project root to show direct local packages."
  ],
  "4": [
    "Use __dirname for the containing folder, __filename for the full filename, and path.basename(), extname(), and resolve() for the remaining values.",
    "Call path.join(\"users\", \"arjun\", \"documents\", \"project\"); the result uses the current OS separator.",
    "Call path.normalize() with the supplied string and print its result.",
    "Use path.isAbsolute(value) and show the same check with one absolute and one relative example.",
    "Call path.resolve(\"folder\", \"subfolder\", \"app.js\"); explain it resolves from the current working directory.",
    "Print os.type(), os.release(), os.platform(), and os.arch() with labels.",
    "Convert os.totalmem() and os.freemem() from bytes to GB by dividing by 1024 ** 3.",
    "Use os.userInfo() and print the returned username, homedir, and shell where available.",
    "Use os.uptime(); print seconds and hours by dividing by 3600.",
    "Use os.cpus() for count/model and os.networkInterfaces() for adapter addresses."
  ],
  "5": [
    "Call exec(\"node --version\", callback); print stdout and report error or stderr if the command fails.",
    "Use spawn with a command and argument array. Choose dir on Windows and ls elsewhere, then print stdout chunks and handle close.",
    "Print process.cwd(); it is the folder where Node was launched, not necessarily the script folder.",
    "Build a URL object, then print protocol, hostname, pathname, and searchParams entries.",
    "Create new URL(\"about\", \"https://example.com/\"), set searchParams with set(), then print url.toString().",
    "Register bus.on(\"greet\", listener) before bus.emit(\"greet\", \"Asha\")."
  ],
  "6": [
    "Use fs.readFile(\"data.txt\", \"utf8\", callback). Check error before printing the text.",
    "Compare readFile() callback completion with readFileSync(). The sync version blocks the program until disk reading finishes.",
    "Use fs.writeFile(\"output.txt\", text, callback); it creates or replaces the file.",
    "Use fs.appendFile() to add text without removing existing file content.",
    "Use fs.unlink() and branch on its callback error to print success or a useful message.",
    "Use fs.mkdir(\"my-data\", callback); handle EEXIST separately from other errors.",
    "Use fs.readdir(\"documents\", callback), then loop through the returned names.",
    "Use fs.copyFile(\"source.txt\", \"backup.txt\", callback) and report completion/error.",
    "Use fs.existsSync(\"config.json\") and print the boolean result.",
    "Attach fs.watch() to watchme.txt; filter filenames if provided and print File Changed. Close the watcher when done."
  ],
  "7": [
    "Use http.createServer((req,res)=>...). Set Content-Type, send a short response, then listen on port 3000.",
    "Check req.url against /, /about, /contact, /services, and /help; return a page for each and 404 for anything else.",
    "Map each URL to a local text filename and read it with fs.readFile(). Return 404 for unknown routes and avoid joining arbitrary user paths."
  ],
  "8": [
    "Create an Express app and add app.get(\"/\", handler); start it with app.listen(3000).",
    "Add five app.get() routes, one for each page. Put the 404 handler after them.",
    "Use an explicit route-to-filename map, read the selected file, and send its text. Handle read errors and unknown routes."
  ],
  "9": [
    "Install mongoose with npm install mongoose in the project directory.",
    "Connect with mongoose.connect(), define a Schema, create a Model, then demonstrate create(), find(), findById(), update, and delete.",
    "In Compass, create a database named facultyDB and a collection named faculty; insert one sample document.",
    "Create studentDB and students collection; add fields that match a student record and inspect the saved document.",
    "Create productDB and products collection; add a product with name, price, and stock."
  ],
  "10": [
    "Write a middleware function with req, res, next; log a value and call next() before routes.",
    "Place express.static(\"public\") before routes and request /filename for a file inside public/.",
    "Install MongoDB Community Server and Compass, then connect Compass to the local server.",
    "Use Compass Insert Document or a Mongoose model to add one document; inspect field names and types."
  ],
  "11": [
    "Define the faculty schema, then add GET list/detail, POST create, PUT/PATCH update, and DELETE routes. Return 201 for create and 404 for missing ids.",
    "Reuse the same route shape with student fields; validate required fields before creating a record.",
    "Reuse the CRUD pattern for products; validate price/stock and never accept a client-supplied database id."
  ],
  "12": [
    "Build Book, Member, and Loan models; add list/detail/create/update/delete endpoints; consume them from React with loading and error states."
  ],
  "13": [
    "Use one controller method per route and delegate logic to an injected service. Match HTTP verbs to actions.",
    "Use one controller method per route and delegate logic to an injected service. Match HTTP verbs to actions.",
    "Use one controller method per route and delegate logic to an injected service. Match HTTP verbs to actions."
  ],
  "14": [
    "Use the matching Nest decorator; parse route strings with Number(), validate bounds, and calculate offset=(page-1)*pageSize.",
    "Use the matching Nest decorator; parse route strings with Number(), validate bounds, and calculate offset=(page-1)*pageSize.",
    "Use the matching Nest decorator; parse route strings with Number(), validate bounds, and calculate offset=(page-1)*pageSize.",
    "Use the matching Nest decorator; parse route strings with Number(), validate bounds, and calculate offset=(page-1)*pageSize.",
    "Use the matching Nest decorator; parse route strings with Number(), validate bounds, and calculate offset=(page-1)*pageSize.",
    "Use the matching Nest decorator; parse route strings with Number(), validate bounds, and calculate offset=(page-1)*pageSize.",
    "Use the matching Nest decorator; parse route strings with Number(), validate bounds, and calculate offset=(page-1)*pageSize.",
    "Use the matching Nest decorator; parse route strings with Number(), validate bounds, and calculate offset=(page-1)*pageSize."
  ],
  "15": [
    "Move methods into @Injectable() service; inject it in the controller constructor and register both in @Module metadata.",
    "Move methods into @Injectable() service; inject it in the controller constructor and register both in @Module metadata.",
    "Move methods into @Injectable() service; inject it in the controller constructor and register both in @Module metadata."
  ],
  "16": [
    "Start with an array and monotonically increasing id; implement find, push, update by index, and splice; explain data resets on restart.",
    "Start with an array and monotonically increasing id; implement find, push, update by index, and splice; explain data resets on restart.",
    "Start with an array and monotonically increasing id; implement find, push, update by index, and splice; explain data resets on restart."
  ],
  "17": [
    "Define validated DTOs, database entity/repository, and service. Hash passwords, guard private routes, and use one-time reset tokens.",
    "Define validated DTOs, database entity/repository, and service. Hash passwords, guard private routes, and use one-time reset tokens.",
    "Define validated DTOs, database entity/repository, and service. Hash passwords, guard private routes, and use one-time reset tokens."
  ],
  "18": [
    "Write arrange-act-assert tests; isolate the service, mock collaborators, and cover success plus a failure case."
  ],
  "19": [
    "Use create-next-app, inspect the generated files, then edit app/page.tsx. Keep shared UI in components/layout.",
    "Use create-next-app, inspect the generated files, then edit app/page.tsx. Keep shared UI in components/layout.",
    "Use create-next-app, inspect the generated files, then edit app/page.tsx. Keep shared UI in components/layout.",
    "Use create-next-app, inspect the generated files, then edit app/page.tsx. Keep shared UI in components/layout."
  ],
  "20": [
    "Add app/about/page.tsx and app/contact/page.tsx; put shared navigation in app/layout.tsx and use next/link.",
    "Add app/about/page.tsx and app/contact/page.tsx; put shared navigation in app/layout.tsx and use next/link.",
    "Add app/about/page.tsx and app/contact/page.tsx; put shared navigation in app/layout.tsx and use next/link.",
    "Add app/about/page.tsx and app/contact/page.tsx; put shared navigation in app/layout.tsx and use next/link."
  ],
  "21": [
    "Use CSS Modules for component rules, global CSS for reset/tokens, and test narrow screens and keyboard focus.",
    "Use CSS Modules for component rules, global CSS for reset/tokens, and test narrow screens and keyboard focus.",
    "Use CSS Modules for component rules, global CSS for reset/tokens, and test narrow screens and keyboard focus."
  ],
  "22": [
    "Use (groupName) folders for non-URL grouping and [id] for dynamic segments; compute page offset as (page-1)*10.",
    "Use (groupName) folders for non-URL grouping and [id] for dynamic segments; compute page offset as (page-1)*10.",
    "Use (groupName) folders for non-URL grouping and [id] for dynamic segments; compute page offset as (page-1)*10.",
    "Use (groupName) folders for non-URL grouping and [id] for dynamic segments; compute page offset as (page-1)*10.",
    "Use (groupName) folders for non-URL grouping and [id] for dynamic segments; compute page offset as (page-1)*10."
  ],
  "23": [
    "Place route.ts beside the API route and export GET/POST/PATCH/DELETE. For intercepting routes, follow the installed Next version convention.",
    "Place route.ts beside the API route and export GET/POST/PATCH/DELETE. For intercepting routes, follow the installed Next version convention.",
    "Place route.ts beside the API route and export GET/POST/PATCH/DELETE. For intercepting routes, follow the installed Next version convention."
  ],
  "24": [
    "Apply redirects only as a navigation aid; also verify authorization at the protected server action or database query.",
    "Apply redirects only as a navigation aid; also verify authorization at the protected server action or database query.",
    "Apply redirects only as a navigation aid; also verify authorization at the protected server action or database query.",
    "Apply redirects only as a navigation aid; also verify authorization at the protected server action or database query."
  ],
  "25": [
    "Check response.ok, handle loading/empty/error states, use stable keys, and encode ids in request URLs.",
    "Check response.ok, handle loading/empty/error states, use stable keys, and encode ids in request URLs.",
    "Check response.ok, handle loading/empty/error states, use stable keys, and encode ids in request URLs.",
    "Check response.ok, handle loading/empty/error states, use stable keys, and encode ids in request URLs.",
    "Check response.ok, handle loading/empty/error states, use stable keys, and encode ids in request URLs."
  ],
  "26": [
    "Connect only from server modules, parameterize queries, select needed fields, and filter related tasks by user id.",
    "Connect only from server modules, parameterize queries, select needed fields, and filter related tasks by user id.",
    "Connect only from server modules, parameterize queries, select needed fields, and filter related tasks by user id.",
    "Connect only from server modules, parameterize queries, select needed fields, and filter related tasks by user id.",
    "Connect only from server modules, parameterize queries, select needed fields, and filter related tasks by user id."
  ],
  "27": [
    "Define User and Task relation in schema.prisma, migrate/generate, then use findMany/findUnique with where/select.",
    "Define User and Task relation in schema.prisma, migrate/generate, then use findMany/findUnique with where/select.",
    "Define User and Task relation in schema.prisma, migrate/generate, then use findMany/findUnique with where/select."
  ],
  "28": [
    "Put \"use server\" at module/function scope, read FormData, validate on server, authorize, mutate, and return safe feedback.",
    "Put \"use server\" at module/function scope, read FormData, validate on server, authorize, mutate, and return safe feedback.",
    "Put \"use server\" at module/function scope, read FormData, validate on server, authorize, mutate, and return safe feedback.",
    "Put \"use server\" at module/function scope, read FormData, validate on server, authorize, mutate, and return safe feedback."
  ],
  "29": [
    "Put \"use client\" on the smallest interactive component; implement click state with hooks. Delete via an authorized server mutation.",
    "Put \"use client\" on the smallest interactive component; implement click state with hooks. Delete via an authorized server mutation.",
    "Put \"use client\" on the smallest interactive component; implement click state with hooks. Delete via an authorized server mutation.",
    "Put \"use client\" on the smallest interactive component; implement click state with hooks. Delete via an authorized server mutation."
  ],
  "30": [
    "Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.",
    "Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.",
    "Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.",
    "Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.",
    "Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.",
    "Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.",
    "Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright.",
    "Validate before writes, use Prisma create/update, then test logic with unit tests and user journeys with Playwright."
  ]
};
