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
    "Create one route per HTTP method and return a small JSON object that identifies the method. Send each request with a REST client and compare the response status and body.",
    "Declare /student/:id, read req.params.id, convert it to a number, and return 400 when it is not a valid integer. Try /student/101 and /student/abc.",
    "Declare /course/:code/:semester and read both values from req.params. Convert semester to a number and return both fields in JSON.",
    "Read req.query.name and req.query.city from /search?name=Maanas&city=Rajkot. Remember that query values arrive as strings and may be absent.",
    "Convert n to a positive integer, generate values from 1 through n, and keep only values whose remainder after division by 2 is 1. Try n=10 and n=1.",
    "Parse start and end, reject non-integers or start greater than end, then filter the inclusive range for odd values.",
    "Use a fixed sample array. Validate page and limit, calculate start=(page-1)*limit, and return slice(start,start+limit) with page metadata.",
    "Read category from the path and minPrice, maxPrice, inStock, and search from req.query. Convert numeric/boolean values, then filter in stages and test a product that matches all conditions."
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
    "Read the submitted username and password, compare them with the lab demo credentials, and sign a token containing the username. Keep the signing secret in an environment variable; return only the token in the response.",
    "Add middleware that reads the Authorization header, checks the Bearer prefix, verifies the token, and attaches the decoded user to the request. Test /profile with no header, a damaged token, and a valid token."
  ],
  "13": [
    "Generate or create a StudentsController, add @Controller('students'), then add a GET handler that returns a short greeting. Run the app and request /students to confirm the route is mounted.",
    "Add separate GET, POST, PATCH, and DELETE handlers. Read ids with @Param(), request bodies with @Body(), convert and validate ids, and return the service result with the matching status code.",
    "Create one controller per resource such as students, faculty, and products. Give each its own route prefix, then register all controllers in the app module and check that their paths do not collide."
  ],
  "14": [
    "Add an @All('methods') handler and inspect req.method. Return the method name so you can call the endpoint with GET, POST, PUT, PATCH, and DELETE and see each request reach the same route.",
    "Use @HttpCode(202) above a POST handler, send a request, and inspect the response status. Compare it with Nest's default POST status to see why the decorator matters.",
    "Add @Redirect('/home', 302) to a route and follow it in a browser. Use the response headers to confirm the Location and status.",
    "Add @Header('Cache-Control', 'no-store') to a handler and inspect the response headers in a REST client or browser network panel.",
    "Create a wildcard route after the specific routes, request two different matching paths, and verify both are handled by the wildcard. Keep a not-found fallback last.",
    "Define a route such as @Get(':id'), receive the value with @Param('id'), convert it to a number, and return 400 for non-numeric input.",
    "Read start and end from route params, validate that both are integers and start is not greater than end, then generate and filter the inclusive number range.",
    "Read page and pageSize, require positive integers, cap pageSize, and calculate offset=(page-1)*pageSize. Check page 1 and 2 against the same sample list."
  ],
  "15": [
    "Move the array and findAll/findOne/create/update/remove methods into an @Injectable() StudentService. Return a predictable not-found result when an id is absent.",
    "Inject StudentService through the StudentController constructor. Keep the controller responsible for HTTP input/output and delegate each operation to the matching service method.",
    "Create StudentModule with the controller and service in its metadata, then import StudentModule in AppModule. Start the app and call the student routes to check the provider is available."
  ],
  "16": [
    "Generate the Student resource and inspect the controller, service, module, and DTO files. Implement a typed array and nextId in the service, then add list/detail/create/update/delete methods.",
    "Wire GET, POST, PATCH, and DELETE routes to the service. Test create then list, read the new id, update it, delete it, and request it again to confirm not-found behavior.",
    "Repeat the same service pattern for Faculty and Product, using a separate array and id counter per resource. Explain that this storage disappears when the process restarts."
  ],
  "17": [
    "Create the MySQL database and student table, configure the Nest TypeORM connection from environment variables, and define the Student entity. Implement list/detail/create/update/delete and test each route against a real row.",
    "Validate registration input, hash the password before insert, and compare the hash at login. Sign a token only after successful verification and protect private routes with an auth guard.",
    "Generate a random, short-lived reset token, store only its hash and expiry, and send the token through the reset flow. On use, verify expiry, update the password hash, and invalidate the token."
  ],
  "18": [
    "Write an arrange-act-assert test for one service method: create the test module or service, call the method, and assert the returned value. Add a second test for an unknown id or invalid input, mock database collaborators, then run the Jest command and inspect failures."
  ],
  "19": [
    "Run create-next-app with the lab project name, choose the App Router options, enter the new folder, and start the dev server. Confirm the starter page loads before editing it.",
    "Inspect app/, public/, package.json, and next.config.ts. Identify which files define routes, shared markup, styles, assets, scripts, and framework configuration.",
    "Replace the default export in app/page.tsx with a HomePage component that returns a main element and the required heading. Save and confirm the browser refreshes.",
    "Trace a request to / through app/page.tsx and app/layout.tsx. Identify where global CSS is imported and how a file placed in public/ is addressed."
  ],
  "20": [
    "Create app/about/page.tsx and app/contact/page.tsx; export one page component from each. Visit /, /about, and /contact directly to verify the folder-to-URL mapping.",
    "Put the shared html/body shell and navigation in app/layout.tsx. Keep page-specific content in page.tsx files so all three routes use the same layout.",
    "Add the Bootstrap stylesheet using the method supported by the project, then build a responsive navbar and content grid. Check the console and a narrow viewport for CSS or layout problems.",
    "Use next/link for links between the three local routes. Click each link and use the back button to verify navigation works without hard-coded file paths."
  ],
  "21": [
    "Put shared reset and color variables in globals.css, then import the file from the root layout. Move page-specific rules into page.module.css and use the generated class names on elements.",
    "Select one static template, identify its header/content/footer regions, and convert each region to JSX. Replace repeated content with data-driven components and translate class names into valid JSX attributes.",
    "Convert the remaining two templates using reusable components where their structure repeats. Add responsive rules, then check at desktop and mobile widths and tab through links and buttons."
  ],
  "22": [
    "Place login pages in app/(auth) and admin pages in app/(admin). Parenthesized names organize code but do not appear in the URL; add a page.tsx in each route group and verify the public paths.",
    "Create separate layouts inside the auth, admin, and client route groups. Add a page under each group and compare which layout wraps each page.",
    "Create app/students/[id]/page.tsx. Read the id from params according to the installed Next.js version, then show a matching record or a not-found state.",
    "Read start/end from the dynamic route, validate integers and range order, and generate only the values requested. Try a valid range and reversed bounds.",
    "Use a ten-record sample array, parse the page number, calculate start=(page-1)*10, and render that slice with previous/next links and a clear empty final page."
  ],
  "23": [
    "Create the photos list and dynamic detail page, then add the intercepting route in the correct parallel/intercepting folder. Open a photo from the list to see the modal, then load the detail URL directly to confirm the full page appears.",
    "Add app/api/hello/route.ts and export GET and POST functions. Return Response.json() from each; send a POST body and inspect the JSON and status.",
    "Keep sample students in one module, implement GET/POST on /api/students and GET/PUT/DELETE on /api/students/[id], and validate the id. Test create, list, update, detail, and delete in that order."
  ],
  "24": [
    "When /items has no pageNo, clone the URL, set pageNo=0, and redirect. When it is already present, continue without redirecting to avoid a loop.",
    "Check for the token on dashboard requests and redirect missing-token requests to /login. Also check authentication inside the data operation that returns protected content.",
    "For the lab's expired-token case, issue a replacement cookie with an expiry and httpOnly flag. Test valid, expired, and missing tokens and confirm only the intended case refreshes.",
    "Add the requested images, redirects, and headers options in next.config.ts. Restart the dev server after config changes and inspect the redirect target and response headers."
  ],
  "25": [
    "Add a server-side function that fetches the resource collection, checks response.ok, and returns parsed JSON. Render a loading/error state and a helpful empty state before mapping records.",
    "Fetch one record using its id from the route, encode the id in the URL, and show a not-found result when the API returns no record.",
    "Build a list page with stable keys and links to each dynamic detail path. Click a row, then use browser back to confirm the list remains usable.",
    "Add separate resource choices for the three API types in this practical. Keep the base URL and response mapping explicit so a failure in one API is easy to locate.",
    "Repeat the same list/detail pattern for each supported resource. Use fallback data only when configured, and show which source supplied the displayed result."
  ],
  "26": [
    "Create the MySQL schema and credentials, put connection settings in a server-only environment file, then implement the /api/mysql route. Query with placeholders and return a small result set.",
    "Create the PostgreSQL client using server-side environment values and implement /api/postgres. Return a consistent JSON shape and report a useful error when the connection is unavailable.",
    "Connect to MongoDB from a server module, select a database and collection, and implement /api/mongodb. Confirm credentials never appear in a client component or browser bundle.",
    "Build getAll, getByID, and search functions for students. Parameterize the id/search values, handle missing rows, and test an existing id, an unknown id, and an empty search.",
    "Use the schema's user-task relationship to fetch tasks for a user id. Verify a user sees only their records and select only fields the page needs."
  ],
  "27": [
    "Run Prisma init, set DATABASE_URL in .env, define the User and Task models plus their relation, then push/migrate and generate the client. Check that the generated types reflect your schema.",
    "Try findMany, findUnique, create, update, and delete using a disposable record. Inspect the where clause and returned data after each operation.",
    "Write list/detail/search/task-by-user functions with where and select clauses. Test missing ids and search terms, and confirm task results are scoped to the requested user."
  ],
  "28": [
    "Define an async function with the use server directive, connect it to a form action, and log the submitted FormData on the server. Submit once and inspect the server terminal rather than the browser console.",
    "Read each expected field with formData.get(), convert values deliberately, and return or render a safe result. Try a missing field to see what FormData returns.",
    "Move the server function to app/actions.ts and import it into the form. Keep the directive at the top of the module and avoid passing database clients to the browser.",
    "Validate required fields and format before writing. Return field-specific feedback for invalid input, then test one invalid submission and one valid submission."
  ],
  "29": [
    "Add use client at the top of the smallest component that needs state, create a count with useState, and update it from a button click. Keep static page content server-rendered.",
    "Build calculator inputs as controlled state, convert text to numbers, and calculate only when both inputs are valid. Try zero and invalid input as well as ordinary numbers.",
    "Represent the snake and food as coordinates in state, update position on a timer or key press, and detect wall/body collisions. Start with a small grid before adding score and restart behavior.",
    "Create a server-side delete handler that checks the caller's authorization, deletes by id, and returns a clear status. From the UI, show confirmation, handle failure, and refresh the list only after success."
  ],
  "30": [
    "Validate the registration fields on the server, check for an existing account, hash the password, and create the user with Prisma. Return safe feedback without exposing the password or hash.",
    "Read the task fields, trim and validate them, associate the new task with the authenticated user's id, and call prisma.task.create. Check the saved task appears only for that user.",
    "Require the current password, verify it against the stored hash, validate the new password, hash it, and update the user. Test both a wrong current password and a successful change.",
    "Load the task by id and owner, validate editable fields, and call prisma.task.update with only allowed fields. Confirm another user's task cannot be changed.",
    "Extract a pure helper, arrange sample input, call it, and assert the output with Vitest. Add a boundary or invalid-input case so the test covers behavior beyond the happy path.",
    "Configure Jest for the project, isolate the unit under test, mock external dependencies, and assert one success and one failure case. Keep the test database separate from real data.",
    "Write a Playwright test that opens the app, follows the real user flow, submits valid data, and checks the resulting page. Add an invalid submission assertion and use stable accessible selectors.",
    "Create a registration test report that records pass/fail results, a short description, and a timestamp. Run the suite and verify the report updates when a test fails."
  ]
};
