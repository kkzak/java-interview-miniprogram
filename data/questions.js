// Java面试题库 - 严格按照初/中/高三难度划分
// 适用对象：具备Java基础、曾转行现希望重返技术岗位的中高级工程师
// 最后更新：2026-05-01，总计65道题

const questions = [
  // ==================== 初级题目（10道） ====================
  {
    id: 'basic-001',
    level: 'beginner',
    category: 'Java基础',
    title: 'JDK 和 JRE 有什么区别？',
    content: 'JDK（Java Development Kit）和 JRE（Java Runtime Environment）有什么区别？请详细说明。',
    answer: '**JDK（Java Development Kit）**\n- Java 开发工具包\n- 包含 JRE + 开发工具（javac、java、jar 等）\n- 用于开发 Java 应用程序\n\n**JRE（Java Runtime Environment）**\n- Java 运行时环境\n- 包含 JVM + 核心类库\n- 仅用于运行 Java 程序\n\n**关系**：JDK 包含 JRE，JRE 是 JDK 的一部分。',
    difficulty: 1
  },
  {
    id: 'basic-002',
    level: 'beginner',
    category: 'Java基础',
    title: '== 和 equals 的区别',
    content: '在 Java 中，== 和 equals 方法有什么区别？',
    answer: '**== 操作符**\n- 比较的是变量的引用地址（内存地址）\n- 对于基本类型，比较的是值\n- 对于引用类型，比较的是内存地址\n\n**equals 方法**\n- 是 Object 类的方法，默认实现与 == 相同\n- 可以被重写来实现自定义的比较逻辑\n- String 类重写了 equals，比较的是字符串内容\n\n**示例**：\n```java\nString s1 = new String("hello");\nString s2 = new String("hello");\ns1 == s2  // false，引用不同\ns1.equals(s2) // true，内容相同\n```',
    difficulty: 1
  },
  {
    id: 'basic-003',
    level: 'beginner',
    category: '集合框架',
    title: 'ArrayList 和 LinkedList 的区别',
    content: 'ArrayList 和 LinkedList 有什么区别？分别在什么场景下使用？',
    answer: '**ArrayList**\n- 基于动态数组实现\n- 随机访问效率高 O(1)\n- 插入/删除效率低（需要移动元素）O(n)\n- 适合频繁随机访问的场景\n\n**LinkedList**\n- 基于双向链表实现\n- 随机访问效率低 O(n)\n- 插入/删除效率高 O(1)（已知位置）\n- 适合频繁插入/删除的场景\n\n**选择建议**：\n- 需要随机访问 → ArrayList\n- 需要频繁增删 → LinkedList',
    difficulty: 1
  },
  {
    id: 'basic-004',
    level: 'beginner',
    category: 'Java基础',
    title: 'String、StringBuilder、StringBuffer 的区别',
    content: 'String、StringBuilder、StringBuffer 三者有什么区别？分别在什么场景下使用？',
    answer: '**String**\n- 不可变字符序列，每次操作生成新对象\n- 线程安全（不可变本身就是安全的）\n- 适合少量字符串操作\n\n**StringBuilder**\n- 可变字符序列，非线程安全\n- 性能最高\n- 适合单线程下大量字符串拼接\n\n**StringBuffer**\n- 可变字符序列，线程安全（方法加了 synchronized）\n- 性能略低于 StringBuilder\n- 适合多线程下字符串拼接\n\n**示例**：\n```java\nString s = "hello";\ns += " world"; // 生成新对象\n\nStringBuilder sb = new StringBuilder("hello");\nsb.append(" world"); // 原地修改\n```',
    difficulty: 1
  },
  {
    id: 'basic-005',
    level: 'beginner',
    category: 'Java基础',
    title: 'Java 中的基本数据类型有哪些？',
    content: 'Java 有哪些基本数据类型？各占多少字节？',
    answer: '**Java 8种基本数据类型**：\n\n| 类型 | 字节数 | 范围 |\n|------|--------|------|\n| byte | 1 | -128 ~ 127 |\n| short | 2 | -32768 ~ 32767 |\n| int | 4 | 约 ±21亿 |\n| long | 8 | 约 ±922亿亿 |\n| float | 4 | 单精度浮点 |\n| double | 8 | 双精度浮点 |\n| char | 2 | Unicode 字符 |\n| boolean | ~ | true / false |\n\n**注意**：\n- 基本类型有默认值，引用类型默认为 null\n- 包装类（Integer、Long等）可以为 null\n- 自动装箱/拆箱有性能开销',
    difficulty: 1
  },
  {
    id: 'basic-006',
    level: 'beginner',
    category: 'Java基础',
    title: 'final、finally、finalize 的区别',
    content: 'final、finally、finalize 三个关键字分别是什么？有什么区别？',
    answer: '**final** — 修饰符\n- 修饰类：不能被继承\n- 修饰方法：不能被重写\n- 修饰变量：常量，只能赋值一次\n\n**finally** — 异常处理\n- try-catch-finally 中的 finally 块\n- 无论是否发生异常都会执行\n- 用于资源释放（关闭流、连接等）\n- JVM 退出或线程被杀时不执行\n\n**finalize** — Object 方法\n- 垃圾回收前调用一次\n- 不保证一定被调用\n- Java 9+ 已标记为废弃\n\n**示例**：\n```java\npublic final class Constants {\n    public static final int MAX = 100;\n}\n\ntry {\n    // 业务逻辑\n} finally {\n    // 一定执行\n}\n```',
    difficulty: 1
  },
  {
    id: 'basic-007',
    level: 'beginner',
    category: 'Java基础',
    title: 'Java 中接口和抽象类有什么区别？',
    content: '接口（interface）和抽象类（abstract class）有什么区别？',
    answer: '**接口（interface）**\n- 可以多实现（implements）\n- Java 8+ 支持默认方法和静态方法\n- 成员变量默认 public static final\n- 方法默认 public abstract\n- 不能有构造方法\n\n**抽象类（abstract class）**\n- 只能单继承（extends）\n- 可以有普通方法和抽象方法\n- 可以有成员变量（各种修饰符）\n- 可以有构造方法\n- 可以有静态方法和 final 方法\n\n**选择建议**：\n- 定义规范/契约 → 接口\n- 复用代码/共享状态 → 抽象类\n- Java 8+ 接口越来越强大，很多场景可以替代抽象类',
    difficulty: 1
  },
  {
    id: 'basic-008',
    level: 'beginner',
    category: 'Java基础',
    title: 'Java 中异常体系是怎样的？',
    content: '请描述 Java 异常体系的层次结构，以及 checked 和 unchecked 异常的区别。',
    answer: '**异常体系层次**：\n```\nThrowable\n├── Error（系统级错误，不应捕获）\n│   ├── OutOfMemoryError\n│   └── StackOverflowError\n└── Exception（程序级异常）\n    ├── IOException（checked）\n    ├── SQLException（checked）\n    └── RuntimeException（unchecked）\n        ├── NullPointerException\n        ├── IllegalArgumentException\n        └── IndexOutOfBoundsException\n```\n\n**Checked 异常**：\n- 编译期检查，必须处理（try-catch 或 throws）\n- 如 IOException、SQLException\n\n**Unchecked 异常**：\n- 运行时异常，编译期不强制处理\n- 如 NullPointerException、ClassCastException\n\n**最佳实践**：\n- 不要用异常控制业务流程\n- 尽量捕获具体异常，不要捕获 Exception\n- finally 中释放资源，或使用 try-with-resources',
    difficulty: 1
  },
  {
    id: 'basic-009',
    level: 'beginner',
    category: 'Java基础',
    title: 'Java 中 this 和 super 关键字',
    content: 'this 和 super 关键字分别有什么用途？',
    answer: '**this 关键字**：\n- 引用当前对象\n- this.属性：区分成员变量和局部变量\n- this()：调用本类的其他构造方法（必须在第一行）\n- this 作为参数传递\n\n**super 关键字**：\n- 引用父类\n- super.属性：访问父类成员变量（被隐藏时）\n- super.方法()：调用父类方法（被重写时）\n- super()：调用父类构造方法（必须在第一行）\n\n**示例**：\n```java\npublic class Dog extends Animal {\n    private String name;\n    public Dog(String name) {\n        super(); // 调用父类构造\n        this.name = name; // 区分成员变量\n    }\n    @Override\n    public void speak() {\n        super.speak(); // 调用父类方法\n        System.out.println("Wang!");\n    }\n}\n```',
    difficulty: 1
  },
  {
    id: 'basic-010',
    level: 'beginner',
    category: 'Java基础',
    title: 'Java 中方法的参数传递是值传递还是引用传递？',
    content: 'Java 中方法参数传递是值传递还是引用传递？请举例说明。',
    answer: '**Java 只有值传递！**\n\n**基本类型**：传递值的副本\n```java\nvoid change(int a) { a = 10; }\nint x = 5;\nchange(x);\nSystem.out.println(x); // 仍然是 5\n```\n\n**引用类型**：传递引用地址的副本\n```java\nvoid change(Person p) { p.name = "Bob"; }\nPerson p = new Person("Alice");\nchange(p);\nSystem.out.println(p.name); // 变成 Bob\n```\n\n**为什么引用类型能修改对象？**\n- 传递的是引用地址的副本\n- 副本指向同一个堆中的对象\n- 所以可以修改对象属性\n\n**不能做的事**：\n```java\nvoid reassign(Person p) {\n    p = new Person("Bob"); // 只改变了副本指向\n}\n// 原引用不受影响\n```',
    difficulty: 1
  },

  // ==================== 初级-集合框架（5道） ====================
  {
    id: 'col-001',
    level: 'beginner',
    category: '集合框架',
    title: 'HashMap 的底层实现原理',
    content: 'HashMap 是怎么实现的？put 和 get 操作的流程是什么？',
    answer: '**底层数据结构**：\n- JDK 7：数组 + 链表\n- JDK 8+：数组 + 链表 + 红黑树\n\n**put 流程**：\n1. 计算 key 的 hash 值\n2. 通过 (n-1) & hash 定位桶位置\n3. 桶为空直接放入\n4. 桶不为空：遍历链表/红黑树\n   - key 相同则覆盖\n   - key 不同则追加到尾部\n5. 链表长度 >= 8 且数组 >= 64 时转红黑树\n6. 超过阈值 capacity * 0.75 时扩容\n\n**get 流程**：\n1. 计算 hash 定位桶\n2. 遍历链表/红黑树查找 key\n3. 找到返回 value，找不到返回 null\n\n**为什么用红黑树**：\n- 链表过长时查询 O(n)，红黑树 O(log n)\n- 提升极端情况下的性能',
    difficulty: 1
  },
  {
    id: 'col-002',
    level: 'beginner',
    category: '集合框架',
    title: 'HashMap 扩容机制',
    content: 'HashMap 是如何扩容的？JDK 7 和 JDK 8 的扩容有什么区别？',
    answer: '**扩容触发条件**：\n- size > capacity * loadFactor（默认 0.75）\n- 初始容量默认 16\n\n**JDK 7 扩容**：\n- 新数组容量 = 旧容量 * 2\n- 重新计算每个元素的桶位置\n- 头插法转移链表 → 多线程下可能死循环\n\n**JDK 8 扩容**：\n- 尾插法转移链表\n- 优化：hash & oldCap == 0 则位置不变，否则 = 原位置 + oldCap\n- 避免了重新计算 hash\n- 多线程下不会死循环（但仍有数据丢失风险）\n\n**为什么负载因子是 0.75**：\n- 太高：冲突概率大，查询效率低\n- 太低：空间浪费\n- 0.75 是时间和空间的折中\n\n**注意**：HashMap 不是线程安全的！',
    difficulty: 1
  },
  {
    id: 'col-003',
    level: 'beginner',
    category: '集合框架',
    title: 'HashSet 的实现原理',
    content: 'HashSet 是怎么保证元素不重复的？底层用了什么数据结构？',
    answer: '**HashSet 底层 = HashMap**\n\n- add(e) 实际调用 map.put(e, PRESENT)\n- PRESENT 是一个空的 Object 常量\n- HashMap 的 key 不允许重复\n\n**去重原理**：\n1. 先计算 hashCode()\n2. hashCode 相同再调用 equals()\n3. 两个都相同才认为是重复元素\n\n**重要结论**：\n- 必须正确重写 hashCode() 和 equals()\n- 只重写一个会导致去重失败\n- 重写规则：equals 相等 → hashCode 必须相同\n\n**示例**：\n```java\npublic class User {\n    private String name;\n    @Override\n    public boolean equals(Object o) {\n        return Objects.equals(name, ((User)o).name);\n    }\n    @Override\n    public int hashCode() {\n        return Objects.hash(name);\n    }\n}\n```',
    difficulty: 1
  },
  {
    id: 'col-004',
    level: 'beginner',
    category: '集合框架',
    title: 'HashMap 和 Hashtable 的区别',
    content: 'HashMap 和 Hashtable 有什么区别？为什么推荐使用 ConcurrentHashMap？',
    answer: '**HashMap vs Hashtable**：\n\n| 维度 | HashMap | Hashtable |\n|------|---------|----------|\n| 线程安全 | 否 | 是（synchronized）|\n| null key | 允许 | 不允许 |\n| null value | 允许 | 不允许 |\n| 性能 | 高 | 低（全表锁）|\n| 迭代器 | fail-fast | fail-safe |\n\n**ConcurrentHashMap（推荐）**：\n- JDK 7：分段锁（Segment），并发度 = Segment 数\n- JDK 8+：CAS + synchronized 锁住链表头节点\n- 细粒度锁，并发性能远优于 Hashtable\n- 不允许 null key 和 null value\n\n**选择建议**：\n- 单线程 → HashMap\n- 多线程 → ConcurrentHashMap\n- 不要用 Hashtable（已过时）',
    difficulty: 1
  },
  {
    id: 'col-005',
    level: 'beginner',
    category: '集合框架',
    title: 'List、Set、Map 的区别和常用实现',
    content: 'List、Set、Map 三大集合接口的区别是什么？各自有哪些常用实现类？',
    answer: '**List（有序可重复）**\n- ArrayList：动态数组，查询快\n- LinkedList：双向链表，增删快\n- Vector：线程安全的 ArrayList（已过时）\n\n**Set（无序不可重复）**\n- HashSet：基于 HashMap，无序\n- LinkedHashSet：插入顺序\n- TreeSet：自然排序 / 自定义排序\n\n**Map（键值对）**\n- HashMap：最常用，无序\n- LinkedHashMap：插入顺序 / LRU\n- TreeMap：按 key 排序\n- ConcurrentHashMap：线程安全\n\n**选择要点**：\n- 需要排序 → TreeMap / TreeSet\n- 需要顺序 → LinkedHashMap / LinkedHashSet\n- 多线程 → ConcurrentHashMap / CopyOnWriteArrayList',
    difficulty: 1
  },

  // ==================== 中级题目（32道） ====================
  {
    id: 'mid-001',
    level: 'intermediate',
    category: '并发编程',
    title: 'synchronized 和 ReentrantLock 的区别',
    content: 'synchronized 和 ReentrantLock 有什么区别？各适用于什么场景？',
    answer: '**synchronized**\n- JVM 内置关键字，自动释放锁\n- 语法简洁，但功能有限\n- 不可中断的获取锁\n- 非公平锁\n\n**ReentrantLock**\n- JDK 提供的显式锁，需手动释放\n- 可中断、可超时\n- 支持公平/非公平锁\n- 支持多条件Condition\n\n**选择建议**：\n- 简单同步 → synchronized\n- 需要高级功能 → ReentrantLock\n\n**示例**：\n```java\nReentrantLock lock = new ReentrantLock();\nlock.lock();\ntry {\n    // 业务逻辑\n} finally {\n    lock.unlock();\n}\n```',
    difficulty: 2
  },
  {
    id: 'mid-002',
    level: 'intermediate',
    category: 'Spring',
    title: 'Spring Bean 的生命周期',
    content: '请描述 Spring Bean 的完整生命周期过程。',
    answer: '**Spring Bean 生命周期**：\n\n1. **实例化** - 调用构造函数创建 Bean 实例\n2. **属性填充** - 注入依赖（@Autowired）\n3. **BeanNameAware** - 设置 Bean 名称\n4. **BeanFactoryAware** - 设置 BeanFactory\n5. **ApplicationContextAware** - 设置 ApplicationContext\n6. **BeanPostProcessor 前置处理**\n7. **InitializingBean** - 初始化逻辑\n8. **init-method** - 自定义初始化方法\n9. **BeanPostProcessor 后置处理**\n10. **Bean 就绪**\n11. **DisposableBean** - 销毁逻辑\n12. **destroy-method** - 自定义销毁方法',
    difficulty: 2
  },
  {
    id: 'mid-003',
    level: 'intermediate',
    category: 'Spring',
    title: 'Spring 循环依赖如何解决？',
    content: 'Spring 是如何解决循环依赖问题的？三级缓存的作用是什么？',
    answer: '**循环依赖**：A 依赖 B，B 依赖 A\n\n**三级缓存机制**：\n\n```java\n// 一级缓存：成熟的 Bean\nsingletonObjects\n// 二级缓存：提前暴露的 Bean（未完成属性填充）\nearlySingletonObjects\n// 三级缓存：Bean 工厂（用于创建代理）\nsingletonFactories\n```\n\n**解决流程**：\n1. A 创建，发现依赖 B，将 A 的工厂放入三级缓存\n2. B 创建，发现依赖 A，从缓存获取半成品 A\n3. B 创建完成，移到二级缓存\n4. A 获取完整 B，完成创建\n\n**构造器注入无法解决循环依赖**，需要使用 @Lazy 或重构代码。',
    difficulty: 2
  },
  {
    id: 'mid-004',
    level: 'intermediate',
    category: '数据库',
    title: 'MySQL 索引失效的场景',
    content: '哪些情况会导致 MySQL 索引失效？请列举常见场景。',
    answer: '**索引失效常见场景**：\n\n1. **使用函数/运算**\n   ```sql\n   SELECT * FROM user WHERE YEAR(birthday) = 2000; -- 失效\n   ```\n\n2. **类型转换**\n   ```sql\n   SELECT * FROM user WHERE age = "25"; -- 字符串转数字\n   ```\n\n3. **模糊查询以通配符开头**\n   ```sql\n   SELECT * FROM user WHERE name LIKE "%张"; -- 失效\n   ```\n\n4. **使用 OR 连接不同字段**\n   ```sql\n   SELECT * FROM user WHERE name = "张三" OR age = 25; -- 部分失效\n   ```\n\n5. **使用 NOT、!=、<>**\n   ```sql\n   SELECT * FROM user WHERE age != 25; -- 失效\n   ```\n\n6. **联合索引不满足最左前缀原则**\n   ```sql\n   -- 索引 (name, age, city)\n   SELECT * FROM user WHERE age = 25; -- 失效\n   ```',
    difficulty: 2
  },
  {
    id: 'mid-005',
    level: 'intermediate',
    category: 'Redis',
    title: 'Redis 穿透、击穿、雪崩',
    content: '请解释 Redis 穿透、击穿、雪崩的概念及解决方案。',
    answer: '**缓存穿透**：查询不存在的数据\n- 解决方案：布隆过滤器、缓存空值、参数校验\n\n**缓存击穿**：热点 key 过期瞬间大量请求\n- 解决方案：互斥锁、永不过期+异步更新\n\n**缓存雪崩**：大量 key 同时过期\n- 解决方案：随机过期时间、分布式锁、高可用架构\n\n**代码示例（互斥锁）**：\n```java\nString value = redis.get(key);\nif (value == null) {\n    String lockKey = "lock:" + key;\n    if (redis.setnx(lockKey, "1", 10)) {\n        value = db.get(key);\n        redis.setex(key, 3600, value);\n        redis.del(lockKey);\n    } else {\n        Thread.sleep(50);\n        return redis.get(key);\n    }\n}\n```',
    difficulty: 2
  },
  {
    id: 'mid-006',
    level: 'intermediate',
    category: 'JVM',
    title: 'JVM 内存区域划分',
    content: '请描述 JVM 运行时数据区的划分及其作用。',
    answer: '**JVM 运行时数据区**：\n\n**线程私有**：\n- **程序计数器**：记录字节码行号，支持分支、循环\n- **虚拟机栈**：方法调用栈帧，存储局部变量\n- **本地方法栈**：native 方法调用\n\n**线程共享**：\n- **堆（Heap）**：对象实例、数组，GC 主要区域\n- **方法区（MetaSpace）**：类信息、常量、静态变量\n\n**直接内存**：NIO 使用，不属于 JVM 运行时数据区\n\n**内存溢出场景**：\n- 堆：OutOfMemoryError\n- 栈：StackOverflowError / OutOfMemoryError\n- 方法区：OutOfMemoryError（MetaSpace）',
    difficulty: 2
  },

  // ==================== 中级-并发编程 ====================
  {
    id: 'mid-007',
    level: 'intermediate',
    category: '并发编程',
    title: 'volatile 关键字的作用',
    content: 'volatile 关键字有什么作用？能保证原子性吗？',
    answer: '**volatile 两大作用**：\n\n**1. 可见性**\n- 修改后立即刷新到主内存\n- 其他线程读取时从主内存获取\n- 解决变量修改后其他线程看不到的问题\n\n**2. 禁止指令重排序**\n- 插入内存屏障\n- 保证有序性\n\n**不能保证原子性**：\n```java\nvolatile int count = 0;\ncount++; // 不是原子操作！\n// 等价于 temp = count; temp++; count = temp;\n```\n\n**适用场景**：\n- 状态标记位（boolean flag）\n- 单次写入的配置值\n- DCL 双重检查锁的单例模式\n\n**不适用场景**：\n- 计数器（i++）\n- 需要原子性的复合操作',
    difficulty: 2
  },
  {
    id: 'mid-008',
    level: 'intermediate',
    category: '并发编程',
    title: '线程池核心参数与执行流程',
    content: 'ThreadPoolExecutor 的核心参数有哪些？任务提交后的执行流程是什么？',
    answer: '**7个核心参数**：\n```java\npublic ThreadPoolExecutor(\n    int corePoolSize,    // 核心线程数\n    int maxPoolSize,     // 最大线程数\n    long keepAliveTime,  // 非核心线程空闲存活时间\n    TimeUnit unit,       // 时间单位\n    BlockingQueue workQueue, // 任务队列\n    ThreadFactory factory,   // 线程工厂\n    RejectedExecutionHandler handler // 拒绝策略\n)\n```\n\n**执行流程**：\n1. 线程数 < corePoolSize → 创建核心线程\n2. 核心线程满 → 任务放入队列\n3. 队列满 → 创建非核心线程（直到 maxPoolSize）\n4. 达到 maxPoolSize → 执行拒绝策略\n\n**4种拒绝策略**：\n- AbortPolicy（默认）：抛异常\n- CallerRunsPolicy：调用者线程执行\n- DiscardPolicy：静默丢弃\n- DiscardOldestPolicy：丢弃队列最老任务\n\n**最佳实践**：\n- CPU 密集型：corePoolSize = CPU核数 + 1\n- IO 密集型：corePoolSize = CPU核数 * 2',
    difficulty: 2
  },
  {
    id: 'mid-009',
    level: 'intermediate',
    category: '并发编程',
    title: 'AQS 原理详解',
    content: '什么是 AQS？它的核心原理是什么？哪些类基于 AQS 实现？',
    answer: '**AQS（AbstractQueuedSynchronizer）**：\n- JUC 包的核心基础框架\n- 提供了一套模板方法模式\n\n**核心设计**：\n- **state 变量**：用 volatile int 表示同步状态\n- **CLH 队列**：双向 FIFO 等待队列\n- **独占/共享模式**：两种同步方式\n\n**独占模式流程**：\n1. tryAcquire() 尝试获取锁\n2. 成功 → 返回\n3. 失败 → 加入等待队列\n4. 排队中的线程被 unpark → 再次 tryAcquire\n\n**基于 AQS 实现的类**：\n- ReentrantLock（独占）\n- ReentrantReadWriteLock（独占+共享）\n- CountDownLatch（共享）\n- Semaphore（共享）\n- CyclicBarrier（共享）',
    difficulty: 2
  },
  {
    id: 'mid-010',
    level: 'intermediate',
    category: '并发编程',
    title: 'ThreadLocal 原理与内存泄漏',
    content: 'ThreadLocal 的原理是什么？为什么会发生内存泄漏？如何避免？',
    answer: '**ThreadLocal 原理**：\n- 每个线程有自己的 ThreadLocalMap\n- key = ThreadLocal 对象（弱引用）\n- value = 实际存储的值（强引用）\n\n**内存泄漏原因**：\n1. ThreadLocal 对象被回收（弱引用）\n2. key 变成 null，但 value 仍然存在（强引用）\n3. value 无法被 GC 回收\n\n**为什么用弱引用**：\n- 让 ThreadLocal 对象可以被及时回收\n- 如果不用弱引用，ThreadLocal 永远无法回收\n\n**如何避免**：\n```java\nthreadLocal.remove(); // 用完后手动移除！\n```\n\n**使用场景**：\n- 数据库连接管理\n- Session 管理\n- 日期格式化（SimpleDateFormat 线程不安全）\n- 链路追踪 TraceId 传递',
    difficulty: 2
  },
  {
    id: 'mid-011',
    level: 'intermediate',
    category: '并发编程',
    title: 'synchronized 锁升级过程',
    content: 'Java 中 synchronized 锁的升级过程是怎样的？什么是偏向锁、轻量级锁、重量级锁？',
    answer: '**锁升级过程（不可降级）**：\n\n**1. 无锁 → 偏向锁**\n- 对象头记录线程 ID\n- 同一线程再次进入不需要 CAS\n- 适合几乎没有竞争的场景\n\n**2. 偏向锁 → 轻量级锁**\n- 有第二个线程竞争时升级\n- 线程在自己的栈帧中创建 Lock Record\n- CAS 替换对象头的 Mark Word\n- 自旋等待（不阻塞）\n\n**3. 轻量级锁 → 重量级锁**\n- 自旋超过一定次数（自适应自旋）\n- 向操作系统申请互斥量\n- 线程阻塞，涉及用户态/内核态切换\n\n**注意**：JDK 15+ 默认禁用偏向锁（-XX:-UseBiasedLocking）',
    difficulty: 2
  },

  // ==================== 中级-Spring生态 ====================
  {
    id: 'mid-012',
    level: 'intermediate',
    category: 'Spring',
    title: 'Spring IOC 和 AOP 的理解',
    content: '什么是 IOC（控制反转）和 AOP（面向切面编程）？Spring 是如何实现的？',
    answer: '**IOC（控制反转）**\n- 对象创建和管理交给 Spring 容器\n- 降低组件之间的耦合\n- 依赖注入（DI）是实现 IOC 的方式\n\n**AOP（面向切面编程）**\n- 将横切关注点（日志、事务、权限）与业务逻辑分离\n- 不修改源码的情况下增强功能\n\n**Spring AOP 实现方式**：\n- JDK 动态代理：基于接口\n- CGLIB 代理：基于子类继承\n- Spring Boot 默认使用 CGLIB\n\n**AOP 核心概念**：\n- 切面（Aspect）：横切关注点的模块化\n- 切点（Pointcut）：匹配连接点的表达式\n- 通知（Advice）：切点的具体操作\n  - @Before、@After、@Around、@AfterReturning、@AfterThrowing',
    difficulty: 2
  },
  {
    id: 'mid-013',
    level: 'intermediate',
    category: 'Spring',
    title: 'Spring 事务传播机制',
    content: 'Spring 事务的 7 种传播行为分别是什么？常用的是哪几种？',
    answer: '**7种传播行为**：\n\n**REQUIRED（默认）**\n- 有事务加入，没有就新建\n- 最常用的方式\n\n**REQUIRES_NEW**\n- 总是新建事务\n- 外部事务挂起\n- 适用于独立事务（如日志记录）\n\n**NESTED**\n- 嵌套事务（savepoint）\n- 内部回滚不影响外部\n- 外部回滚会传播到内部\n\n**SUPPORTS**\n- 有事务加入，没有就非事务执行\n\n**NOT_SUPPORTED**\n- 非事务执行，挂起当前事务\n\n**MANDATORY**\n- 必须在事务中，否则抛异常\n\n**NEVER**\n- 必须不在事务中，否则抛异常\n\n**常见面试坑**：\n- 同一个类中方法调用不生效（代理失效）\n- @Transactional 加在 private 方法上不生效',
    difficulty: 2
  },
  {
    id: 'mid-014',
    level: 'intermediate',
    category: 'Spring',
    title: 'SpringBoot 自动装配原理',
    content: 'SpringBoot 自动装配（Auto Configuration）的原理是什么？',
    answer: '**核心注解 @SpringBootApplication**：\n```java\n@SpringBootConfiguration  // 配置类\n@EnableAutoConfiguration  // 开启自动装配\n@ComponentScan            // 扫描组件\n```\n\n**自动装配流程**：\n1. @EnableAutoConfiguration 导入 AutoConfigurationImportSelector\n2. 读取 META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports\n3. 加载所有自动配置类\n4. 根据 @Conditional 系列注解过滤\n   - @ConditionalOnClass：类路径存在才生效\n   - @ConditionalOnProperty：配置存在才生效\n   - @ConditionalOnMissingBean：没有 Bean 才生效\n\n**自定义 Starter 步骤**：\n1. 创建 xxx-spring-boot-starter 模块\n2. 编写自动配置类 + @Conditional\n3. 创建 META-INF/... 注册文件\n4. 引入 starter 即可自动生效',
    difficulty: 2
  },
  {
    id: 'mid-015',
    level: 'intermediate',
    category: 'Spring',
    title: '@Transactional 失效的常见场景',
    content: 'Spring @Transactional 注解在哪些场景下会失效？',
    answer: '**@Transactional 失效的常见场景**：\n\n**1. 同类方法调用（最常见）**\n```java\npublic void methodA() {\n    this.methodB(); // 代理失效！\n}\n@Transactional\npublic void methodB() { ... }\n```\n→ 通过 AopContext.currentProxy() 调用\n\n**2. 方法不是 public**\n- @Transactional 只能加在 public 方法上\n- 非 public 方法不报错但事务不生效\n\n**3. 异常被 catch 了**\n```java\n@Transactional\npublic void method() {\n    try {\n        // 业务逻辑\n    } catch (Exception e) {\n        // 吞掉异常，不回滚！\n    }\n}\n```\n\n**4. 抛出非 RuntimeException**\n- 默认只回滚 RuntimeException\n- 需要回滚 checked 异常设置 rollbackFor = Exception.class\n\n**5. 数据库引擎不支持**\n- MyISAM 不支持事务\n- 必须使用 InnoDB',
    difficulty: 2
  },

  // ==================== 中级-数据库 ====================
  {
    id: 'mid-016',
    level: 'intermediate',
    category: '数据库',
    title: 'MySQL 事务隔离级别',
    content: 'MySQL 有哪些事务隔离级别？各自解决什么问题？',
    answer: '**4种隔离级别**：\n\n| 隔离级别 | 脏读 | 不可重复读 | 幻读 |\n|----------|------|-----------|------|\n| READ UNCOMMITTED | 有 | 有 | 有 |\n| READ COMMITTED | 无 | 有 | 有 |\n| REPEATABLE READ | 无 | 无 | 有(InnoDB无) |\n| SERIALIZABLE | 无 | 无 | 无 |\n\n**三个问题**：\n- **脏读**：读到其他事务未提交的数据\n- **不可重复读**：同一事务内两次读取结果不同\n- **幻读**：同一事务内两次范围查询行数不同\n\n**MySQL 默认**：REPEATABLE READ\n\n**InnoDB RR 级别如何解决幻读**：\n- 快照读：MVCC 机制\n- 当前读：Next-Key Lock（记录锁+间隙锁）',
    difficulty: 2
  },
  {
    id: 'mid-017',
    level: 'intermediate',
    category: '数据库',
    title: 'MySQL MVCC 实现原理',
    content: '什么是 MVCC？MySQL InnoDB 是如何实现的？',
    answer: '**MVCC（多版本并发控制）**：\n- 读不加锁，读写不冲突\n- 每行数据有多个版本\n\n**InnoDB 实现三大组件**：\n\n**1. 隐藏列**\n- DB_TRX_ID：最后修改的事务 ID\n- DB_ROLL_PTR：回滚指针，指向 undo log\n- DB_ROW_ID：行 ID（无主键时自动生成）\n\n**2. Undo Log**\n- 记录数据修改前的旧版本\n- 通过 DB_ROLL_PTR 链成版本链\n\n**3. Read View**\n- 事务执行快照读时创建\n- 决定能看到哪个版本的数据\n\n**可见性判断规则**：\n- 创建在 Read View 之前的事务 → 可见\n- 创建在 Read View 之后的事务 → 不可见\n- 活跃事务 → 不可见',
    difficulty: 2
  },
  {
    id: 'mid-018',
    level: 'intermediate',
    category: '数据库',
    title: 'MySQL 锁机制详解',
    content: 'MySQL 有哪些锁？行锁、表锁、间隙锁各有什么特点？',
    answer: '**全局锁**：\n- FTWRL（Flush Tables With Read Lock）\n- 用于全库备份\n\n**表级锁**：\n- 表锁：lock tables ... read/write\n- 元数据锁（MDL）：自动加，防 DDL 冲突\n- 意向锁：快速判断表中是否有行锁\n\n**行级锁（InnoDB 特有）**：\n- **记录锁（Record Lock）**：锁住单行索引记录\n- **间隙锁（Gap Lock）**：锁住范围，不包含记录本身\n- **Next-Key Lock**：记录锁 + 间隙锁（左开右闭）\n- **插入意向锁（Insert Intention Lock）**：特殊间隙锁\n\n**加锁规则**：\n- 唯一索引等值查询：Record Lock\n- 唯一索引范围查询：Next-Key Lock\n- 非唯一索引等值查询：Next-Key Lock\n- 没有索引：表锁（必须加索引！）',
    difficulty: 2
  },
  {
    id: 'mid-019',
    level: 'intermediate',
    category: '数据库',
    title: 'SQL 优化常见手段',
    content: '日常开发中，有哪些常见的 SQL 优化手段？',
    answer: '**SQL 优化手段**：\n\n**1. 索引优化**\n- 给 WHERE、ORDER BY、GROUP BY 字段加索引\n- 利用覆盖索引避免回表\n- 联合索引遵循最左前缀原则\n- 避免索引失效场景\n\n**2. 查询优化**\n- 避免 SELECT *，只查需要的字段\n- 小表驱动大表\n- 避免子查询，改用 JOIN\n- LIMIT 深分页优化：先查 ID 再 JOIN\n\n**3. 写优化**\n- 批量插入代替单条插入\n- 避免大事务，及时提交\n- 减少索引数量（写多读少场景）\n\n**4. EXPLAIN 分析**\n- type：至少达到 range 级别\n- extra：避免 Using filesort、Using temporary\n- rows：预估扫描行数\n- possible_keys vs key：判断是否走了索引',
    difficulty: 2
  },
  {
    id: 'mid-020',
    level: 'intermediate',
    category: '数据库',
    title: '分库分表方案',
    content: '什么情况下需要分库分表？有哪些分片策略？',
    answer: '**何时分库分表**：\n- 单表数据量 > 1000万或 > 5GB\n- 单库 QPS > 2000\n- 单表查询变慢\n\n**垂直拆分**：\n- 垂直分库：按业务拆到不同库\n- 垂直分表：大表拆为多个窄表\n- 优点：结构清晰\n- 缺点：跨库 JOIN 困难\n\n**水平拆分**：\n- 水平分库：相同结构的库按规则拆分\n- 水平分表：相同结构的表按规则拆分\n\n**分片策略**：\n- Hash 取模：user_id % 4\n- 范围：按 ID 区间\n- 一致性 Hash：减少扩容数据迁移\n\n**常用中间件**：\n- ShardingSphere-JDBC（推荐）\n- MyCat\n\n**分布式问题**：\n- 分布式事务、跨库 JOIN、全局 ID、数据迁移',
    difficulty: 2
  },

  // ==================== 中级-Redis ====================
  {
    id: 'mid-021',
    level: 'intermediate',
    category: 'Redis',
    title: 'Redis 常见数据结构及应用场景',
    content: 'Redis 有哪些数据结构？各自适合什么场景？',
    answer: '**5种基础数据结构**：\n\n**String**\n- 场景：缓存、计数器、分布式锁（SETNX）\n- 最大 512MB\n\n**Hash**\n- 场景：用户信息、购物车\n- 优点：部分字段修改不用序列化整个对象\n\n**List**\n- 场景：消息队列、最新列表、朋友圈时间线\n- LPUSH + BRPOP 实现简单队列\n\n**Set**\n- 场景：标签、共同好友、抽奖（SRANDMEMBER）\n- 交集 SINTER、并集 SUNION\n\n**ZSet（有序集合）**\n- 场景：排行榜、延迟队列、范围查询\n- 按分数排序，O(log N) 操作\n\n**高级数据结构**：\n- Bitmap：签到、在线状态\n- HyperLogLog：UV 统计\n- Geo：附近的人\n- Stream：消息流（5.0+）',
    difficulty: 2
  },
  {
    id: 'mid-022',
    level: 'intermediate',
    category: 'Redis',
    title: 'Redis 持久化机制 RDB 和 AOF',
    content: 'Redis 的 RDB 和 AOF 两种持久化方式有什么区别？如何选择？',
    answer: '**RDB（快照）**\n- 定时将内存数据以二进制形式保存到 dump.rdb\n- 优点：文件小、恢复快\n- 缺点：可能会丢失最后一次快照后的数据\n- 配置：save 900 1（900秒内至少1个key变化）\n\n**AOF（追加日志）**\n- 记录每个写操作命令\n- 优点：数据安全性高，最多丢失1秒\n- 缺点：文件大、恢复慢\n- 三种刷盘策略：\n  - always：每条命令都刷（最安全但最慢）\n  - everysec：每秒刷一次（推荐）\n  - no：由操作系统决定\n\n**混合持久化（4.0+，推荐）**：\n- RDB 做基础 + AOF 做增量\n- 兼顾恢复速度和数据安全\n\n**选择建议**：\n- 纯缓存 → 关闭持久化\n- 允许少量丢失 → RDB\n- 数据安全要求高 → AOF 或混合持久化',
    difficulty: 2
  },
  {
    id: 'mid-023',
    level: 'intermediate',
    category: 'Redis',
    title: 'Redis 集群方案',
    content: 'Redis 有哪些集群方案？各自的优缺点是什么？',
    answer: '**1. 主从复制**\n- 读写分离，主写从读\n- 异步复制，可能有延迟\n- 主节点挂了需要手动切换\n\n**2. 哨兵（Sentinel）**\n- 自动监控 + 故障转移\n- 哨兵之间互相监控\n- 自动选主（主观下线 + 客观下线）\n- 缺点：写入仍然是单节点\n\n**3. Redis Cluster（官方集群）**\n- 数据分片：16384个槽位\n- 每个节点负责一部分槽\n- 高可用：每个主节点有从节点\n- 去中心化，节点间 Gossip 通信\n- 缺点：多 key 操作要求 key 在同一槽位\n\n**选择建议**：\n- 数据量小 → 主从 + 哨兵\n- 数据量大 → Redis Cluster',
    difficulty: 2
  },
  {
    id: 'mid-024',
    level: 'intermediate',
    category: 'Redis',
    title: 'Redis 分布式锁的实现',
    content: '如何用 Redis 实现分布式锁？需要注意什么问题？',
    answer: '**基本实现**：\n```java\n// 加锁\nSET lockKey value NX PX 30000\n// NX：不存在才设置\n// PX：过期时间30秒\n\n// 解锁（Lua脚本保证原子性）\nif redis.call("get", KEYS[1]) == ARGV[1] then\n    return redis.call("del", KEYS[1])\nelse\n    return 0\nend\n```\n\n**注意事项**：\n- 必须设置过期时间，防止死锁\n- 解锁时要校验 value（防止释放别人的锁）\n- value 用 UUID + 线程ID\n\n**Redisson 实现**：\n- 看门狗机制自动续期\n- 可重入锁\n- 红锁（RedLock）多节点\n\n**对比 Zookeeper 锁**：\n- Redis：性能高，但主从切换可能丢锁\n- Zookeeper：CP 强一致，性能较低\n\n**选择建议**：\n- 大多数场景 → Redis（Redisson）\n- 强一致性要求 → Zookeeper',
    difficulty: 2
  },
  {
    id: 'mid-025',
    level: 'intermediate',
    category: 'JVM',
    title: 'JVM 垃圾回收算法',
    content: 'JVM 有哪些垃圾回收算法？分别有什么优缺点？',
    answer: '**四种 GC 算法**：\n\n**1. 标记-清除（Mark-Sweep）**\n- 标记存活对象，清除未标记的\n- 缺点：产生内存碎片\n\n**2. 复制算法（Copying）**\n- 将存活对象复制到另一半空间\n- 优点：无碎片，分配快\n- 缺点：空间利用率低（一半浪费）\n- 新生代使用的算法\n\n**3. 标记-整理（Mark-Compact）**\n- 标记后将存活对象向一端移动\n- 优点：无碎片\n- 缺点：移动对象有开销\n- 老年代使用的算法\n\n**4. 分代收集算法**\n- 新生代（存活率低）→ 复制算法\n- 老年代（存活率高）→ 标记-整理\n- 实际 JVM 采用此策略\n\n**新生代分区**：Eden + Survivor0 + Survivor1（8:1:1）',
    difficulty: 2
  },
  {
    id: 'mid-026',
    level: 'intermediate',
    category: 'JVM',
    title: 'JVM 类加载机制与双亲委派',
    content: '什么是双亲委派模型？类加载的过程是什么？',
    answer: '**类加载过程**：\n1. **加载**：读取 class 文件，生成 Class 对象\n2. **链接**\n   - 验证：格式、元数据、字节码\n   - 准备：分配静态变量内存（零值）\n   - 解析：符号引用 → 直接引用\n3. **初始化**：执行 static 代码块和赋值\n\n**双亲委派模型**：\n```\nBootstrap ClassLoader（rt.jar）\n    ↑ 委派\nExtension ClassLoader（ext/*.jar）\n    ↑ 委派\nApplication ClassLoader（classpath）\n    ↑ 委派\nCustom ClassLoader\n```\n\n**委派流程**：\n- 收到加载请求 → 先委派父加载器\n- 父加载器无法加载 → 自己加载\n\n**好处**：\n- 保证类的唯一性（如 String）\n- 防止核心类被篡改\n\n**打破双亲委派**：\n- SPI 机制（JDBC、JNDI）\n- Tomcat 类加载（应用隔离）\n- OSGi 模块化',
    difficulty: 2
  },
  {
    id: 'mid-027',
    level: 'intermediate',
    category: 'JVM',
    title: 'OOM 排查思路',
    content: '线上应用出现 OOM（OutOfMemoryError）如何排查？',
    answer: '**OOM 排查步骤**：\n\n**1. 获取堆 Dump**\n```bash\n# 方式一：自动生成\n-XX:+HeapDumpOnOutOfMemoryError\n-XX:HeapDumpPath=/path/to/dump.hprof\n\n# 方式二：手动触发\njmap -dump:format=b,file=dump.hprof <pid>\n\n# 方式三：JDK 工具\njcmd <pid> GC.heap_dump /path/to/dump.hprof\n```\n\n**2. 分析 Dump 文件**\n- **MAT（Memory Analyzer Tool）**：Eclipse 插件\n  - 查看大对象\n  - 查看支配树（Dominator Tree）\n  - 查看泄漏嫌疑\n- **VisualVM**：JDK 自带\n- **jhat**：简单分析\n\n**3. 常见 OOM 原因**\n- 内存泄漏（对象无法回收）\n- 加载类过多（MetaSpace）\n- 大量线程创建（无法分配栈）\n- 直接内存溢出（NIO）\n\n**4. 常见调优参数**\n```bash\n-Xms4g -Xmx4g            # 堆大小\n-XX:MaxMetaspaceSize=256m # MetaSpace\n-XX:MaxDirectMemorySize=256m # 直接内存\n```',
    difficulty: 2
  },
  {
    id: 'mid-028',
    level: 'intermediate',
    category: 'Spring',
    title: 'Spring MVC 请求处理流程',
    content: '请描述 Spring MVC 处理一个 HTTP 请求的完整流程。',
    answer: '**Spring MVC 请求处理流程**：\n\n1. **客户端发送请求** → DispatcherServlet\n2. **DispatcherServlet** → 调用 HandlerMapping\n3. **HandlerMapping** → 根据 URL 找到 Handler（Controller 方法）\n4. **DispatcherServlet** → 调用 HandlerAdapter\n5. **HandlerAdapter** → 执行 Handler（拦截器前置处理）\n6. **Handler** → 返回 ModelAndView\n7. **DispatcherServlet** → 调用 ViewResolver\n8. **ViewResolver** → 解析视图名 → View 对象\n9. **View** → 渲染模板 + 数据\n10. **DispatcherServlet** → 返回响应（拦截器后置处理）\n\n**前后端分离场景**：\n- Handler 返回 @ResponseBody → JSON\n- 不经过 ViewResolver\n- HttpMessageConverter 序列化\n\n**常用拦截器**：\n- 权限校验、日志记录、跨域处理',
    difficulty: 2
  },
  {
    id: 'mid-029',
    level: 'intermediate',
    category: 'Spring',
    title: '@Autowired 和 @Resource 的区别',
    content: '@Autowired 和 @Resource 有什么区别？分别什么时候用？',
    answer: '**@Autowired（Spring）**\n- 按 byType 注入\n- 类型相同时按 byName\n- required=false 可以不注入\n- 支持构造器、Setter、字段注入\n\n**@Resource（JSR-250）**\n- 默认按 byName 注入\n- name 找不到再按 byType\n- 只能用于字段和 Setter 方法\n\n**区别总结**：\n| 维度 | @Autowired | @Resource |\n|------|-----------|----------|\n| 来源 | Spring | JSR-250（Java标准）|\n| 匹配方式 | 先byType后byName | 先byName后byType |\n| 适用位置 | 构造器/方法/字段 | 方法/字段 |\n\n**推荐做法**：\n- Spring 项目：@Autowired\n- 需要按名称注入：@Resource(name = "xxx")\n- 构造器注入最佳实践：@Autowired 放在构造器上',
    difficulty: 2
  },
  {
    id: 'mid-030',
    level: 'intermediate',
    category: 'Spring',
    title: 'Spring 中的设计模式',
    content: 'Spring 框架中使用了哪些设计模式？请举例说明。',
    answer: '**Spring 中的设计模式**：\n\n**1. 工厂模式**\n- BeanFactory、ApplicationContext\n- 创建和管理 Bean\n\n**2. 单例模式**\n- Bean 默认作用域就是单例\n- Spring 容器管理单例生命周期\n\n**3. 代理模式**\n- AOP 实现（JDK 动态代理、CGLIB）\n- @Transactional 事务代理\n\n**4. 模板方法模式**\n- JdbcTemplate、RestTemplate、RedisTemplate\n- 固定流程 + 自定义回调\n\n**5. 观察者模式**\n- ApplicationEvent + ApplicationListener\n- 事件驱动架构\n\n**6. 适配器模式**\n- HandlerAdapter 适配不同 Handler\n- MVC 中的各种 Adapter\n\n**7. 责任链模式**\n- Filter 链、Interceptor 链\n\n**8. 装饰器模式**\n- BeanWrapper\n- 各种 Wrapper 增强',
    difficulty: 2
  },
  {
    id: 'mid-031',
    level: 'intermediate',
    category: 'Spring',
    title: 'SpringBoot Starter 自定义',
    content: '如何自定义一个 SpringBoot Starter？',
    answer: '**自定义 Starter 步骤**：\n\n**1. 创建两个模块**\n```\nxxx-spring-boot-starter       // 空的 pom，依赖 autoconfigure\nxxx-spring-boot-autoconfigure  // 核心实现\n```\n\n**2. 编写属性类**\n```java\n@ConfigurationProperties(prefix = "my.service")\npublic class MyServiceProperties {\n    private String name;\n    private boolean enabled = true;\n    // getter/setter\n}\n```\n\n**3. 编写自动配置类**\n```java\n@AutoConfiguration\n@EnableConfigurationProperties(MyServiceProperties.class)\n@ConditionalOnClass(MyService.class)\n@ConditionalOnProperty(prefix = "my.service", value = "enabled", matchIfMissing = true)\npublic class MyServiceAutoConfiguration {\n    @Bean\n    @ConditionalOnMissingBean\n    public MyService myService(MyServiceProperties props) {\n        return new MyService(props.getName());\n    }\n}\n```\n\n**4. 注册自动配置**\n- 创建文件：META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports\n- 内容：com.xxx.MyServiceAutoConfiguration\n\n**5. 使用**：引入 starter + 配置 application.yml',
    difficulty: 2
  },
  {
    id: 'mid-032',
    level: 'intermediate',
    category: 'Spring',
    title: 'Spring Security 认证流程',
    content: 'Spring Security 的认证和授权流程是怎样的？',
    answer: '**认证流程**：\n\n1. 请求到达 **UsernamePasswordAuthenticationFilter**\n2. 封装为 **UsernamePasswordAuthenticationToken**（未认证）\n3. 交给 **AuthenticationManager** → **ProviderManager**\n4. 匹配对应的 **AuthenticationProvider**（如 DaoAuthenticationProvider）\n5. 调用 **UserDetailsService.loadUserByUsername()**\n6. 查询数据库返回 **UserDetails**\n7. **PasswordEncoder** 校验密码\n8. 认证成功 → SecurityContext 存储认证信息\n\n**授权流程**：\n- **@PreAuthorize** → 前置授权检查\n- **FilterSecurityInterceptor** → URL 级别权限控制\n- **AccessDecisionManager** → 投票决定是否放行\n\n**核心组件**：\n- UserDetailsService：加载用户\n- UserDetails：用户信息\n- Authentication：认证信息\n- SecurityContext：安全上下文\n- GrantedAuthority：权限信息\n\n**JWT 集成**：\n- 自定义 JwtAuthenticationFilter\n- 实现 UserDetailsService\n- 配置 SecurityFilterChain',
    difficulty: 2
  },

  // ==================== 高级题目（23道） ====================
  {
    id: 'adv-001',
    level: 'advanced',
    category: '微服务',
    title: '分布式 ID 生成方案',
    content: '在分布式系统中，如何生成全局唯一的 ID？请列举常见方案。',
    answer: '**常见分布式 ID 生成方案**：\n\n**1. UUID**\n- 优点：无中心、性能高\n- 缺点：无序、无法趋势递增、字符串存储\n\n**2. 数据库自增**\n- 优点：有序、数字类型\n- 缺点：单点、无法水平扩展\n\n**3. Redis INCR**\n- 优点：性能高、支持集群\n- 缺点：依赖 Redis\n\n**4. 雪花算法（Snowflake）**\n- 优点：趋势递增、性能高\n- 缺点：依赖时钟\n- 结构：时间戳 + 数据中心ID + 机器ID + 序列号\n\n**5. 百度 UidGenerator**\n- 基于 Snowflake 的优化\n- 支持授权专利\n\n**6. 美团 Leaf**\n- 支持号段模式和 Snowflake 模式\n- 可用于实际生产环境',
    difficulty: 3
  },
  {
    id: 'adv-002',
    level: 'advanced',
    category: '微服务',
    title: 'CAP 理论详解',
    content: '什么是 CAP 理论？为什么分布式系统中只能同时满足两个？',
    answer: '**CAP 理论**：\n\n- **C（Consistency）**：一致性，所有节点数据一致\n- **A（Availability）**：可用性，每次请求都能获取响应\n- **P（Partition Tolerance）**：分区容错，网络分区时系统仍可运行\n\n**核心结论**：分布式系统只能同时满足 CAP 中的两个\n\n**实际选择**：\n- **CP 系统**：Redis、HBase、Zookeeper\n- **AP 系统**：Eureka、Cassandra\n\n**为什么不能同时满足**：\n- 网络分区不可避免（P 必须满足）\n- 分区时要在 C 和 A 之间权衡\n- 分区恢复时需要重新满足 C\n\n**BASE 理论**：\n- Basically Available：基本可用\n- Soft state：软状态\n- Eventually consistent：最终一致性',
    difficulty: 3
  },
  {
    id: 'adv-003',
    level: 'advanced',
    category: '微服务',
    title: '如何设计一个高并发系统？',
    content: '请描述设计高并发系统的核心技术要点。',
    answer: '**高并发系统设计要点**：\n\n**1. 架构层面**\n- 分层架构：接入层 → 应用层 → 服务层 → 数据层\n- 微服务化：服务拆分、独立部署\n- 缓存架构：多级缓存、本地缓存 + 分布式缓存\n\n**2. 流量优化**\n- CDN 加速静态资源\n- 限流：令牌桶、滑动窗口\n- 熔断降级：Hystrix、Sentinel\n- 热点数据隔离\n\n**3. 性能优化**\n- 数据库：读写分离、分库分表、索引优化\n- 异步处理：消息队列解耦\n- 批量处理：减少 IO 次数\n- 连接池复用\n\n**4. 可用性保障**\n- 集群部署：多实例、负载均衡\n- 多活架构：同城双活、异地多活\n- 容灾备份：数据定期备份\n\n**5. 监控告警**\n- 全链路监控：Trace、Metric、Log\n- 实时告警：Prometheus + Grafana',
    difficulty: 3
  },
  {
    id: 'adv-004',
    level: 'advanced',
    category: 'JVM',
    title: 'GC 调优实战',
    content: '如何进行 JVM GC 调优？请描述常见的调优策略。',
    answer: '**GC 调优核心目标**：\n- 减少 GC 频率\n- 减少 STW（Stop The World）时间\n- 合理利用内存\n\n**常见调优参数**：\n```bash\n# 堆大小设置\n-Xms4g -Xmx4g\n\n# 新生代/老年代比例\n-XX:NewRatio=2\n\n# G1 收集器\n-XX:+UseG1GC\n-XX:MaxGCPauseMillis=200\n```\n\n**调优步骤**：\n\n1. **分析 GC 日志**\n   - 添加参数：-Xloggc:/path/to/gc.log\n   - 使用 GCViewer 分析\n\n2. **确定问题类型**\n   - Minor GC 频繁 → 新生代太小\n   - Full GC 频繁 → 老年代太小或有内存泄漏\n   - GC 时间过长 → 选择更合适的收集器\n\n3. **常见问题处理**\n   - 对象频繁创建 → 对象池复用\n   - 内存泄漏 → 使用 MAT 分析堆dump\n   - 大对象 → 检查是否进入老年代\n\n**收集器选择建议**：\n- 低延迟要求 → G1 / ZGC\n- 高吞吐 → Parallel GC\n- 简单场景 → CMS',
    difficulty: 3
  },
  {
    id: 'adv-005',
    level: 'advanced',
    category: '分布式',
    title: '分布式事务解决方案',
    content: '请列举常见的分布式事务解决方案及适用场景。',
    answer: '**分布式事务解决方案**：\n\n**1. 2PC（两阶段提交）**\n- 优点：强一致性\n- 缺点：同步阻塞、单点问题\n- 适用：数据库层面\n\n**2. 3PC（三阶段提交）**\n- 改进：增加预提交阶段\n- 缺点：仍然有数据不一致风险\n\n**3. TCC（Try-Confirm-Cancel）**\n- Try：预留资源\n- Confirm：确认执行\n- Cancel：取消回滚\n- 优点：性能较好\n- 缺点：业务侵入性大\n\n**4. 本地消息表**\n- 消息队列 + 本地表\n- 最终一致性\n- 实现简单\n\n**5. Seata AT 模式**\n- 自动补偿\n- 对业务无侵入\n\n**6. Saga 模式**\n- 编排式事务\n- 适合长事务\n\n**选择建议**：\n- 强一致性 → Seata AT / 2PC\n- 性能优先 → TCC / Saga\n- 最终一致 → 本地消息表',
    difficulty: 3
  },
  {
    id: 'adv-006',
    level: 'advanced',
    category: 'Java新特性',
    title: 'Java 17 新特性',
    content: 'Java 17 有哪些重要新特性？ LTS 版本值得关注的改动？',
    answer: '**Java 17（LTS）重要新特性**：\n\n**1. Sealed Classes（密封类）**\n```java\npublic sealed class Shape permits Circle, Square { }\n```\n- 控制类的继承层次\n- 更精确的类型控制\n\n**2. Pattern Matching for switch**\n```java\nString result = switch (obj) {\n    case Integer i -> "Integer: " + i;\n    case String s -> "String: " + s;\n    default -> "Unknown";\n};\n```\n\n**3. Records（预览）**\n```java\npublic record Point(int x, int y) { }\n```\n- 简化数据类定义\n- 自动生成 equals、hashCode、toString\n\n**4. Text Blocks**\n```java\nString json = """\n    {\n        "name": "Java"\n    }\n    """;\n```\n\n**5. 移除废弃的 API**\n- 移除 Applet、AWT Robot 等\n- 简化 JDK\n\n**升级建议**：\n- 新项目直接使用 Java 17\n- 老项目逐步迁移\n- 利用 LTS 版本稳定性',
    difficulty: 3
  },
  {
    id: 'adv-007',
    level: 'advanced',
    category: 'Java新特性',
    title: 'Virtual Thread（虚拟线程）深度解析',
    content: 'Java 21 的虚拟线程有什么特点？如何与现有线程模型共存？',
    answer: '**Virtual Thread（虚拟线程）**\n\n**核心特点**：\n- 轻量级线程，由 JVM 管理\n- 百万级并发不再是梦\n- 不绑定 OS 线程（Carrier Thread）\n\n**原理**：\n- 虚拟线程挂起时不占用 OS 线程\n- 继续运行时重新绑定到 OS 线程\n- 使用 continuations 实现\n\n**使用示例**：\n```java\n// 创建虚拟线程\nThread virtualThread = Thread.ofVirtual().start(() -> {\n    // 业务逻辑\n});\n\n// 或者使用 Executor\ntry (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n    executor.submit(() -> {\n        // 任务逻辑\n    });\n}\n```\n\n**与现有代码兼容**：\n- 同步代码无需修改\n- ThreadLocal 行为一致\n- 线程池概念弱化\n\n**使用建议**：\n- IO 密集型：优先使用\n- CPU 密集型：继续使用平台线程\n- 避免混合使用',
    difficulty: 3
  },

  // ==================== 高级-微服务 ====================
  {
    id: 'adv-008',
    level: 'advanced',
    category: '微服务',
    title: '服务注册与发现原理',
    content: '微服务中服务注册与发现是怎么实现的？Nacos 和 Eureka 有什么区别？',
    answer: '**服务注册与发现**：\n\n**核心流程**：\n1. 服务启动时向注册中心注册（IP + 端口）\n2. 消费方从注册中心获取服务列表\n3. 注册中心定时健康检查\n4. 不健康的服务自动剔除\n\n**Nacos vs Eureka**：\n| 维度 | Nacos | Eureka |\n|------|-------|--------|\n| 一致性 | AP/CP 可切换 | AP |\n| 健康检查 | TCP/HTTP/MySQL | 仅心跳 |\n| 配置中心 | 支持 | 不支持 |\n| 分组/命名空间 | 支持 | 不支持 |\n| 社区 | 阿里（活跃） | Netflix（已停更）|\n\n**Nacos AP 模式**：\n- Distro 协议（类似 Gossip）\n- 每个节点负责部分服务\n- 异步同步数据\n\n**Nacos CP 模式**：\n- Raft 协议\n- 临时实例用 AP，持久实例用 CP',
    difficulty: 3
  },
  {
    id: 'adv-009',
    level: 'advanced',
    category: '微服务',
    title: '服务熔断降级策略',
    content: '什么是熔断和降级？Sentinel 和 Hystrix 有什么区别？',
    answer: '**熔断器模式（断路器）**：\n\n**三个状态**：\n- **Closed（关闭）**：正常放行，统计失败率\n- **Open（打开）**：失败率超阈值，拒绝请求\n- **Half-Open（半开）**：放行少量请求试探\n\n**三种降级策略**：\n1. **熔断降级**：异常比例/异常数触发\n2. **慢调用降级**：响应时间超阈值\n3. **热点参数降级**：特定参数限流\n\n**Sentinel vs Hystrix**：\n| 维度 | Sentinel | Hystrix |\n|------|----------|----------|\n| 隔离策略 | 信号量 | 线程池/信号量 |\n| 熔断策略 | 慢调用/异常比例/异常数 | 异常比例 |\n| 限流 | 支持 | 不支持 |\n| 规则配置 | 动态推送 | 配置文件 |\n| 控制台 | 功能完善 | 基础 |\n| 状态 | 活跃 | 已停更 |\n\n**推荐**：新项目直接用 Sentinel',
    difficulty: 3
  },
  {
    id: 'adv-010',
    level: 'advanced',
    category: '微服务',
    title: '分布式链路追踪原理',
    content: '分布式链路追踪的原理是什么？SkyWalking 和 Zipkin 有什么区别？',
    answer: '**链路追踪核心概念**：\n\n**Trace（链路）**：一次完整请求的调用链\n**Span（跨度）**：链路中的一个调用单元\n**SpanContext**：跨服务传播的上下文\n\n**数据模型**：\n- TraceID：全局唯一，贯穿整条链路\n- SpanID：当前 Span 的唯一标识\n- ParentSpanID：父 Span 的标识\n\n**传播机制**：\n- HTTP Header：X-B3-TraceId、X-B3-SpanId\n- gRPC Metadata\n- 透明传播，业务无感知\n\n**采样策略**：\n- 全量采样：开发/测试环境\n- 概率采样：低流量按百分比\n- 自适应采样：根据流量动态调整\n\n**SkyWalking vs Zipkin**：\n| 维度 | SkyWalking | Zipkin |\n|------|-----------|--------|\n| 存储 | ES/H2 | ES/Cassandra/MySQL |\n| Agent | Java Agent 无侵入 | 需手动埋点 |\n| UI | 功能丰富 | 简洁 |\n| 告警 | 支持 | 不支持 |\n| 生态 | Apache（中国团队） | OpenZipkin |',
    difficulty: 3
  },

  // ==================== 高级-分布式 ====================
  {
    id: 'adv-011',
    level: 'advanced',
    category: '分布式',
    title: '分布式锁对比与选型',
    content: '分布式锁有哪些实现方案？如何选型？',
    answer: '**分布式锁实现方案**：\n\n**1. Redis（Redisson）**\n- 性能高，适合高并发\n- 看门狗自动续期\n- 红锁解决单点问题\n- AP 模型，极端情况可能丢锁\n\n**2. Zookeeper**\n- CP 模型，强一致\n- 临时顺序节点实现公平锁\n- 羊群效应优化\n- 性能不如 Redis\n\n**3. MySQL**\n- 基于行锁或唯一索引\n- 性能最差\n- 适合对性能要求不高的场景\n\n**选型建议**：\n| 场景 | 推荐 |\n|------|------|\n| 高并发、允许极低概率丢锁 | Redis |\n| 强一致性要求 | Zookeeper |\n| 简单场景、已有 MySQL | MySQL |\n\n**注意事项**：\n- 锁续期（看门狗）\n- 锁释放的安全性（防误删）\n- 可重入锁支持\n- 死锁检测',
    difficulty: 3
  },
  {
    id: 'adv-012',
    level: 'advanced',
    category: '分布式',
    title: '分布式一致性协议',
    content: 'Paxos 和 Raft 协议的原理是什么？有什么区别？',
    answer: '**Paxos 协议**：\n- 分布式一致性最经典的理论\n- 角色：Proposer、Acceptor、Learner\n- 两阶段：Prepare → Accept\n- 难以理解和实现\n\n**Raft 协议**（更易实现）：\n- 三种角色：Leader、Follower、Candidate\n\n**选举过程**：\n1. Follower 超时未收到心跳 → 变 Candidate\n2. Candidate 请求投票\n3. 获得多数票 → 成为 Leader\n\n**日志复制**：\n1. 客户端发送请求到 Leader\n2. Leader 追加到本地日志\n3. 并发复制到 Follower\n4. 多数确认后提交\n5. 通知 Follower 提交\n\n**安全性保证**：\n- Election Safety：每次选举最多一个 Leader\n- Leader Completeness：已提交的日志不会丢失\n- Log Matching：相同索引的日志内容相同\n\n**Paxos vs Raft**：\n- Paxos：理论完备，实现复杂\n- Raft：工程导向，易理解和实现\n- Nacos、etcd 等使用 Raft',
    difficulty: 3
  },
  {
    id: 'adv-013',
    level: 'advanced',
    category: '分布式',
    title: '分布式限流方案',
    content: '分布式限流有哪些算法？如何实现？',
    answer: '**常见限流算法**：\n\n**1. 固定窗口**\n- 每分钟100次，到0点重置\n- 缺点：临界点流量突增（0:59 100次 + 1:01 100次）\n\n**2. 滑动窗口**\n- 将窗口分成更小的时间片\n- 解决固定窗口的临界问题\n- Sentinel 默认使用此算法\n\n**3. 漏桶算法**\n- 请求进入桶中，以固定速率流出\n- 匀速处理，不能应对突发流量\n\n**4. 令牌桶算法**\n- 以固定速率生成令牌放入桶中\n- 请求需要获取令牌\n- 允许一定程度的突发流量\n- Guava RateLimiter 使用此算法\n\n**分布式实现**：\n- Redis + Lua 脚本（原子性）\n- Sentinel（规则推送）\n- Gateway（网关层限流）\n\n**限流维度**：\n- IP 限流、用户限流、接口限流、总限流',
    difficulty: 3
  },
  {
    id: 'adv-014',
    level: 'advanced',
    category: '分布式',
    title: '消息队列选型与对比',
    content: 'Kafka、RocketMQ、RabbitMQ 有什么区别？如何选型？',
    answer: '**三大 MQ 对比**：\n\n| 维度 | Kafka | RocketMQ | RabbitMQ |\n|------|-------|----------|----------|\n| 吞吐量 | 百万级 | 十万级 | 万级 |\n| 延迟 | ms级 | ms级 | us级 |\n| 持久化 | 磁盘 | 磁盘 | 内存/磁盘 |\n| 消费模式 | 拉取 | 推/拉 | 推送 |\n| 事务消息 | 支持 | 支持 | 不支持 |\n| 延迟消息 | 不支持 | 支持 | 支持 |\n| 消息回溯 | 支持 | 支持 | 不支持 |\n| 适用场景 | 大数据/日志 | 电商/金融 | 中小项目 |\n\n**Kafka**：\n- 高吞吐、分布式的流处理\n- 适合日志收集、大数据管道\n- 单机百万级 TPS\n\n**RocketMQ**：\n- 阿里开源，电商场景打磨\n- 支持事务消息、顺序消息、延迟消息\n- 适合金融、电商\n\n**RabbitMQ**：\n- Erlang 实现，高可靠\n- 支持复杂路由\n- 社区活跃，插件丰富\n\n**选型建议**：\n- 大数据/日志 → Kafka\n- 业务消息/电商 → RocketMQ\n- 中小项目/复杂路由 → RabbitMQ',
    difficulty: 3
  },

  // ==================== 高级-Java新特性 ====================
  {
    id: 'adv-015',
    level: 'advanced',
    category: 'Java新特性',
    title: 'Java Record 详解',
    content: 'Java Record 是什么？解决了什么问题？有哪些限制？',
    answer: '**Record（记录类）**：\n- Java 14 预览，Java 16 正式发布\n- 不可变数据的载体类\n- 语法糖，编译后生成普通类\n\n**使用示例**：\n```java\n// 定义\npublic record User(String name, int age) {\n    // 可以添加紧凑构造器\n    public User {\n        if (age < 0) throw new IllegalArgumentException();\n    }\n    // 可以添加额外方法和静态方法\n    public String greeting() {\n        return "Hello, " + name;\n    }\n}\n\n// 使用\nUser user = new User("Alice", 25);\nuser.name(); // getter\nuser.age();  // getter\nuser.toString(); // 自动生成\nuser.equals(other); // 自动生成\nuser.hashCode(); // 自动生成\n```\n\n**自动生成内容**：\n- final 私有字段\n- public 访问方法（不是 getXxx）\n- 全参构造器\n- equals、hashCode、toString\n\n**限制**：\n- 不能继承其他类（隐式继承 Record）\n- 字段必须是 final\n- 不能声明可变实例字段\n\n**适用场景**：DTO、VO、配置类',
    difficulty: 3
  },
  {
    id: 'adv-016',
    level: 'advanced',
    category: 'Java新特性',
    title: 'Java Pattern Matching 详解',
    content: 'Java 的模式匹配（Pattern Matching）有哪些特性？instanceof 模式匹配怎么用？',
    answer: '**模式匹配在 Java 中的演进**：\n\n**1. instanceof 模式匹配（Java 16）**\n```java\n// 旧写法\nif (obj instanceof String) {\n    String s = (String) obj;\n    System.out.println(s.length());\n}\n\n// 新写法\nif (obj instanceof String s) {\n    System.out.println(s.length());\n}\n```\n\n**2. Switch 模式匹配（Java 21）**\n```java\nstatic String formatter(Object obj) {\n    return switch (obj) {\n        case Integer i -> String.format("int %d", i);\n        case Long l -> String.format("long %d", l);\n        case Double d -> String.format("double %f", d);\n        case String s -> String.format("String %s", s);\n        case int[] arr -> "Array of " + arr.length;\n        case null -> "null";\n        default -> "Unknown";\n    };\n}\n```\n\n**3. Record 解构（Java 21 预览）**\n```java\nif (obj instanceof Point(int x, int y)) {\n    System.out.println(x + ", " + y);\n}\n```\n\n**优势**：\n- 减少强制类型转换\n- 代码更简洁安全\n- 编译器自动检查穷举',
    difficulty: 3
  },
  {
    id: 'adv-017',
    level: 'advanced',
    category: 'Java新特性',
    title: 'Java Foreign Function & Memory API',
    content: 'Java 的 FFM（Foreign Function & Memory）API 是什么？解决了什么问题？',
    answer: '**FFM API（Foreign Function & Memory API）**：\n- Java 22 正式发布（JEP 454）\n- 替代 JNI，更安全高效地调用本地代码\n\n**解决的问题**：\n- JNI 复杂、容易出错、性能差\n- JVM 崩溃风险高\n- 没有安全访问堆外内存的方式\n\n**核心能力**：\n\n**1. 调用本地函数**\n```java\nLinker linker = Linker.nativeLinker();\nSymbolLookup stdlib = linker.defaultLookup();\nMethodHandle strlen = linker.downcallHandle(\n    stdlib.lookup("strlen").orElseThrow(),\n    FunctionDescriptor.of(ValueLayout.JAVA_LONG, ValueLayout.ADDRESS)\n);\nlong len = strlen.invokeExact(strSegment);\n```\n\n**2. 堆外内存管理**\n```java\ntry (Arena arena = Arena.ofConfined()) {\n    MemorySegment segment = arena.allocate(100);\n    segment.set(ValueLayout.JAVA_BYTE, 0, (byte) 42);\n}\n// Arena 关闭时自动释放内存\n```\n\n**优势**：\n- 安全：Arena 自动管理内存生命周期\n- 性能：绕过 JNI 开销\n- 纯 Java API，无需 C 代码',
    difficulty: 3
  },

  // ==================== 高级-JVM ====================
  {
    id: 'adv-018',
    level: 'advanced',
    category: 'JVM',
    title: 'ZGC 垃圾收集器详解',
    content: 'ZGC 的核心设计思想是什么？和 G1 有什么区别？',
    answer: '**ZGC（Z Garbage Collector）**\n- Oracle 开发，Java 15 正式可用\n- 目标：亚毫秒级停顿，不受堆大小影响\n\n**核心设计**：\n\n**1. 染色指针（Colored Pointers）**\n- 在指针上标记对象状态\n- 4个标记位：Marked0、Marked1、Remapped、Finalizable\n- 64位平台上指针有足够空间\n\n**2. 读屏障（Load Barrier）**\n- 在读取对象引用时执行\n- 自我修复指针\n- 与写屏障（G1）相比，性能更好\n\n**3. 并发处理**\n- 并发标记、并发转移、并发重定位\n- 几乎所有工作都在并发线程完成\n\n**ZGC vs G1**：\n| 维度 | ZGC | G1 |\n|------|-----|-----|\n| STW 时间 | < 1ms | 100-200ms |\n| 堆大小 | 支持 TB 级 | 推荐 < 32GB |\n| 内存开销 | 略高 | 中等 |\n| 适用场景 | 低延迟 | 通用 |\n\n**JDK 21+ 分代 ZGC**：\n- 分代 ZGC 进一步优化\n- 大多数对象在年轻代回收\n- 吞吐量提升 10-20%',
    difficulty: 3
  },
  {
    id: 'adv-019',
    level: 'advanced',
    category: 'JVM',
    title: 'JIT 编译器优化',
    content: 'JVM 的 JIT 编译器做了哪些优化？请列举常见的编译优化技术。',
    answer: '**JIT（Just-In-Time）编译器**：\n\n**两种编译器**：\n- **C1（Client Compiler）**：编译快，优化少\n- **C2（Server Compiler）**：编译慢，深度优化\n- **Graal**：Java 编写的编译器（JDK 10+）\n\n**分层编译（Tiered Compilation）**：\n1. 解释执行（冷启动快）\n2. C1 编译（快速优化）\n3. C2 编译（深度优化）\n\n**常见优化技术**：\n\n**1. 方法内联（Inlining）**\n- 将小方法直接嵌入调用处\n- 消除方法调用开销\n- 最重要的优化之一\n\n**2. 逃逸分析（Escape Analysis）**\n- 判断对象是否逃出方法\n- 不逃逸 → 栈上分配\n- 不逃逸 → 消除同步锁\n\n**3. 死代码消除（DCE）**\n- 删除不可达的代码\n\n**4. 循环优化**\n- 循环展开、循环外提\n\n**5. 标量替换**\n- 将对象拆散为基本类型\n- 避免对象分配\n\n**查看 JIT 编译信息**：\n```bash\n-XX:+PrintCompilation\n-XX:+UnlockDiagnosticVMOptions -XX:+PrintInlining\n```',
    difficulty: 3
  },

  // ==================== 高级-Java+AI ====================
  {
    id: 'ai-001',
    level: 'advanced',
    category: 'Java+AI',
    title: 'Spring AI 核心概念',
    content: 'Spring AI 是什么？它有哪些核心组件？如何集成大模型？',
    answer: '**Spring AI 概述**：\n- Spring 官方 AI 应用框架\n- 简化 AI 应用开发\n- 支持多种模型（OpenAI、Azure、Anthropic 等）\n\n**核心组件**：\n\n**1. ChatClient**\n```java\n@Autowired\nChatClient chatClient;\n\nString response = chatClient.prompt()\n    .user("解释 Spring AI")\n    .call()\n    .content();\n```\n\n**2. Prompt 工程**\n- SystemPromptTemplate：系统提示词\n- UserPromptTemplate：用户提示词\n\n**3. 输出解析**\n- BeanOutputParser：自动映射到对象\n```java\nUser user = chatClient.prompt()\n    .user(u -> u.text("用户信息：{name} {age}")\n        .param("name", "张三")\n        .param("age", 25))\n    .call()\n    .entity(User.class);\n```\n\n**4. 向量存储**\n- 支持 Chroma、Milvus、Pinecone\n- 简化 RAG 实现\n\n**集成步骤**：\n1. 添加依赖\n2. 配置 API Key\n3. 使用 ChatClient 调用\n4. 实现 RAG（可选）',
    difficulty: 3
  },
  {
    id: 'ai-002',
    level: 'advanced',
    category: 'Java+AI',
    title: 'RAG 架构设计与实现',
    content: '什么是 RAG？为什么需要 RAG？如何用 Java 实现？',
    answer: '**RAG（Retrieval-Augmented Generation）**：\n\n**为什么需要 RAG**：\n- 大模型知识有截止日期\n- 私有数据不在模型中\n- 减少幻觉，提高准确性\n\n**RAG 流程**：\n1. **文档处理**：切分、清洗、格式化\n2. **向量化**：使用 Embedding 模型转成向量\n3. **存储**：存入向量数据库\n4. **检索**：用户Query向量化，检索相似文档\n5. **增强**：将检索结果加入Prompt\n6. **生成**：LLM 生成最终答案\n\n**Java 实现示例**：\n\n```java\n// 1. 文档加载与切分\nDocumentLoader loader = new PDFLoader(file);\nList<Document> docs = loader.load();\nTextSplitter splitter = new TokenTextSplitter();\nList<Document> chunks = splitter.split(docs);\n\n// 2. 向量化并存储\nVectorStore vectorStore = new ChromaVectorStore();\nvectorStore.add(chunks);\n\n// 3. 检索\nList<Document> relevantDocs = vectorStore.similaritySearch(query);\n\n// 4. 生成\nString context = relevantDocs.stream()\n    .map(Document::getContent)\n    .collect(Collectors.joining("\\n"));\n\nPrompt prompt = new Prompt(\n    "基于以下内容回答：\\n" + context + "\\n问题：" + query\n);\n```',
    difficulty: 3
  },
  {
    id: 'ai-003',
    level: 'advanced',
    category: 'Java+AI',
    title: 'Prompt Engineering 在 Java 中的实践',
    content: '如何用 Java 实现 Prompt Engineering？有哪些常用技巧？',
    answer: '**Prompt Engineering 核心**：\n\n**1. 角色设定**\n```java\nString systemPrompt = """\n    你是一个资深的 Java 架构师，\n    有15年企业级开发经验，\n    回答要简洁专业。\n    """;\n```\n\n**2. 少量样本（Few-Shot）**\n```java\nString prompt = """\n    分析以下代码的复杂度：\n    示例1: for(int i=0;i<n;i++) for(int j=0;j<n;j++) → O(n²)\n    示例2: binary search → O(log n)\n    分析: for(int i=0;i<n;i++) sum+=i → ?\n    """;\n```\n\n**3. 思维链（Chain of Thought）**\n```java\nString prompt = """\n    请一步一步思考：\n    设计一个秒杀系统，需要考虑哪些问题？\n    """;\n```\n\n**4. 结构化输出**\n```java\n// Spring AI 自动解析\nUser user = chatClient.prompt()\n    .user("根据描述生成用户信息JSON")\n    .call()\n    .entity(User.class);\n```\n\n**5. Prompt 模板管理**\n- 外部化模板文件\n- 版本化管理\n- A/B 测试\n\n**最佳实践**：\n- 具体 > 模糊\n- 限制输出格式\n- 设置边界条件\n- 分步处理复杂任务',
    difficulty: 3
  },
  {
    id: 'ai-004',
    level: 'advanced',
    category: 'Java+AI',
    title: '向量数据库选型与 Java 集成',
    content: '常见的向量数据库有哪些？如何用 Java 集成向量数据库？',
    answer: '**常见向量数据库**：\n\n| 数据库 | 类型 | 特点 |\n|--------|------|------|\n| Milvus | 开源分布式 | 高性能，适合大规模 |\n| Chroma | 开源轻量 | 快速上手，适合开发 |\n| Pinecone | 云服务 | 全托管，运维简单 |\n| Weaviate | 开源 | 多模态支持 |\n| pgvector | PG 插件 | 复用 PG 生态 |\n| Elasticsearch | 搜索引擎 | 向量+全文混合检索 |\n\n**Java 集成（Spring AI）**：\n\n```java\n// 1. 配置\n@EnableVectorStoreRepositories\npublic class AppConfig { }\n\n// 2. 文档向量化\nList<Document> docs = textSplitter.split(rawDocs);\nvectorStore.add(docs);\n\n// 3. 相似度检索\nList<Document> results = vectorStore.similaritySearch(\n    SearchRequest.builder()\n        .query("Java 并发编程")\n        .topK(5)\n        .similarityThreshold(0.7)\n        .build()\n);\n```\n\n**选型建议**：\n- 快速原型 → Chroma\n- 生产大规模 → Milvus\n- 已有 PG → pgvector\n- 混合检索 → Elasticsearch',
    difficulty: 3
  }
];

module.exports = {
  questions
};
