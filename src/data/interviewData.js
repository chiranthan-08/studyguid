export const HR_QUESTIONS = [
  {
    q: '1. Tell me about yourself.',
    explanation: 'This is your 60–90 second professional pitch—not a life story. Structure it using Present → Past → Future.',
    example: '"I am a final-year B.E. Information Science student with a strong foundation in Java, Python, and full-stack web development using React and Node.js. Recently, I built an AI-powered Event Management Platform with role-based access and real-time attendance tracking. I am excited to join a collaborative engineering team where I can build scalable products and grow into a reliable full-stack developer."',
    tips: ['Keep it under 90 seconds.', 'Highlight 2–3 relevant technical skills and 1 flagship project.', 'End with why you are excited about this role.'],
  },
  {
    q: '2. What are your strengths and weaknesses?',
    explanation: 'Recruiters look for self-awareness and honesty. Pair a real strength with proof, and a genuine (non-fatal) weakness with the steps you take to improve it.',
    example: 'Strength: "Structured problem-solving—when debugging complex React or API issues, I isolate logs systematically." Weakness: "I sometimes spend extra time polishing minor UI details early, so I now use time-boxed checklists to prioritize core functionality first."',
    tips: ['Never say "I have no weaknesses" or disguise arrogance as a weakness.', 'Back up your strength with a real example from a project or hackathon.'],
  },
  {
    q: '3. Why should we hire you?',
    explanation: 'Connect your core skills, adaptability, and execution track record directly to what the company needs in a fresher.',
    example: '"Beyond strong CS fundamentals in DSA, OOP, and DBMS, I have hands-on experience shipping full-stack applications end-to-end. I learn new tools quickly—recently integrating cloud and AI workflows into my projects—and bring strong teamwork from coordinating hackathons and club events."',
    tips: ['Focus on value you can add quickly.', 'Mention both technical readiness and attitude/reliability.'],
  },
  {
    q: '4. Why do you want to join our company?',
    explanation: 'Shows whether you actually researched the company or simply mass-applied.',
    example: '"I admire your engineering focus on scalable cloud platforms and the structured mentorship you offer early-career engineers. Your recent work in enterprise AI aligns closely with my academic projects and career interests."',
    tips: ['Mention 1 specific product, tech stack, or company value.', 'Align your growth goals with their mission.'],
  },
  {
    q: '5. Where do you see yourself in five years?',
    explanation: 'Evaluates ambition, stability, and realism. Companies want people who plan to grow with them.',
    example: '"In the first two years, I aim to master your codebase, production best practices, and system reliability. Within five years, I see myself growing into a Senior Software Engineer mentoring junior developers and leading key module architectures."',
    tips: ['Show commitment to continuous technical mastery.', 'Avoid saying "running my own competing company" or "leaving in 6 months for another degree".'],
  },
  {
    q: '6. What are your salary expectations?',
    explanation: 'For freshers, companies usually have fixed compensation bands. Show flexibility and focus on learning and market standards.',
    example: '"As a fresher, my primary priority is learning and contributing meaningfully to the team. I am comfortable with your standard company compensation package aligned with my skills and role."',
    tips: ['Research typical fresher bands for the role beforehand.', 'Stay polite and flexible unless a specific number is explicitly requested.'],
  },
  {
    q: '7. What are your career goals?',
    explanation: 'Demonstrate clarity about both short-term execution and long-term engineering impact.',
    example: '"My short-term goal is to contribute effectively in a software engineering role while strengthening my cloud and backend architecture skills. Long-term, I want to design resilient systems that solve real-world problems at scale."',
    tips: ['Keep short-term and long-term goals connected.', 'Tie them to software engineering growth.'],
  },
  {
    q: '8. Tell me about your teamwork and leadership experience.',
    explanation: 'Use the STAR method (Situation, Task, Action, Result) to describe how you collaborated or led during a hackathon, club, or academic project.',
    example: '"During a 30-hour hackathon, our 4-member team struggled with API integration delays. I divided tasks by strengths—two on UI, one on database schema, and myself bridging REST endpoints—and scheduled 2-hour syncs. We shipped a working prototype on time and presented smoothly."',
    tips: ['Give credit to teammates—great leaders listen and unblock others.', 'Highlight conflict resolution or clear communication.'],
  },
  {
    q: '9. How do you handle pressure and tight deadlines?',
    explanation: 'Recruiters want calm prioritization rather than panic.',
    example: '"Under tight deadlines—like final-year project submissions or hackathons—I break the work into must-have vs nice-to-have tasks, tackle blockers early, and track progress with a checklist so nothing critical slips."',
    tips: ['Give a real example of meeting a deadline calmly.', 'Mention prioritization, communication, and steady focus.'],
  },
  {
    q: '10. Are you comfortable with relocation and shift flexibility?',
    explanation: 'A practical logistics check. Be honest and professional.',
    example: '"Yes, I am completely open to relocating to any project location and adapting to rotational or business-aligned shifts as required by the team."',
    tips: ['Answer clearly and concisely.', 'If you have genuine constraints, communicate them respectfully early on.'],
  },
];

export const TECH_TOPICS = [
  {
    title: '1. Programming Fundamentals',
    concept: 'Covers variables, data types, operators, control flow (if/else, loops), functions, recursion, memory stack vs heap, and clean modular syntax.',
    example: 'Choosing `for` loops for known bounds vs `while` loops for condition-driven iteration, and passing primitives by value vs object references.',
    questions: ['Difference between compiler and interpreter?', 'What is recursion and what causes StackOverflowError?', 'Call by value vs call by reference?'],
  },
  {
    title: '2. Object-Oriented Programming (OOP)',
    concept: 'Organizes software around objects combining data (attributes) and behavior (methods) through Abstraction, Encapsulation, Inheritance, and Polymorphism.',
    example: 'A `Vehicle` base class extended by `ElectricCar`, hiding battery internals (Encapsulation) and overriding `refuel()` (Polymorphism).',
    questions: ['Explain the 4 pillars of OOP with real-world examples.', 'Difference between abstraction and encapsulation?', 'Composition vs Inheritance?'],
  },
  {
    title: '3. Data Structures & Algorithms (DSA)',
    concept: 'Arrays, Linked Lists, Stacks, Queues, HashMaps, Trees, Graphs, and algorithmic paradigms (Sorting, Searching, Two Pointers, Recursion, DP) analyzed using Big-O notation.',
    example: 'Using a HashMap to check two-sum pairs in O(n) time instead of a nested O(n²) loop.',
    questions: ['Array vs Linked List tradeoffs?', 'How does HashMap achieve O(1) average lookup?', 'BFS vs DFS and when to use each?'],
  },
  {
    title: '4. Database Management Systems (DBMS)',
    concept: 'Structured storage, ER modeling, keys, normalization, SQL querying, indexing, and ACID transaction guarantees (Atomicity, Consistency, Isolation, Durability).',
    example: 'Preventing duplicate student records by separating `Students` and `Enrollments` tables linked by a Foreign Key.',
    questions: ['What are ACID properties?', 'SQL vs NoSQL—when do you choose MongoDB over MySQL?', 'Explain 1NF, 2NF, and 3NF.'],
  },
  {
    title: '5. Operating Systems (OS)',
    concept: 'Manages processes, threads, CPU scheduling, synchronization (mutex/semaphore), deadlocks, and virtual memory paging.',
    example: 'A web server spawning lightweight threads sharing memory instead of heavy separate OS processes.',
    questions: ['Process vs Thread?', 'What are the 4 conditions for Deadlock?', 'What is Virtual Memory and Paging?'],
  },
  {
    title: '6. Computer Networks (CN)',
    concept: 'OSI and TCP/IP layers, IP addressing, DNS resolution, TCP reliability vs UDP speed, HTTP/HTTPS, and REST communication.',
    example: 'DNS resolves `github.com` to an IP address, TCP completes a 3-way handshake, TLS encrypts the channel, and HTTP `GET` fetches the page.',
    questions: ['TCP vs UDP differences and real-world uses?', 'What happens when you enter a URL in your browser?', 'HTTP vs HTTPS?'],
  },
  {
    title: '7. Software Engineering',
    concept: 'SDLC models (Agile, Scrum, Waterfall), requirement analysis, modular architecture, unit/integration testing, CI/CD, and version control.',
    example: 'Breaking a 2-month college project into 1-week Agile sprints with Git feature branches and pull-request reviews.',
    questions: ['Agile vs Waterfall?', 'Unit testing vs Integration testing?', 'What makes code maintainable?'],
  },
  {
    title: '8. Web Development',
    concept: 'Frontend (HTML5, CSS3, JavaScript, React.js), Backend (Node.js, Express, REST APIs, authentication/JWT), and CORS/state management.',
    example: 'React frontend sending a `POST /api/login` JSON request to an Express API which verifies hashed passwords in MongoDB.',
    questions: ['What is the Virtual DOM in React?', 'GET vs POST vs PUT vs PATCH?', 'How does JWT authentication work?'],
  },
  {
    title: '9. Cloud Computing',
    concept: 'On-demand compute, storage, and networking over the Internet across IaaS (EC2), PaaS (Elastic Beanstalk), and SaaS, plus serverless and containers (Docker).',
    example: 'Hosting static React builds on cloud object storage/CDN while running backend APIs in auto-scaling Docker containers.',
    questions: ['IaaS vs PaaS vs SaaS with examples?', 'Vertical vs Horizontal scaling?', 'What is Docker and why use containers?'],
  },
  {
    title: '10. Artificial Intelligence & Machine Learning',
    concept: 'Supervised, unsupervised, and generative AI systems—training vs inference, feature engineering, overfitting, evaluation metrics, and LLM prompting/RAG.',
    example: 'Splitting data 80/20 into train/test sets so a spam classifier generalizes to unseen emails rather than memorizing training rows.',
    questions: ['Difference between AI, ML, and Deep Learning?', 'What is overfitting and how do you prevent it?', 'Precision vs Recall?'],
  },
];

export const JAVA_QUESTIONS = [
  {
    title: '1. What is Java?',
    explanation: 'Java is a high-level, class-based, strongly typed, object-oriented programming language designed around "Write Once, Run Anywhere" (WORA).',
    example: 'Compiled into platform-neutral bytecode (`.class`), which runs on any OS with a JVM.',
    question: 'Why is Java not considered 100% pure object-oriented? (Because it supports primitive types like `int`, `boolean`, `double`.)',
  },
  {
    title: '2. Features of Java',
    explanation: 'Simple, Object-Oriented, Platform Independent, Secure, Robust (strong memory management & exception handling), Portable, Multithreaded, and High Performance (JIT compiler).',
    example: 'Automatic Garbage Collection prevents manual memory leaks common in C/C++.',
    question: 'What makes Java "Robust" and "Secure"?',
  },
  {
    title: '3. Platform Independence',
    explanation: '`javac` compiles `.java` source into `.class` bytecode rather than OS-specific machine code. Each OS uses its own JVM to translate bytecode into native instructions.',
    example: 'Compile `App.java` on Windows, copy `App.class` to Linux, and run `java App` seamlessly.',
    question: 'Is the JVM itself platform independent? (No—JVM implementations are OS-specific, while bytecode is platform independent.)',
  },
  {
    title: '4. JVM, JRE, and JDK',
    explanation: 'JVM (Java Virtual Machine) executes bytecode. JRE = JVM + runtime libraries needed to run Java apps. JDK = JRE + compiler (`javac`), debugger, and dev tools.',
    example: 'End users only need JRE to run apps; developers install the JDK to compile and build.',
    question: 'Can you compile Java code with only a JRE installed?',
  },
  {
    title: '5. OOP Principles in Java',
    explanation: 'Java builds software around 4 core pillars: Encapsulation, Inheritance, Polymorphism, and Abstraction.',
    example: 'Designing a `PaymentProcessor` interface implemented by `UpiPayment` and `CardPayment`.',
    question: 'How does Java achieve runtime polymorphism?',
  },
  {
    title: '6. Classes and Objects',
    explanation: 'A Class is a blueprint (fields + methods); an Object is a runtime instance created in Heap memory using `new`.',
    example: '`Student s1 = new Student("Asha", 8.9);` creates an object `s1` from class `Student`.',
    question: 'Where are object references and actual objects stored in Java memory?',
  },
  {
    title: '7. Inheritance',
    explanation: 'Allows a subclass (`extends`) to reuse fields and methods of a superclass. Java supports single, multilevel, and hierarchical inheritance for classes, and multiple inheritance via interfaces.',
    example: '`class Manager extends Employee { ... }` inherits `name` and `calculateSalary()`.',
    question: 'Why does Java not support multiple inheritance with classes? (To avoid the Diamond Problem ambiguity.)',
  },
  {
    title: '8. Polymorphism',
    explanation: '"Many forms": Compile-time polymorphism (Method Overloading) and Runtime polymorphism (Method Overriding via parent reference).',
    example: '`Shape s = new Circle(); s.draw();` calls `Circle`’s `draw()` at runtime.',
    question: 'Can static methods be overridden in Java? (No, they are hidden, not overridden.)',
  },
  {
    title: '9. Abstraction',
    explanation: 'Hiding internal implementation details while exposing essential behavior using `abstract` classes (0–100% abstraction) and `interface`s.',
    example: 'Calling `list.sort()` without needing to manage the internal TimSort implementation.',
    question: 'Difference between an `abstract` class and an `interface` in modern Java?',
  },
  {
    title: '10. Encapsulation',
    explanation: 'Wrapping data (`private` fields) and validated access (`public` getters/setters) inside a single class unit.',
    example: '`private double balance;` modified only via `deposit(amount)` which rejects negative amounts.',
    question: 'Why make fields `private` instead of `public`?',
  },
  {
    title: '11. Exception Handling',
    explanation: 'Handles runtime errors gracefully using `try`, `catch`, `finally`, `throw`, and `throws`. Distinguishes Checked exceptions (`IOException`) from Unchecked (`NullPointerException`).',
    example: 'Closing database connections safely inside a `finally` block or try-with-resources.',
    question: 'Difference between `final`, `finally`, and `finalize()`?',
  },
  {
    title: '12. Multithreading',
    explanation: 'Concurrent execution of two or more threads inside a program (`extends Thread` or `implements Runnable`) for better CPU utilization.',
    example: 'Handling multiple simultaneous HTTP client requests or background file downloads.',
    question: 'Why is `implements Runnable` preferred over `extends Thread`?',
  },
  {
    title: '13. Java Collections Framework',
    explanation: 'Unified interfaces and classes for storing groups of objects: `List` (`ArrayList`, `LinkedList`), `Set` (`HashSet`, `TreeSet`), `Map` (`HashMap`, `TreeMap`), and `Queue`.',
    example: 'Using `HashSet` to eliminate duplicates or `HashMap<String, Integer>` for frequency counts.',
    question: 'Difference between `ArrayList` and `LinkedList`, and `HashMap` vs `Hashtable`?',
  },
  {
    title: '14. Java 8 Features',
    explanation: 'Introduced Lambda expressions, Stream API (`filter`, `map`, `collect`), Functional Interfaces, `Optional` (avoiding nulls), and `default`/`static` methods in interfaces.',
    example: '`names.stream().filter(n -> n.startsWith("A")).toList();`',
    question: 'What is a Functional Interface and how does `Optional` help?',
  },
  {
    title: '15. Method Overloading vs Overriding',
    explanation: 'Overloading: same method name, different parameter list in the same class (compile-time). Overriding: same signature in subclass redefining parent behavior (runtime).',
    example: '`add(int a, int b)` vs `add(double a, double b)` is overloading; `@Override void speak()` in `Dog` is overriding.',
    question: 'Can you overload a method by changing only its return type? (No.)',
  },
];

export const PYTHON_QUESTIONS = [
  {
    title: '1. Python Basics',
    explanation: 'Interpreted, dynamically typed, high-level language known for indentation-based blocks and rapid readability.',
    code: `name = "Chiranthan"\ncgpa = 7.87\nprint(f"{name} - CGPA: {cgpa}")`,
    question: 'What does dynamically typed mean? (Variable types are checked at runtime, not declared upfront.)',
  },
  {
    title: '2. Data Types',
    explanation: 'Core built-in types: `int`, `float`, `str`, `bool`, `NoneType`, plus container types. Strings and numbers are immutable.',
    code: `x = 10          # int\ny = 3.14        # float\nok = True       # bool\nnote = None     # NoneType`,
    question: 'Difference between `is` (identity/memory address) and `==` (value equality)?',
  },
  {
    title: '3. Lists, Tuples, Sets, and Dictionaries',
    explanation: 'List `[1, 2]`: ordered, mutable. Tuple `(1, 2)`: ordered, immutable. Set `{1, 2}`: unordered, unique items. Dict `{"a": 1}`: key-value mapping.',
    code: `nums = [1, 2, 2, 3]\nunique = set(nums)          # {1, 2, 3}\ncoords = (12.97, 77.59)     # tuple\nstudent = {"branch": "ISE", "sem": 7}`,
    question: 'Why can a tuple be a dictionary key while a list cannot? (Tuples of immutables are hashable.)',
  },
  {
    title: '4. Functions',
    explanation: 'Defined with `def`, supporting default arguments, `*args` (variable positional), `**kwargs` (variable keyword), and inline `lambda` functions.',
    code: `def greet(name, role="Student"):\n    return f"Hello {name} ({role})"\n\nsquare = lambda n: n * n`,
    question: 'Explain `*args` and `**kwargs` with an example.',
  },
  {
    title: '5. OOP in Python',
    explanation: 'Supports classes, `__init__` constructors, `self` instance reference, inheritance, and magic/dunder methods (`__str__`, `__len__`).',
    code: `class Project:\n    def __init__(self, title):\n        self.title = title\n    def summary(self):\n        return f"Project: {self.title}"`,
    question: 'What is `self` in Python class methods?',
  },
  {
    title: '6. Exception Handling',
    explanation: 'Uses `try`, `except`, `else` (runs if no exception), and `finally` (always runs) to prevent crashes.',
    code: `try:\n    val = int(input_str)\nexcept ValueError:\n    print("Please enter a valid integer")\nfinally:\n    print("Validation complete")`,
    question: 'When does the `else` block in a Python `try/except` execute?',
  },
  {
    title: '7. File Handling',
    explanation: 'Use `with open(path, mode)` context manager so files close automatically even if an error occurs.',
    code: `with open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("Learn. Build. Grow.")\n\nwith open("notes.txt", "r", encoding="utf-8") as f:\n    print(f.read())`,
    question: 'Why is `with open(...)` preferred over manual `open()` and `close()`?',
  },
  {
    title: '8. Basic Coding Programs (Pythonic Patterns)',
    explanation: 'Use comprehensions, `enumerate()`, `zip()`, and slicing cleanly during interviews.',
    code: `# Even squares from 1 to 10\neven_sq = [x*x for x in range(1, 11) if x % 2 == 0]\n# Word frequency counter\nwords = ["ai", "web", "ai"]\nfreq = {w: words.count(w) for w in set(words)}`,
    question: 'How do list comprehensions compare to `for` loops in readability and speed?',
  },
];

export const CODING_PROBLEMS = [
  {
    title: '1. Reverse a String',
    approach: 'Use two pointers swapping characters from both ends in O(n) time (or Python slice `[::-1]`).',
    complexity: 'Time: O(n) | Space: O(n)',
    code: `def reverse_string(s: str) -> str:\n    chars = list(s)\n    left, right = 0, len(chars) - 1\n    while left < right:\n        chars[left], chars[right] = chars[right], chars[left]\n        left += 1\n        right -= 1\n    return "".join(chars)\n\nprint(reverse_string("handbook"))  # koobdnah`,
  },
  {
    title: '2. Palindrome Check (String & Number)',
    approach: 'Compare characters from outer edges inward while ignoring non-alphanumeric characters if needed.',
    complexity: 'Time: O(n) | Space: O(1) extra',
    code: `def is_palindrome(s: str) -> bool:\n    l, r = 0, len(s) - 1\n    while l < r:\n        if s[l] != s[r]:\n            return False\n        l += 1\n        r -= 1\n    return True\n\nprint(is_palindrome("madam"))  # True`,
  },
  {
    title: '3. Fibonacci Series',
    approach: 'Iteratively maintain the previous two terms `a, b` so you avoid exponential recursion overhead.',
    complexity: 'Time: O(n) | Space: O(1)',
    code: `def fibonacci(n: int):\n    a, b = 0, 1\n    seq = []\n    for _ in range(n):\n        seq.append(a)\n        a, b = b, a + b\n    return seq\n\nprint(fibonacci(7))  # [0, 1, 1, 2, 3, 5, 8]`,
  },
  {
    title: '4. Factorial of a Number',
    approach: 'Multiply integers from `2` up to `n` iteratively (or base-case recursion for `n <= 1`).',
    complexity: 'Time: O(n) | Space: O(1)',
    code: `def factorial(n: int) -> int:\n    res = 1\n    for i in range(2, n + 1):\n        res *= i\n    return res\n\nprint(factorial(5))  # 120`,
  },
  {
    title: '5. Prime Number Check',
    approach: 'Check divisibility only up to √n (`i * i <= n`), because any composite factor pair has one factor ≤ √n.',
    complexity: 'Time: O(√n) | Space: O(1)',
    code: `def is_prime(n: int) -> bool:\n    if n < 2:\n        return False\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return False\n        i += 1\n    return True\n\nprint(is_prime(29))  # True`,
  },
  {
    title: '6. Armstrong Number',
    approach: 'An n-digit number equals the sum of its digits each raised to the power n (e.g., 153 = 1³ + 5³ + 3³).',
    complexity: 'Time: O(d) digits | Space: O(1)',
    code: `def is_armstrong(num: int) -> bool:\n    digits = str(num)\n    power = len(digits)\n    return sum(int(d) ** power for d in digits) == num\n\nprint(is_armstrong(153))  # True`,
  },
  {
    title: '7. Find the Largest (and Second Largest) Number in an Array',
    approach: 'Track `first` and `second` maximums in a single pass without sorting.',
    complexity: 'Time: O(n) | Space: O(1)',
    code: `def largest_two(arr):\n    first = second = float("-inf")\n    for x in arr:\n        if x > first:\n            second = first\n            first = x\n        elif first > x > second:\n            second = x\n    return first, second\n\nprint(largest_two([12, 35, 1, 10, 34]))  # (35, 34)`,
  },
  {
    title: '8. Remove Duplicates from an Array (Preserving Order)',
    approach: 'Track seen elements in a `set` for O(1) lookups while appending unseen items to the result.',
    complexity: 'Time: O(n) | Space: O(n)',
    code: `def remove_duplicates(arr):\n    seen = set()\n    result = []\n    for x in arr:\n        if x not in seen:\n            seen.add(x)\n            result.append(x)\n    return result\n\nprint(remove_duplicates([4, 2, 4, 1, 2, 3]))  # [4, 2, 1, 3]`,
  },
  {
    title: '9. Sorting (Merge Sort / Bubble Sort Concept)',
    approach: 'Understand O(n²) simple sorts (Bubble/Insertion) and O(n log n) divide-and-conquer Merge Sort.',
    complexity: 'Merge Sort Time: O(n log n) | Space: O(n)',
    code: `def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    merged, i, j = [], 0, 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            merged.append(left[i]); i += 1\n        else:\n            merged.append(right[j]); j += 1\n    return merged + left[i:] + right[j:]`,
  },
  {
    title: '10. Searching (Binary Search on Sorted Array)',
    approach: 'Repeatedly halve the search space by comparing the middle element with the target.',
    complexity: 'Time: O(log n) | Space: O(1)',
    code: `def binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = low + (high - low) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1`,
  },
  {
    title: '11. Classic Array Problem: Two Sum',
    approach: 'Store `value -> index` in a dictionary; for each element, check if `target - value` was already seen.',
    complexity: 'Time: O(n) | Space: O(n)',
    code: `def two_sum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        need = target - num\n        if need in seen:\n            return [seen[need], i]\n        seen[num] = i\n    return []`,
  },
];

export const SQL_DBMS_TOPICS = [
  {
    title: '1. SQL Basics',
    explanation: 'SQL (Structured Query Language) communicates with relational databases across DDL (`CREATE`, `ALTER`), DML (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), and DCL (`GRANT`, `REVOKE`).',
    code: `SELECT name, cgpa FROM students WHERE cgpa >= 7.5 ORDER BY cgpa DESC;`,
  },
  {
    title: '2. Primary Key & Foreign Key',
    explanation: 'Primary Key uniquely identifies each row (`NOT NULL` + `UNIQUE`). Foreign Key links a column in one table to the Primary Key of another to enforce referential integrity.',
    code: `CREATE TABLE projects (\n  project_id INT PRIMARY KEY,\n  student_id INT,\n  title VARCHAR(120),\n  FOREIGN KEY (student_id) REFERENCES students(id)\n);`,
  },
  {
    title: '3. SQL Joins',
    explanation: 'Combine rows from multiple tables: `INNER JOIN` (matching rows only), `LEFT JOIN` (all left + matching right), `RIGHT JOIN`, and `FULL OUTER JOIN`.',
    code: `SELECT s.name, p.title\nFROM students s\nLEFT JOIN projects p ON s.id = p.student_id;`,
  },
  {
    title: '4. Normalization',
    explanation: 'Organizes tables to eliminate redundancy and update anomalies: 1NF (atomic values), 2NF (no partial dependency), 3NF (no transitive dependency), BCNF (every determinant is a candidate key).',
    code: `-- Separate Department details into a Departments table\n-- instead of repeating Dept_Head on every Student row.`,
  },
  {
    title: '5. CRUD Operations',
    explanation: 'Create (`INSERT`), Read (`SELECT`), Update (`UPDATE`), and Delete (`DELETE`)—the four fundamental operations of any persistent application.',
    code: `INSERT INTO students (id, name, cgpa) VALUES (101, 'Aarav', 8.4);\nUPDATE students SET cgpa = 8.6 WHERE id = 101;\nDELETE FROM students WHERE id = 101;`,
  },
  {
    title: '6. Top SQL Interview Queries',
    explanation: 'Practice aggregate functions (`COUNT`, `AVG`, `MAX`), `GROUP BY` + `HAVING`, and finding Nth highest values.',
    code: `-- Second highest salary\nSELECT MAX(salary) AS second_highest\nFROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);\n\n-- Students per branch having count > 5\nSELECT branch, COUNT(*) AS total\nFROM students\nGROUP BY branch\nHAVING COUNT(*) > 5;`,
  },
];

export const PROJECT_EXPLANATION_GUIDE = [
  { step: '1. Project Title', guide: 'State a clear, descriptive title immediately.', example: '"AI-Powered Event Management Platform"' },
  { step: '2. Problem Statement', guide: 'Explain the pain point in 1–2 crisp sentences before jumping to tech.', example: '"Campus event organizers struggled with manual registrations, fragmented attendance logs, and finding nearby venues."' },
  { step: '3. Technologies Used', guide: 'Group your stack logically (Frontend, Backend, Database, Cloud/AI).', example: '"React.js, Node.js, Express.js, MongoDB, Geolocation API, and Role-Based JWT Auth."' },
  { step: '4. Architecture', guide: 'Describe how data flows from client UI → API routes → auth middleware → database.', example: '"RESTful 3-tier architecture with role-protected Express endpoints and MongoDB schemas for Users, Events, and Attendance."' },
  { step: '5. Features', guide: 'List 3–4 core user-facing capabilities clearly.', example: '"AI-assisted event planning, real-time attendance tracking, geolocation venue discovery, and 3-role access control."' },
  { step: '6. Your Contribution', guide: 'Always clarify what YOU built personally—even in a team project.', example: '"I designed the MongoDB schema, built the role-based auth middleware, and implemented the real-time attendance dashboard."' },
  { step: '7. Challenges & Solutions', guide: 'Interviewers love hearing one tough bug and how you fixed it.', example: '"Managing concurrent attendance scans without duplicate entries—solved using compound unique indexes and idempotent API checks."' },
  { step: '8. Future Improvements', guide: 'Show product vision and scalability awareness.', example: '"Adding automated QR certificate generation, Redis caching for peak registration traffic, and mobile push alerts."' },
];
