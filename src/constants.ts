import { Category, Question } from './types';

export const CATEGORIES: Category[] = [
  { id: 'java-core', name: 'Java 基础', icon: 'Coffee' },
  { id: 'jvm', name: 'JVM 相关', icon: 'Cpu' },
  { id: 'spring', name: 'Spring 框架', icon: 'Leaf' },
  { id: 'mysql', name: 'MySQL 数据库', icon: 'Database' },
  { id: 'redis', name: 'Redis 缓存', icon: 'Zap' },
  { id: 'concurrency', name: '并发编程', icon: 'Layers' },
  { id: 'design-patterns', name: '设计模式', icon: 'Layout' },
  { id: 'algorithms', name: '算法与数据结构', icon: 'Binary' },
  { id: 'scenarios', name: '场景实战题', icon: 'Lightbulb' },
  { id: 'all', name: '全能挑战', icon: 'Trophy' },
  { id: 'favorites', name: '我的收藏', icon: 'Heart' },
];

export const MOCK_QUESTIONS: Question[] = [
  {
    id: '1',
    category: 'java-core',
    title: 'Java 中 == 和 equals 的区别是什么？',
    answer: `1. **==**：
   - 对于基本数据类型，比较的是值。
   - 对于引用数据类型，比较的是对象的内存地址。
2. **equals()**：
   - 是 Object 类的方法，默认实现也是使用 == 比较地址。
   - 但是很多类（如 String, Integer 等）重写了 equals() 方法，用于比较对象的内容是否相等。`,
    difficulty: 'Easy',
    tags: ['基础', 'String'],
  },
  {
    id: '5',
    category: 'java-core',
    title: 'String, StringBuilder, StringBuffer 的区别？',
    answer: `1. **String**：不可变字符序列，效率低，线程安全。
2. **StringBuilder**：可变字符序列，效率高，线程不安全。
3. **StringBuffer**：可变字符序列，效率低，线程安全（方法加了 synchronized）。
   
**使用场景**：
- 操作少量数据用 String。
- 单线程操作大量数据用 StringBuilder。
- 多线程操作大量数据用 StringBuffer。`,
    difficulty: 'Easy',
    tags: ['基础', 'String'],
  },
  {
    id: '2',
    category: 'jvm',
    title: '请简述 JVM 的内存模型（Runtime Data Areas）。',
    answer: `JVM 运行时数据区主要分为以下几个部分：
1. **程序计数器 (Program Counter Register)**：当前线程所执行的字节码的行号指示器。
2. **Java 虚拟机栈 (JVM Stack)**：描述的是 Java 方法执行的内存模型，每个方法执行时都会创建一个栈帧。
3. **本地方法栈 (Native Method Stack)**：为虚拟机使用到的 Native 方法服务。
4. **堆 (Heap)**：Java 虚拟机所管理的内存中最大的一块，所有对象实例以及数组都要在堆上分配。
5. **方法区 (Method Area)**：用于存储已被虚拟机加载的类信息、常量、静态变量、即时编译器编译后的代码等数据。`,
    difficulty: 'Medium',
    tags: ['JVM', '内存管理'],
  },
  {
    id: '6',
    category: 'jvm',
    title: '常见的垃圾回收算法有哪些？',
    answer: `1. **标记-清除算法 (Mark-Sweep)**：分为标记和清除两个阶段。缺点是会产生内存碎片。
2. **复制算法 (Copying)**：将内存分为两块，每次只使用其中一块。优点是效率高、无碎片，缺点是内存利用率低。
3. **标记-整理算法 (Mark-Compact)**：标记后将存活对象向一端移动，然后清理掉边界以外的内存。
4. **分代收集算法 (Generational Collection)**：根据对象存活周期的不同将内存划分为几块，如新生代和老年代，分别采用最适当的收集算法。`,
    difficulty: 'Medium',
    tags: ['JVM', 'GC'],
  },
  {
    id: '3',
    category: 'spring',
    title: 'Spring 中 Bean 的作用域有哪些？',
    answer: `Spring 容器中的 bean 可以定义在以下五种作用域中：
1. **singleton**：默认作用域，每个容器中只有一个 bean 实例。
2. **prototype**：每次请求都会创建一个新的 bean 实例。
3. **request**：每次 HTTP 请求都会创建一个新的 bean，该作用域仅适用于 WebApplicationContext 环境。
4. **session**：同一个 HTTP Session 共享一个 bean，不同 Session 使用不同的 bean。
5. **application**：整个 Web 应用范围内共享一个 bean。`,
    difficulty: 'Medium',
    tags: ['Spring', 'IOC'],
  },
  {
    id: '7',
    category: 'spring',
    title: 'Spring Boot 自动配置原理是什么？',
    answer: `Spring Boot 的自动配置主要通过 \`@EnableAutoConfiguration\` 注解开启：
1. 它利用 \`AutoConfigurationImportSelector\` 类，通过 \`SpringFactoriesLoader\` 扫描所有 jar 包下的 \`META-INF/spring.factories\` 文件。
2. 筛选出所有以 \`AutoConfiguration\` 结尾的配置类。
3. 结合 \`@Conditional\` 系列注解（如 \`@ConditionalOnClass\`, \`@ConditionalOnMissingBean\`）来决定是否将这些配置类加载到 Spring 容器中。`,
    difficulty: 'Hard',
    tags: ['Spring Boot', '自动配置'],
  },
  {
    id: '4',
    category: 'mysql',
    title: 'MySQL 索引失效的场景有哪些？',
    answer: `常见的索引失效场景包括：
1. **使用了 SELECT ***：虽然不直接导致失效，但可能导致无法使用覆盖索引。
2. **在索引列上进行计算、函数操作**：如 \`WHERE YEAR(add_time) = 2023\`。
3. **使用不等于 (!= 或 <>)**：可能导致全表扫描。
4. **LIKE 以通配符开头**：如 \`LIKE '%abc'\`。
5. **类型转换**：如字符串列不加引号。
6. **OR 连接的条件中包含非索引列**。`,
    difficulty: 'Medium',
    tags: ['MySQL', '索引优化'],
  },
  {
    id: '8',
    category: 'mysql',
    title: '请简述数据库事务的 ACID 特性。',
    answer: `1. **原子性 (Atomicity)**：事务是最小的执行单位，不允许分割。
2. **一致性 (Consistency)**：执行事务前后，数据保持一致。
3. **隔离性 (Isolation)**：并发访问数据库时，一个用户的事务不被其他事务所干扰。
4. **持久性 (Durability)**：一个事务被提交之后，它对数据库中数据的改变是持久的。`,
    difficulty: 'Easy',
    tags: ['MySQL', '事务'],
  },
  {
    id: '9',
    category: 'redis',
    title: 'Redis 有哪些常用的数据类型？',
    answer: `1. **String**：最基本的类型，二进制安全。
2. **Hash**：键值对集合，适合存储对象。
3. **List**：简单的字符串列表，按插入顺序排序。
4. **Set**：无序集合，元素具有唯一性。
5. **ZSet (Sorted Set)**：有序集合，每个元素关联一个分数。`,
    difficulty: 'Easy',
    tags: ['Redis', '数据结构'],
  },
  {
    id: '10',
    category: 'redis',
    title: 'Redis 的持久化机制有哪些？',
    answer: `1. **RDB (Redis Database)**：在指定的时间间隔内将内存中的数据集快照写入磁盘。
2. **AOF (Append Only File)**：以日志的形式记录每个写操作，Redis 重启时通过重新执行这些命令来恢复数据。
   
**区别**：RDB 恢复速度快但可能丢失数据；AOF 数据安全性高但文件大、恢复慢。通常建议两者结合使用。`,
    difficulty: 'Medium',
    tags: ['Redis', '持久化'],
  },
  {
    id: '11',
    category: 'concurrency',
    title: 'Java 中 volatile 关键字的作用是什么？',
    answer: `1. **保证可见性**：当一个变量被声明为 volatile 时，它会保证修改的值会立即被更新到主存，当有其他线程读取时，它会去内存中读取新值。
2. **禁止指令重排序**：通过内存屏障防止编译器和处理器对指令进行优化重排。
   
**注意**：volatile 不能保证原子性。`,
    difficulty: 'Medium',
    tags: ['并发', 'volatile'],
  },
  {
    id: '13',
    category: 'algorithms',
    title: '请实现一个二分查找算法。',
    answer: `\`\`\`java
public int binarySearch(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
\`\`\`
**时间复杂度**：O(log n)
**空间复杂度**：O(1)`,
    difficulty: 'Easy',
    tags: ['算法', '查找'],
  },
  {
    id: '14',
    category: 'scenarios',
    title: '如何设计一个秒杀系统？',
    answer: `秒杀系统的核心挑战是**高并发**和**超卖控制**。
1. **前端优化**：
   - 按钮置灰，防止重复点击。
   - 静态资源 CDN 加速。
2. **网关限流**：
   - 使用 Sentinel 或 Hystrix 进行限流和熔断。
3. **缓存预热**：
   - 将库存信息提前加载到 Redis 中。
   - 使用 Lua 脚本保证扣减库存的原子性。
4. **消息队列削峰**：
   - 请求进入 MQ，后端异步消费，平滑处理压力。
5. **数据库优化**：
   - 乐观锁更新库存：\`UPDATE stock SET count = count - 1 WHERE id = ? AND count > 0\`。
6. **防刷机制**：
   - 限制同一用户 IP 的访问频率。`,
    difficulty: 'Hard',
    tags: ['架构', '高并发', '秒杀'],
  },
  {
    id: '15',
    category: 'scenarios',
    title: '如何处理生产环境 CPU 飙升的问题？',
    answer: `排查步骤如下：
1. **定位进程**：使用 \`top\` 命令找到占用 CPU 最高的 Java 进程 ID。
2. **定位线程**：使用 \`top -Hp <pid>\` 找到该进程下占用 CPU 最高的线程 ID。
3. **转换进制**：将线程 ID 转换为 16 进制：\`printf "%x\\n" <tid>\`。
4. **导出堆栈**：使用 \`jstack <pid> | grep -A 20 <16进制tid>\` 查看该线程的堆栈信息。
5. **分析代码**：根据堆栈信息定位到具体的代码行，分析是否存在死循环、频繁 GC 或锁竞争。`,
    difficulty: 'Medium',
    tags: ['运维', '性能调优'],
  },
  {
    id: '16',
    category: 'scenarios',
    title: '如何实现分布式锁？',
    answer: `常见的实现方案有三种：
1. **基于 Redis (Redisson)**：
   - 使用 \`SETNX\` 命令。
   - 优点：性能高，支持自动续期（看门狗机制）。
   - 缺点：主从切换时可能丢失锁。
2. **基于 ZooKeeper**：
   - 使用临时顺序节点。
   - 优点：强一致性，可靠性高。
   - 缺点：性能略低于 Redis。
3. **基于数据库**：
   - 使用 \`SELECT ... FOR UPDATE\`。
   - 优点：实现简单。
   - 缺点：性能差，不适合高并发场景。`,
    difficulty: 'Medium',
    tags: ['分布式', '锁'],
  },
  {
    id: '17',
    category: 'java-core',
    title: '抽象类和接口的区别是什么？',
    answer: `1. **语法层面**：
   - 抽象类可以有构造方法，接口不能有。
   - 抽象类可以有普通成员变量，接口只能有静态常量 (\`public static final\`)。
   - 抽象类可以包含非抽象的普通方法，接口在 Java 8 之前只能有抽象方法，Java 8 之后可以有 \`default\` 和 \`static\` 方法。
2. **设计层面**：
   - 抽象类是对类的抽象，是一种 "is-a" 的关系（如：猫是一种动物）。
   - 接口是对行为的抽象，是一种 "like-a" 的关系（如：飞机会飞，鸟也会飞）。
3. **继承限制**：
   - 一个类只能继承一个抽象类，但可以实现多个接口。`,
    difficulty: 'Easy',
    tags: ['Java基础', '面向对象'],
  },
  {
    id: '18',
    category: 'jvm',
    title: '什么是双亲委派模型？',
    answer: `双亲委派模型是类加载器的一种组织结构。
1. **工作原理**：
   - 当一个类加载器收到类加载请求时，它首先不会自己去尝试加载这个类，而是把这个请求委派给父类加载器去完成。
   - 每一层的类加载器都是如此，因此所有的加载请求最终都应该传送到顶层的启动类加载器（Bootstrap ClassLoader）中。
   - 只有当父加载器反馈自己无法完成这个加载请求（它的搜索范围中没有找到所需的类）时，子加载器才会尝试自己去加载。
2. **目的**：
   - **安全性**：防止核心 API 被篡改（如自定义一个 \`java.lang.String\` 类）。
   - **避免重复加载**：保证同一个类只被加载一次。`,
    difficulty: 'Medium',
    tags: ['JVM', '类加载'],
  },
  {
    id: '19',
    category: 'spring',
    title: 'Spring Bean 的生命周期是怎样的？',
    answer: `Spring Bean 的生命周期大致可以分为以下几个阶段：
1. **实例化 (Instantiation)**：通过反射创建 Bean 实例。
2. **属性赋值 (Populate Properties)**：注入依赖属性。
3. **初始化 (Initialization)**：
   - 执行 \`Aware\` 接口方法（如 \`BeanNameAware\`, \`BeanFactoryAware\`）。
   - 执行 \`BeanPostProcessor\` 的前置处理。
   - 执行 \`@PostConstruct\` 或 \`InitializingBean\` 的 \`afterPropertiesSet\` 方法。
   - 执行自定义的 \`init-method\`。
   - 执行 \`BeanPostProcessor\` 的后置处理。
4. **使用 (Ready for Use)**：Bean 已经准备好被程序使用了。
5. **销毁 (Destruction)**：
   - 执行 \`@PreDestroy\`。
   - 执行 \`DisposableBean\` 的 \`destroy\` 方法。
   - 执行自定义的 \`destroy-method\`。`,
    difficulty: 'Hard',
    tags: ['Spring', 'IOC'],
  },
  {
    id: '20',
    category: 'mysql',
    title: '什么是 MVCC（多版本并发控制）？',
    answer: `MVCC (Multi-Version Concurrency Control) 是 InnoDB 引擎实现隔离级别的一种方式。
1. **核心思想**：通过保存数据的历史版本，实现“读写不冲突”，提高并发性能。
2. **实现机制**：
   - **隐藏列**：每行数据都有隐藏的 \`trx_id\`（事务ID）和 \`roll_pointer\`（回滚指针）。
   - **Undo Log**：保存数据的历史版本链。
   - **Read View**：事务开启时生成的快照，决定当前事务能看到哪个版本的数据。
3. **隔离级别**：
   - **已提交读 (RC)**：每次 \`SELECT\` 都会生成一个新的 Read View。
   - **可重复读 (RR)**：事务中第一次 \`SELECT\` 生成 Read View，后续复用。`,
    difficulty: 'Hard',
    tags: ['MySQL', '事务', '并发'],
  },
  {
    id: '22',
    category: 'concurrency',
    title: 'ThreadLocal 的原理及内存泄漏问题？',
    answer: `1. **原理**：
   - 每个线程内部都有一个 \`ThreadLocalMap\`，其 Key 是 \`ThreadLocal\` 实例，Value 是要保存的值。
   - 实现了线程间的数据隔离。
2. **内存泄漏原因**：
   - \`ThreadLocalMap\` 的 Key 是**弱引用**，而 Value 是**强引用**。
   - 如果 \`ThreadLocal\` 没有被外部强引用，GC 会回收 Key，但 Value 还在。
   - 如果线程不结束（如线程池），Value 就会一直存在，导致内存泄漏。
3. **解决方案**：使用完 ThreadLocal 后，务必调用 \`remove()\` 方法手动清理。`,
    difficulty: 'Medium',
    tags: ['并发', 'ThreadLocal'],
  },
  {
    id: '23',
    category: 'design-patterns',
    title: '观察者模式的应用场景有哪些？',
    answer: `观察者模式定义了一种一对多的依赖关系，当一个对象状态改变时，所有依赖者都会收到通知。
1. **应用场景**：
   - **事件驱动模型**：如 GUI 按钮点击监听。
   - **消息发布/订阅**：如消息队列、Redis 的 Pub/Sub。
   - **Spring 事件机制**：\`ApplicationEvent\` 和 \`ApplicationListener\`。
   - **响应式编程**：如 RxJava、Vue 的数据双向绑定。
2. **优点**：解耦了观察者和被观察者。
3. **缺点**：如果观察者过多，通知过程会比较耗时。`,
    difficulty: 'Medium',
    tags: ['设计模式', '观察者模式'],
  },
  {
    id: '24',
    category: 'algorithms',
    title: '如何反转一个单链表？',
    answer: `这是一个经典的算法题，可以使用迭代或递归实现。
**迭代法代码示例**：
\`\`\`java
public ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;
    while (curr != null) {
        ListNode nextTemp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextTemp;
    }
    return prev;
}
\`\`\`
**复杂度分析**：
- 时间复杂度：O(n)
- 空间复杂度：O(1)`,
    difficulty: 'Easy',
    tags: ['算法', '链表'],
  },
  {
    id: '25',
    category: 'scenarios',
    title: '如何解决分布式事务问题？',
    answer: `在微服务架构中，常见的分布式事务解决方案有：
1. **2PC (二阶段提交)**：强一致性，但性能差，存在同步阻塞问题。
2. **TCC (Try-Confirm-Cancel)**：应用层实现，性能好，但代码侵入性强。
3. **本地消息表**：利用数据库本地事务和 MQ 保证最终一致性。
4. **可靠消息最终一致性**：如 RocketMQ 的事务消息。
5. **Seata 框架**：阿里开源的分布式事务框架，支持 AT、TCC、SAGA 等多种模式，是目前主流的选择。`,
    difficulty: 'Hard',
    tags: ['分布式', '事务', '架构'],
  },
  {
    id: '26',
    category: 'java-core',
    title: 'HashMap 的底层实现原理及扩容机制？',
    answer: `1. **底层结构**：
   - Java 8 之前：数组 + 链表。
   - Java 8 之后：数组 + 链表 + 红黑树。当链表长度大于 8 且数组长度大于 64 时，链表转为红黑树。
2. **扩容机制**：
   - 默认初始容量为 16，加载因子为 0.75。
   - 当元素个数超过 \`容量 * 加载因子\` 时触发扩容。
   - 每次扩容为原来的 2 倍，并重新计算每个元素的位置（Rehash）。
3. **线程安全性**：HashMap 是线程不安全的，多线程环境下建议使用 \`ConcurrentHashMap\`。`,
    difficulty: 'Medium',
    tags: ['Java基础', '集合'],
  },
  {
    id: '27',
    category: 'spring',
    title: 'Spring AOP 的实现原理？',
    answer: `Spring AOP 基于动态代理实现：
1. **JDK 动态代理**：
   - 目标对象实现了接口时默认使用。
   - 通过 \`Proxy.newProxyInstance()\` 创建代理对象。
2. **CGLIB 字节码增强**：
   - 目标对象没有实现接口时使用。
   - 通过继承目标类并重写方法来实现代理。
3. **核心概念**：
   - **Aspect (切面)**：通知和切点的结合。
   - **Join Point (连接点)**：程序执行过程中的某个点（如方法调用）。
   - **Pointcut (切点)**：定义在哪些连接点应用通知。
   - **Advice (通知)**：在切点执行的代码（Before, After, Around 等）。`,
    difficulty: 'Medium',
    tags: ['Spring', 'AOP'],
  },
  {
    id: '28',
    category: 'mysql',
    title: 'MySQL 索引为什么使用 B+ 树？',
    answer: `相比于二叉树、红黑树和 B 树，B+ 树的优势在于：
1. **更少的磁盘 IO**：B+ 树非叶子节点不存储数据，只存储索引，因此每个节点能容纳更多索引，树的高度更低。
2. **查询性能稳定**：所有数据都在叶子节点，查询路径长度相同。
3. **范围查询效率高**：叶子节点之间有双向链表连接，非常适合范围扫描。
4. **全表扫描更快**：只需遍历叶子节点的链表即可。`,
    difficulty: 'Medium',
    tags: ['MySQL', '索引'],
  },
  {
    id: '30',
    category: 'concurrency',
    title: 'synchronized 和 ReentrantLock 的区别？',
    answer: `1. **实现层面**：
   - \`synchronized\` 是 JVM 层面的关键字。
   - \`ReentrantLock\` 是 JDK 层面的 API（基于 AQS）。
2. **灵活性**：
   - \`ReentrantLock\` 支持公平锁/非公平锁、可中断获取锁、超时获取锁。
   - \`synchronized\` 只支持非公平锁，不可中断。
3. **条件变量**：
   - \`ReentrantLock\` 可以配合多个 \`Condition\` 使用，实现分组唤醒。
   - \`synchronized\` 只能通过 \`wait/notify\` 唤醒一个或全部。
4. **自动释放**：
   - \`synchronized\` 执行完或异常时自动释放。
   - \`ReentrantLock\` 必须在 \`finally\` 块中手动释放。`,
    difficulty: 'Medium',
    tags: ['并发', '锁'],
  },
  {
    id: '32',
    category: 'design-patterns',
    title: '如何实现一个线程安全的单例模式？',
    answer: `推荐使用**双重检查锁定 (DCL)** 或 **静态内部类**。
**DCL 方式**：
\`\`\`java
public class Singleton {
    private static volatile Singleton instance; // volatile 防止指令重排
    private Singleton() {}
    public static Singleton getInstance() {
        if (instance == null) {
            synchronized (Singleton.class) {
                if (instance == null) {
                    instance = new Singleton();
                }
            }
        }
        return instance;
    }
}
\`\`\`
**静态内部类方式**（利用类加载机制保证线程安全）：
\`\`\`java
public class Singleton {
    private Singleton() {}
    private static class Holder {
        private static final Singleton INSTANCE = new Singleton();
    }
    public static Singleton getInstance() {
        return Holder.INSTANCE;
    }
}
\`\`\``,
    difficulty: 'Medium',
    tags: ['设计模式', '单例模式'],
  },
  {
    id: '34',
    category: 'scenarios',
    title: '如何应对高并发大流量场景？',
    answer: `通常从“高可用”和“高性能”两个维度考虑：
1. **扩容**：垂直扩容（升配置）和水平扩容（加机器）。
2. **缓存**：使用 Redis 缓存热点数据，减少数据库压力。
3. **限流**：通过 Sentinel 或 Guava RateLimiter 对请求进行限流。
4. **降级**：核心链路保障，非核心链路熔断降级。
5. **队列**：使用 MQ 进行削峰填谷，异步处理。
6. **分库分表**：解决单表数据量过大导致的性能瓶颈。
7. **静态化**：CDN 加速，减少后端请求。`,
    difficulty: 'Hard',
    tags: ['架构', '高并发'],
  },
  {
    id: '36',
    category: 'spring',
    title: 'Spring 事务的传播行为有哪些？',
    answer: `常用的有 7 种：
1. **REQUIRED (默认)**：如果当前有事务就加入，没有就新建。
2. **REQUIRES_NEW**：无论当前是否有事务，都新建事务，并将当前事务挂起。
3. **NESTED**：如果当前有事务，则在嵌套事务内执行；没有则同 REQUIRED。
4. **SUPPORTS**：有事务就用，没有就以非事务方式执行。
5. **NOT_SUPPORTED**：以非事务方式执行，有事务则挂起。
6. **MANDATORY**：必须在事务中执行，没有则抛异常。
7. **NEVER**：不能在事务中执行，有则抛异常。`,
    difficulty: 'Medium',
    tags: ['Spring', '事务'],
  },
  {
    id: '37',
    category: 'mysql',
    title: '如何使用 EXPLAIN 优化 SQL？',
    answer: `\`EXPLAIN\` 结果中关注以下核心列：
1. **type**：查询类型。性能从优到差：\`system > const > eq_ref > ref > range > index > ALL\`。至少要达到 \`range\` 级别。
2. **possible_keys**：可能用到的索引。
3. **key**：实际用到的索引。如果为 NULL 则没用索引。
4. **rows**：预计扫描的行数，越小越好。
5. **Extra**：额外信息。
   - \`Using index\`：覆盖索引，性能好。
   - \`Using filesort\`：需要额外排序，性能差，需优化。
   - \`Using temporary\`：使用了临时表，性能差。`,
    difficulty: 'Medium',
    tags: ['MySQL', '性能优化'],
  },
  {
    id: '38',
    category: 'redis',
    title: '缓存穿透、击穿、雪崩的区别及解决？',
    answer: `1. **缓存穿透**：查询不存在的数据，请求直达 DB。
   - 解决：布隆过滤器、缓存空对象。
2. **缓存击穿**：热点 Key 过期瞬间，大量请求直达 DB。
   - 解决：设置热点数据永不过期、加互斥锁。
3. **缓存雪崩**：大量 Key 同时过期或 Redis 宕机。
   - 解决：Key 过期时间加随机扰动、搭建 Redis 集群、多级缓存。`,
    difficulty: 'Medium',
    tags: ['Redis', '缓存'],
  },
  {
    id: '39',
    category: 'concurrency',
    title: '什么是 CAS？它有什么缺点？',
    answer: `CAS (Compare And Swap) 是一种乐观锁的实现。
1. **原理**：包含三个操作数：内存地址 V、预期原值 A、新值 B。只有当 V 的值等于 A 时，才将 V 改为 B。
2. **缺点**：
   - **ABA 问题**：值从 A 变成 B 又变回 A，CAS 检查不出变化。解决：加版本号（\`AtomicStampedReference\`）。
   - **循环时间长开销大**：自旋重试耗 CPU。
   - **只能保证一个变量的原子操作**。`,
    difficulty: 'Medium',
    tags: ['并发', 'CAS'],
  },
  {
    id: '40',
    category: 'jvm',
    title: 'JVM 运行时数据区包含哪些部分？',
    answer: `根据 JVM 规范，分为以下区域：
1. **程序计数器**：线程私有，记录当前执行的字节码行号。
2. **虚拟机栈**：线程私有，存储局部变量表、操作数栈、方法出口等。
3. **本地方法栈**：线程私有，为 Native 方法服务。
4. **堆 (Heap)**：线程共享，存放对象实例。是 GC 的主要区域。
5. **方法区 (元空间)**：线程共享，存储类信息、常量、静态变量、即时编译器编译后的代码。`,
    difficulty: 'Easy',
    tags: ['JVM', '内存模型'],
  },
  {
    id: '42',
    category: 'spring',
    title: 'Spring 如何解决循环依赖问题？',
    answer: `Spring 主要通过**三级缓存**来解决单例 Bean 的循环依赖问题。
1. **三级缓存结构**：
   - **一级缓存 (singletonObjects)**：存放完全初始化好的 Bean。
   - **二级缓存 (earlySingletonObjects)**：存放原始的 Bean 对象（尚未填充属性），用于解决循环依赖。
   - **三级缓存 (singletonFactories)**：存放 Bean 工厂，用于处理 AOP 代理。
2. **解决流程**：
   - A 实例化后放入三级缓存，开始填充属性，发现依赖 B。
   - B 实例化后放入三级缓存，开始填充属性，发现依赖 A。
   - B 从三级缓存中获取 A 的工厂并创建 A（如果是代理对象则返回代理），将 A 放入二级缓存。
   - B 完成初始化放入一级缓存。
   - A 获取到 B，完成初始化放入一级缓存。
3. **注意**：Spring 无法解决构造器循环依赖和非单例 Bean 的循环依赖。`,
    difficulty: 'Hard',
    tags: ['Spring', '循环依赖'],
  },
  {
    id: '43',
    category: 'mysql',
    title: 'MySQL 的 redo log, undo log, binlog 有什么区别？',
    answer: `这三种日志在 MySQL 中承担不同的角色：
1. **redo log (重做日志)**：
   - **所属**：InnoDB 引擎。
   - **作用**：确保事务的**持久性**。记录物理修改，用于崩溃恢复。
   - **特点**：循环写，空间固定。
2. **undo log (回滚日志)**：
   - **所属**：InnoDB 引擎。
   - **作用**：确保事务的**原子性**和实现 **MVCC**。记录逻辑修改（相反的操作），用于事务回滚。
3. **binlog (归档日志)**：
   - **所属**：MySQL Server 层。
   - **作用**：用于**主从复制**和**数据恢复**。记录逻辑操作。
   - **特点**：追加写，不会覆盖。`,
    difficulty: 'Medium',
    tags: ['MySQL', '日志'],
  },
  {
    id: '44',
    category: 'redis',
    title: 'Redis 哨兵模式 (Sentinel) vs 集群模式 (Cluster)？',
    answer: `1. **哨兵模式 (Sentinel)**：
   - **目标**：高可用。
   - **原理**：在主从复制的基础上，增加哨兵节点监控主节点状态。主节点宕机时，自动进行故障转移（选举新主）。
   - **局限**：无法解决写压力大和存储容量受限的问题（单机瓶颈）。
2. **集群模式 (Cluster)**：
   - **目标**：高可用 + 高并发 + 海量数据存储。
   - **原理**：采用分片（Sharding）机制，将数据分布在 16384 个哈希槽中。支持多主多从。
   - **优点**：支持水平扩容，性能更强。`,
    difficulty: 'Medium',
    tags: ['Redis', '高可用'],
  },
  {
    id: '45',
    category: 'concurrency',
    title: '谈谈 AQS (AbstractQueuedSynchronizer) 的原理？',
    answer: `AQS 是构建锁和同步器的框架（如 \`ReentrantLock\`, \`Semaphore\`, \`CountDownLatch\`）。
1. **核心要素**：
   - **State (同步状态)**：\`volatile int\` 类型，表示资源状态（如锁的持有次数）。
   - **CAS**：用于原子性地修改 State。
   - **CLH 队列**：双向同步队列，存放等待获取资源的线程。
2. **工作模式**：
   - **独占模式**：只有一个线程能执行（如 \`ReentrantLock\`）。
   - **共享模式**：多个线程可同时执行（如 \`Semaphore\`）。
3. **流程**：线程尝试获取资源，成功则执行；失败则封装成 Node 加入队列尾部并阻塞，等待前驱节点释放资源后唤醒。`,
    difficulty: 'Hard',
    tags: ['并发', 'AQS'],
  },
  {
    id: '46',
    category: 'java-core',
    title: 'Java 反射的原理及优缺点？',
    answer: `1. **原理**：
   - 在运行状态中，对于任意一个类，都能知道这个类的所有属性和方法。
   - 核心类：\`Class\`, \`Method\`, \`Field\`, \`Constructor\`。
   - 通过字节码文件对象（.class）获取类的信息。
2. **优点**：
   - **灵活性**：支持动态加载类、动态创建对象。
   - **解耦**：是框架（Spring, MyBatis）实现的基石。
3. **缺点**：
   - **性能开销**：反射操作比直接 Java 代码慢。
   - **安全问题**：可以访问私有属性/方法，破坏封装性。`,
    difficulty: 'Easy',
    tags: ['Java基础', '反射'],
  },
  {
    id: '47',
    category: 'algorithms',
    title: '快速排序的实现原理？',
    answer: `快速排序采用**分治法**策略。
1. **原理**：
   - 选择一个基准值 (Pivot)。
   - 分区 (Partition)：将数组分为两部分，左边小于基准值，右边大于基准值。
   - 递归地对左右子数组进行排序。
2. **性能**：
   - 平均时间复杂度：O(n log n)。
   - 最坏时间复杂度：O(n²)（当数组已经有序时）。
   - 空间复杂度：O(log n)（递归调用栈）。
3. **稳定性**：不稳定排序。`,
    difficulty: 'Medium',
    tags: ['算法', '排序'],
  },
  {
    id: '48',
    category: 'scenarios',
    title: '分布式 ID 生成方案有哪些？',
    answer: `在分布式系统中，需要保证 ID 的全局唯一性：
1. **UUID**：简单，本地生成。缺点：太长，无序，不适合做数据库主键。
2. **数据库自增 ID**：简单。缺点：单点瓶颈。改进：设置不同起始值和步长。
3. **Redis 生成**：利用 \`INCR\` 原子操作。性能好。缺点：需考虑 Redis 高可用。
4. **雪花算法 (Snowflake)**：
   - **组成**：1位符号位 + 41位时间戳 + 10位机器ID + 12位序列号。
   - **优点**：趋势递增，性能极高，不依赖第三方系统。
   - **缺点**：依赖机器时钟，时钟回拨可能导致重复。`,
    difficulty: 'Medium',
    tags: ['架构', '分布式ID'],
  },
  {
    id: '49',
    category: 'design-patterns',
    title: '策略模式的应用场景及优点？',
    answer: `策略模式定义了一系列算法，并将每个算法封装起来，使它们可以相互替换。
1. **应用场景**：
   - **多种支付方式**：支付宝、微信、银联支付。
   - **多种促销策略**：满减、打折、立减。
   - **消除 if-else**：当代码中出现大量根据类型执行不同逻辑的情况。
2. **优点**：
   - 符合开闭原则，扩展性好。
   - 避免使用多重条件判断。
   - 算法可以自由切换。`,
    difficulty: 'Easy',
    tags: ['设计模式', '策略模式'],
  },
  {
    id: '50',
    category: 'jvm',
    title: 'JVM 调优常用参数及工具有哪些？',
    answer: `1. **常用参数**：
   - \`-Xms\` / \`-Xmx\`：堆初始大小 / 最大大小。
   - \`-Xmn\`：新生代大小。
   - \`-XX:MetaspaceSize\`：元空间大小。
   - \`-XX:+PrintGCDetails\`：打印 GC 详情。
   - \`-XX:+HeapDumpOnOutOfMemoryError\`：OOM 时生成堆转储文件。
2. **命令行工具**：
   - \`jps\`：查看进程。
   - \`jstat\`：监控 GC 状态。
   - \`jmap\`：生成堆快照。
   - \`jstack\`：查看线程堆栈（排查死锁/CPU飙高）。
3. **可视化工具**：VisualVM, Arthas (阿里开源，强烈推荐), MAT (Memory Analyzer Tool)。`,
    difficulty: 'Medium',
    tags: ['JVM', '调优'],
  },
  {
    id: '53',
    category: 'redis',
    title: 'Redis 为什么这么快？',
    answer: `Redis 性能极高的原因主要有以下几点：
1. **纯内存操作**：绝大部分请求在内存中完成，避免了磁盘 IO。
2. **高效的数据结构**：如跳表、压缩列表等，专门为速度优化。
3. **单线程模型**：避免了多线程频繁上下文切换的开销，也无需考虑锁竞争问题。
4. **IO 多路复用**：使用 \`epoll\` 非阻塞 IO，能同时处理大量连接。
5. **C 语言实现**：底层代码执行效率极高。`,
    difficulty: 'Medium',
    tags: ['Redis', '原理'],
  },
  {
    id: '56',
    category: 'java-core',
    title: 'Java 8 的新特性有哪些？',
    answer: `1. **Lambda 表达式**：简化匿名内部类。
2. **Stream API**：函数式编程处理集合。
3. **Optional 类**：优雅解决空指针异常。
4. **方法引用**：\`System.out::println\`。
5. **默认方法**：接口中可以定义带有实现的方法。
6. **新的日期时间 API**：\`LocalDate\`, \`LocalDateTime\`。
7. **CompletableFuture**：强大的异步编程模型。`,
    difficulty: 'Easy',
    tags: ['Java基础', 'Java8'],
  },
  {
    id: '58',
    category: 'spring',
    title: 'Spring Cloud 核心组件有哪些？',
    answer: `1. **Eureka/Nacos**：服务注册与发现。
2. **Ribbon/LoadBalancer**：客户端负载均衡。
3. **Feign/OpenFeign**：声明式服务调用。
4. **Hystrix/Sentinel**：熔断、降级、限流。
5. **Zuul/Gateway**：网关服务。
6. **Config/Nacos**：配置中心。
7. **Bus**：消息总线。`,
    difficulty: 'Medium',
    tags: ['Spring Cloud', '微服务'],
  },
  {
    id: '59',
    category: 'redis',
    title: 'Redis 的持久化机制 RDB 和 AOF 有什么区别？',
    answer: `1. **RDB (快照)**：
   - **原理**：在指定时间间隔内将内存数据写入磁盘。
   - **优点**：恢复速度快，文件体积小。
   - **缺点**：可能丢失最后一次快照后的数据。
2. **AOF (日志)**：
   - **原理**：记录每个写操作命令。
   - **优点**：数据安全性高（秒级丢失）。
   - **缺点**：文件体积大，恢复速度慢。
3. **建议**：通常两者配合使用。`,
    difficulty: 'Medium',
    tags: ['Redis', '持久化'],
  },
  {
    id: '60',
    category: 'concurrency',
    title: '线程池的核心参数有哪些？',
    answer: `\`ThreadPoolExecutor\` 的 7 个核心参数：
1. **corePoolSize**：核心线程数。
2. **maximumPoolSize**：最大线程数。
3. **keepAliveTime**：非核心线程空闲存活时间。
4. **unit**：时间单位。
5. **workQueue**：任务队列（如 \`LinkedBlockingQueue\`）。
6. **threadFactory**：线程工厂。
7. **handler**：拒绝策略（如 \`AbortPolicy\`, \`CallerRunsPolicy\`）。`,
    difficulty: 'Medium',
    tags: ['并发', '线程池'],
  },
  {
    id: '62',
    category: 'algorithms',
    title: '如何判断链表是否有环？',
    answer: `使用**快慢指针 (Floyd's Cycle-Finding Algorithm)**：
1. 定义两个指针 \`slow\` 和 \`fast\`，初始都指向头节点。
2. \`slow\` 每次走一步， \`fast\` 每次走两步。
3. 如果 \`fast\` 最终追上了 \`slow\`（即 \`fast == slow\`），则说明有环。
4. 如果 \`fast\` 走到了尽头（\`null\`），则说明无环。`,
    difficulty: 'Easy',
    tags: ['算法', '链表'],
  },
  {
    id: '64',
    category: 'java-core',
    title: 'Java 中的异常体系是怎样的？',
    answer: `1. **Throwable** 是所有异常的父类。
2. **Error**：严重错误，程序无法处理（如 \`OutOfMemoryError\`）。
3. **Exception**：程序可以处理的异常。
   - **Checked Exception (编译时异常)**：必须显式处理（如 \`IOException\`）。
   - **Runtime Exception (运行时异常)**：不强制处理（如 \`NullPointerException\`）。`,
    difficulty: 'Easy',
    tags: ['Java基础', '异常'],
  },
  {
    id: '65',
    category: 'mysql',
    title: '什么是索引下推 (ICP)？',
    answer: `索引下推是 MySQL 5.6 引入的优化：
1. **原理**：在索引遍历过程中，对索引中包含的字段先做判断，直接过滤掉不满足条件的记录，减少回表次数。
2. **场景**：联合索引 \`(name, age)\`，查询 \`where name like '张%' and age = 20\`。
3. **效果**：原本需要回表判断 age，现在直接在索引层过滤。`,
    difficulty: 'Medium',
    tags: ['MySQL', '优化'],
  },
  {
    id: '66',
    category: 'spring',
    title: 'MyBatis 中 #{} 和 ${} 的区别？',
    answer: `1. **#{}**：
   - 预编译处理（PreparedStatement）。
   - 会将参数替换为 \`?\`，能有效防止 **SQL 注入**。
2. **\${}**：
   - 字符串替换。
   - 直接将参数拼接到 SQL 中，存在 SQL 注入风险。
3. **建议**：绝大多数场景使用 \`#{}\`，只有在需要动态拼接表名、字段名时才使用 \`\${}\`。`,
    difficulty: 'Easy',
    tags: ['MyBatis', 'SQL注入'],
  },
  {
    id: '67',
    category: 'redis',
    title: 'Redis 的过期策略和内存淘汰机制？',
    answer: `1. **过期策略**：
   - **定期删除**：每隔一段时间随机抽取检查。
   - **惰性删除**：获取 Key 时检查是否过期。
2. **内存淘汰机制 (当内存不足时)**：
   - \`noeviction\`：报错。
   - \`allkeys-lru\`：移除最近最少使用的 Key（最常用）。
   - \`volatile-lru\`：只在设置了过期的 Key 中使用 LRU。
   - \`allkeys-random\`：随机移除。`,
    difficulty: 'Medium',
    tags: ['Redis', '内存管理'],
  },
  {
    id: '69',
    category: 'design-patterns',
    title: '观察者模式和发布订阅模式的区别？',
    answer: `1. **观察者模式**：观察者直接订阅被观察者，两者存在直接依赖。
2. **发布订阅模式**：发布者和订阅者之间有一个“调度中心”（Broker），两者完全解耦。
3. **例子**：
   - 观察者模式：DOM 事件监听。
   - 发布订阅模式：消息队列 (Kafka/RabbitMQ)。`,
    difficulty: 'Medium',
    tags: ['设计模式', '解耦'],
  },
  {
    id: '70',
    category: 'jvm',
    title: '什么是 Full GC？触发 Full GC 的原因有哪些？',
    answer: `Full GC 是对整个堆内存（新生代、老年代、元空间）进行的垃圾回收。
1. **触发原因**：
   - 老年代空间不足。
   - 元空间空间不足。
   - \`System.gc()\` 被显式调用。
   - 晋升失败（Promotion Failed）。
   - 堆中分配大对象。
2. **影响**：会导致严重的 Stop The World (STW)，应尽量避免。`,
    difficulty: 'Hard',
    tags: ['JVM', 'GC'],
  },
  {
    id: '71',
    category: 'java-core',
    title: 'Java 中的泛型擦除是什么？',
    answer: `1. **定义**：Java 的泛型是在编译器层面实现的，编译后的字节码中不包含泛型信息。
2. **过程**：编译器在编译时检查类型安全，然后将泛型类型替换为原始类型（如 \`Object\`），并插入必要的强制类型转换。
3. **影响**：
   - 无法在运行时获取泛型类型信息。
   - 泛型不能是基本类型（如 \`List<int>\` 不合法）。`,
    difficulty: 'Medium',
    tags: ['Java基础', '泛型'],
  },
  {
    id: '73',
    category: 'java-core',
    title: 'Java 中的深拷贝和浅拷贝？',
    answer: `1. **浅拷贝**：创建一个新对象，但对象内部的引用类型属性仍然指向原对象的内存地址。
2. **深拷贝**：创建一个新对象，且对象内部的所有引用类型属性也都会被重新创建（递归拷贝）。
3. **实现方式**：
   - 浅拷贝：实现 \`Cloneable\` 接口并调用 \`super.clone()\`。
   - 深拷贝：手动递归拷贝、序列化/反序列化、使用第三方库（如 BeanUtils）。`,
    difficulty: 'Medium',
    tags: ['Java基础', '拷贝'],
  },
  {
    id: '74',
    category: 'java-core',
    title: 'Java 集合框架中的 fail-fast 和 fail-safe 机制？',
    answer: `1. **fail-fast (快速失败)**：在迭代过程中，如果集合结构发生变化，立即抛出 \`ConcurrentModificationException\`。如 \`ArrayList\`, \`HashMap\`。
2. **fail-safe (安全失败)**：迭代的是集合的拷贝，结构变化不影响迭代。如 \`CopyOnWriteArrayList\`, \`ConcurrentHashMap\`。`,
    difficulty: 'Medium',
    tags: ['Java基础', '集合'],
  },
  {
    id: '75',
    category: 'java-core',
    title: 'HashMap 在 JDK 1.7 和 1.8 的区别？',
    answer: `1. **数据结构**：1.7 是数组+链表；1.8 是数组+链表+红黑树（链表长度 > 8 且数组长度 >= 64 时转化）。
2. **插入方式**：1.7 是头插法（易产生死循环）；1.8 是尾插法。
3. **扩容机制**：1.8 优化了扩容后的索引计算，不再需要重新计算 hash。`,
    difficulty: 'Hard',
    tags: ['Java基础', 'HashMap'],
  },
  {
    id: '77',
    category: 'java-core',
    title: 'Java 中的四种引用类型？',
    answer: `1. **强引用**：最普遍的引用，只要强引用存在，GC 绝不回收。
2. **软引用 (SoftReference)**：内存不足时才回收。常用于缓存。
3. **弱引用 (WeakReference)**：只要 GC 发现，立即回收。如 \`ThreadLocalMap\` 的 Key。
4. **虚引用 (PhantomReference)**：形同虚设，主要用于跟踪对象被垃圾回收的活动。`,
    difficulty: 'Medium',
    tags: ['Java基础', '引用'],
  },
  {
    id: '78',
    category: 'jvm',
    title: 'JVM 内存区域划分？',
    answer: `1. **程序计数器**：线程私有，记录当前线程执行的字节码行号。
2. **Java 虚拟机栈**：线程私有，存储局部变量表、操作数栈、方法出口等。
3. **本地方法栈**：线程私有，为 Native 方法服务。
4. **堆 (Heap)**：线程共享，存储对象实例，是 GC 的主要区域。
5. **方法区 (元空间)**：线程共享，存储类信息、常量、静态变量等。`,
    difficulty: 'Medium',
    tags: ['JVM', '内存区域'],
  },
  {
    id: '80',
    category: 'jvm',
    title: '常见的垃圾收集器有哪些？',
    answer: `1. **Serial / Serial Old**：单线程，简单高效。
2. **ParNew**：Serial 的多线程版本。
3. **Parallel Scavenge / Parallel Old**：吞吐量优先。
4. **CMS**：并发收集，低停顿（老年代）。
5. **G1**：面向服务端，可预测的停顿时间，将堆划分为多个 Region。
6. **ZGC**：超低延迟（毫秒级）。`,
    difficulty: 'Hard',
    tags: ['JVM', '收集器'],
  },
  {
    id: '81',
    category: 'jvm',
    title: '如何判断一个对象是否可以被回收？',
    answer: `1. **引用计数法**：无法解决循环引用问题。
2. **可达性分析算法**：从 **GC Roots** 开始向下搜索，搜索不到的对象即为不可达。
3. **GC Roots 包括**：
   - 虚拟机栈中引用的对象。
   - 方法区中静态属性/常量引用的对象。
   - 本地方法栈中 JNI 引用的对象。`,
    difficulty: 'Medium',
    tags: ['JVM', '可回收'],
  },
  {
    id: '82',
    category: 'jvm',
    title: '类加载的过程？',
    answer: `1. **加载**：通过类名获取二进制字节流，转化为方法区数据结构。
2. **验证**：确保字节码符合 JVM 规范。
3. **准备**：为静态变量分配内存并设置默认初始值。
4. **解析**：将符号引用替换为直接引用。
5. **初始化**：执行类构造器 \`<clinit>\` 方法。`,
    difficulty: 'Medium',
    tags: ['JVM', '类加载'],
  },
  {
    id: '83',
    category: 'jvm',
    title: '什么是内存溢出 (OOM) 和内存泄漏？',
    answer: `1. **内存溢出 (OOM)**：程序申请内存时，没有足够的内存空间供其使用。
2. **内存泄漏**：程序申请内存后，无法释放已申请的内存空间，导致内存被白白占用。
3. **联系**：长期的内存泄漏最终会导致内存溢出。`,
    difficulty: 'Easy',
    tags: ['JVM', '内存问题'],
  },
  {
    id: '84',
    category: 'jvm',
    title: '什么是 Stop The World (STW)？',
    answer: `1. **定义**：在执行垃圾回收算法时，Java 应用程序的其他所有线程都被挂起（除了垃圾收集器线程）。
2. **原因**：为了保证在标记和清理过程中，对象引用关系不发生变化。
3. **目标**：现代垃圾收集器（如 G1, ZGC）都在努力缩短 STW 的时间。`,
    difficulty: 'Medium',
    tags: ['JVM', 'STW'],
  },
  {
    id: '85',
    category: 'concurrency',
    title: 'Java 中实现多线程的方式？',
    answer: `1. 继承 \`Thread\` 类。
2. 实现 \`Runnable\` 接口。
3. 实现 \`Callable\` 接口（带返回值，可抛异常）。
4. 使用线程池。
5. 使用 \`CompletableFuture\`。`,
    difficulty: 'Easy',
    tags: ['并发', '线程'],
  },
  {
    id: '89',
    category: 'concurrency',
    title: '什么是死锁？如何排查死锁？',
    answer: `1. **定义**：两个或多个线程互相持有对方需要的资源而导致永久等待。
2. **四个必要条件**：互斥、占有且等待、不可抢占、循环等待。
3. **排查工具**：
   - \`jstack\` 命令行。
   - \`jconsole\` / \`VisualVM\` 可视化工具。`,
    difficulty: 'Medium',
    tags: ['并发', '死锁'],
  },
  {
    id: '90',
    category: 'concurrency',
    title: 'CountDownLatch 和 CyclicBarrier 的区别？',
    answer: `1. **CountDownLatch**：一个线程等待一组线程完成。不可重用。
2. **CyclicBarrier**：一组线程互相等待。可重用（\`reset\`）。
3. **场景**：
   - CountDownLatch：主线程等待所有子任务完成。
   - CyclicBarrier：多名运动员准备好后一起起跑。`,
    difficulty: 'Medium',
    tags: ['并发', '同步辅助'],
  },
  {
    id: '91',
    category: 'concurrency',
    title: 'ConcurrentHashMap 的实现原理？',
    answer: `1. **JDK 1.7**：分段锁 (Segment)，每个 Segment 继承 ReentrantLock。
2. **JDK 1.8**：CAS + synchronized + 红黑树。锁的粒度更细，直接锁住头节点。
3. **性能**：1.8 的并发性能远高于 1.7。`,
    difficulty: 'Hard',
    tags: ['并发', '集合'],
  },
  {
    id: '94',
    category: 'spring',
    title: 'Spring MVC 的执行流程？',
    answer: `1. 用户发送请求到 \`DispatcherServlet\`。
2. \`HandlerMapping\` 查找对应的 \`Handler\`。
3. \`HandlerAdapter\` 执行 \`Handler\` (Controller)。
4. Controller 返回 \`ModelAndView\`。
5. \`ViewResolver\` 解析视图并渲染返回。`,
    difficulty: 'Medium',
    tags: ['Spring', 'MVC'],
  },
  {
    id: '96',
    category: 'spring',
    title: 'Spring 事务失效的场景有哪些？',
    answer: `1. 数据库引擎不支持事务。
2. 方法不是 \`public\` 的。
3. 异常被 \`try-catch\` 捕获了。
4. 发生了非 \`RuntimeException\` 异常（默认只回滚运行时异常）。
5. 类内部直接调用带事务的方法（绕过了代理）。`,
    difficulty: 'Medium',
    tags: ['Spring', '事务'],
  },
  {
    id: '98',
    category: 'mysql',
    title: '什么是回表？如何避免回表？',
    answer: `1. **回表**：通过二级索引找到主键值，再通过主键值去聚簇索引查找整行记录。
2. **避免方式**：**索引覆盖**。将查询的字段全部包含在联合索引中，这样直接在二级索引就能拿到数据，无需回表。`,
    difficulty: 'Medium',
    tags: ['MySQL', '优化'],
  },
  {
    id: '99',
    category: 'mysql',
    title: 'MySQL 的隔离级别有哪些？',
    answer: `1. **读未提交 (RU)**：存在脏读。
2. **读已提交 (RC)**：存在不可重复读。
3. **可重复读 (RR)**：存在幻读（MySQL 通过 Next-Key Lock 解决）。
4. **串行化 (Serializable)**：性能最差，最安全。
5. **默认级别**：InnoDB 默认为 **RR**。`,
    difficulty: 'Easy',
    tags: ['MySQL', '隔离级别'],
  },
  {
    id: '100',
    category: 'mysql',
    title: '什么是慢查询？如何优化？',
    answer: `1. **定义**：执行时间超过 \`long_query_time\` 的 SQL。
2. **优化步骤**：
   - 开启慢查询日志。
   - 使用 \`explain\` 分析执行计划。
   - 检查是否命中索引。
   - 优化 SQL 语句（减少 select *，优化 join 等）。
   - 考虑分库分表。`,
    difficulty: 'Medium',
    tags: ['MySQL', '优化'],
  },
  {
    id: '101',
    category: 'mysql',
    title: 'InnoDB 和 MyISAM 的区别？',
    answer: `1. **事务**：InnoDB 支持，MyISAM 不支持。
2. **锁粒度**：InnoDB 支持行锁，MyISAM 只支持表锁。
3. **外键**：InnoDB 支持，MyISAM 不支持。
4. **崩溃恢复**：InnoDB 有 redo log，可靠性更高。
5. **索引**：InnoDB 是聚簇索引，MyISAM 是非聚簇索引。`,
    difficulty: 'Medium',
    tags: ['MySQL', '存储引擎'],
  },
  {
    id: '102',
    category: 'mysql',
    title: '什么是 B+ 树？为什么 MySQL 使用 B+ 树？',
    answer: `1. **特点**：只有叶子节点存储数据，非叶子节点只存索引；叶子节点之间有双向链表。
2. **优势**：
   - **IO 次数少**：树的高度低。
   - **范围查询快**：叶子节点有序且相连。
   - **查询性能稳定**：所有查询都要到叶子节点。`,
    difficulty: 'Hard',
    tags: ['MySQL', '数据结构'],
  },
  {
    id: '103',
    category: 'redis',
    title: 'Redis 缓存穿透、击穿、雪崩的区别及方案？',
    answer: `1. **穿透**：查询不存在的数据。方案：布隆过滤器、缓存空对象。
2. **击穿**：热点 Key 过期。方案：设置不过期、加互斥锁。
3. **雪崩**：大量 Key 同时过期。方案：随机过期时间、集群高可用、限流降级。`,
    difficulty: 'Medium',
    tags: ['Redis', '高可用'],
  },
  {
    id: '104',
    category: 'redis',
    title: '如何保证缓存与数据库的双写一致性？',
    answer: `1. **先更新数据库，再删除缓存**：最常用的方案（Cache Aside Pattern）。
2. **延迟双删**：更新数据库前后都删除缓存，中间休眠一会。
3. **监听 Binlog**：通过 Canal 监听 MySQL binlog 同步到 Redis。
4. **注意**：分布式环境下很难保证强一致性，通常保证最终一致性。`,
    difficulty: 'Hard',
    tags: ['Redis', '一致性'],
  },
  {
    id: '105',
    category: 'redis',
    title: 'Redis 分布式锁的实现方式？',
    answer: `1. **setnx + expire**：简单但不安全（非原子）。
2. **set ex px nx**：原子操作，推荐。
3. **Redisson**：成熟的框架，支持看门狗（自动续期）、可重入。
4. **Redlock**：红锁算法，解决单点故障。`,
    difficulty: 'Medium',
    tags: ['Redis', '分布式锁'],
  },
  {
    id: '106',
    category: 'redis',
    title: 'Redis 的主从复制原理？',
    answer: `1. **全量复制**：从节点发送 sync，主节点生成 RDB 发送给从节点。
2. **增量复制**：主节点将缓冲区中的写命令发送给从节点。
3. **哨兵 (Sentinel)**：实现主从自动切换，保证高可用。`,
    difficulty: 'Medium',
    tags: ['Redis', '集群'],
  },
  {
    id: '107',
    category: 'redis',
    title: 'Redis 常见数据结构及应用场景？',
    answer: `1. **String**：计数、Session。
2. **Hash**：存储对象。
3. **List**：消息队列。
4. **Set**：去重、共同好友。
5. **ZSet**：排行榜。
6. **Bitmap**：签到。
7. **HyperLogLog**：UV 统计。`,
    difficulty: 'Easy',
    tags: ['Redis', '数据结构'],
  },
  {
    id: '109',
    category: 'design-patterns',
    title: '工厂模式的区别 (简单工厂、工厂方法、抽象工厂)？',
    answer: `1. **简单工厂**：一个工厂创建所有产品。
2. **工厂方法**：一个工厂对应一个产品，符合开闭原则。
3. **抽象工厂**：一个工厂创建一系列相关的产品族。`,
    difficulty: 'Medium',
    tags: ['设计模式', '工厂'],
  },
  {
    id: '110',
    category: 'design-patterns',
    title: '代理模式 (静态代理 vs 动态代理)？',
    answer: `1. **静态代理**：手动编写代理类，扩展性差。
2. **动态代理**：运行时动态生成。
   - **JDK 代理**：基于接口。
   - **CGLIB 代理**：基于继承。`,
    difficulty: 'Medium',
    tags: ['设计模式', '代理'],
  },
  {
    id: '111',
    category: 'design-patterns',
    title: '装饰器模式 vs 适配器模式？',
    answer: `1. **装饰器模式**：增强原有对象的功能，接口不变。
2. **适配器模式**：转换接口，让不兼容的类可以一起工作。
3. **口诀**：装饰器是“加功能”，适配器是“换插头”。`,
    difficulty: 'Easy',
    tags: ['设计模式', '对比'],
  },
  {
    id: '112',
    category: 'design-patterns',
    title: '模板方法模式的应用？',
    answer: `1. **定义**：定义一个算法骨架，将具体步骤延迟到子类实现。
2. **应用**：\`HttpServlet\` 的 \`service\` 方法，Spring 的 \`JdbcTemplate\`。`,
    difficulty: 'Easy',
    tags: ['设计模式', '模板'],
  },
  {
    id: '113',
    category: 'design-patterns',
    title: '责任链模式的应用？',
    answer: `1. **定义**：将请求沿着处理链传递，直到有对象处理它。
2. **应用**：Servlet Filter, Spring MVC Interceptor, Netty Handler。`,
    difficulty: 'Medium',
    tags: ['设计模式', '责任链'],
  },
  {
    id: '117',
    category: 'algorithms',
    title: 'LRU 缓存算法的实现？',
    answer: `1. **数据结构**：哈希表 + 双向链表。
2. **原理**：哈希表保证 O(1) 查找，双向链表保证 O(1) 删除和插入，并维护访问顺序。
3. **Java 实现**：可以直接继承 \`LinkedHashMap\` 并重写 \`removeEldestEntry\` 方法。`,
    difficulty: 'Hard',
    tags: ['算法', '缓存'],
  },
  {
    id: '118',
    category: 'algorithms',
    title: '两个栈实现一个队列？',
    answer: `1. 准备两个栈：\`stackIn\` (入队) 和 \`stackOut\` (出队)。
2. **入队**：直接压入 \`stackIn\`。
3. **出队**：如果 \`stackOut\` 为空，将 \`stackIn\` 所有元素弹出并压入 \`stackOut\`，然后弹出 \`stackOut\` 栈顶元素。`,
    difficulty: 'Easy',
    tags: ['算法', '栈队列'],
  },
  {
    id: '119',
    category: 'algorithms',
    title: '如何找到数组中第 K 大的元素？',
    answer: `1. **排序法**：O(n log n)。
2. **小顶堆**：维护一个大小为 K 的小顶堆，遍历数组。O(n log k)。
3. **快速选择 (Quick Select)**：基于快排思想，平均 O(n)。`,
    difficulty: 'Medium',
    tags: ['算法', '堆'],
  },
  {
    id: '120',
    category: 'scenarios',
    title: '如何处理海量数据去重？',
    answer: `1. **布隆过滤器**：空间利用率极高，但有误判率。
2. **哈希分片**：将大文件通过 hash 映射到多个小文件中处理。
3. **BitMap**：如果数据是整数且范围已知，使用位图。`,
    difficulty: 'Medium',
    tags: ['架构', '海量数据'],
  },
  {
    id: '121',
    category: 'scenarios',
    title: '如何解决接口幂等性问题？',
    answer: `1. **Token 机制**：下单前先获取 Token，提交时校验并删除。
2. **数据库唯一索引**：防止重复插入。
3. **乐观锁**：版本号机制。
4. **分布式锁**：Redis \`setnx\`。`,
    difficulty: 'Medium',
    tags: ['架构', '幂等性'],
  },
  {
    id: '122',
    category: 'scenarios',
    title: '如何设计一个短链接系统？',
    answer: `1. **算法**：自增 ID + 62 进制转换。
2. **存储**：数据库存储长短链接映射，使用 Redis 缓存热点数据。
3. **重定向**：使用 302 重定向（方便统计点击量）。`,
    difficulty: 'Medium',
    tags: ['架构', '短链接'],
  },
  {
    id: '123',
    category: 'scenarios',
    title: '消息队列如何保证消息不丢失？',
    answer: `1. **生产者**：使用确认机制 (Confirm)。
2. **MQ 代理**：开启持久化。
3. **消费者**：关闭自动 ACK，手动确认。
4. **高可用**：使用集群部署。`,
    difficulty: 'Medium',
    tags: ['架构', 'MQ'],
  },
  {
    id: '124',
    category: 'scenarios',
    title: '什么是灰度发布？如何实现？',
    answer: `1. **定义**：让一部分用户先使用新版本，观察稳定后再全量发布。
2. **实现方式**：
   - 网关层根据用户 ID 或 IP 进行转发。
   - 配置中心动态切换。
   - 使用 Nginx + Lua。`,
    difficulty: 'Medium',
    tags: ['架构', '发布'],
  },
  {
    id: '126',
    category: 'design-patterns',
    title: '什么是组合模式？',
    answer: `1. **定义**：将对象组合成树形结构以表示“部分-整体”的层次结构。
2. **场景**：文件系统（文件夹和文件）、组织架构。`,
    difficulty: 'Easy',
    tags: ['设计模式', '组合'],
  },
  {
    id: '127',
    category: 'design-patterns',
    title: '什么是外观模式 (Facade)？',
    answer: `1. **定义**：为子系统中的一组接口提供一个一致的界面。
2. **优点**：降低了客户端与子系统的耦合度。`,
    difficulty: 'Easy',
    tags: ['设计模式', '外观'],
  },
  {
    id: '128',
    category: 'algorithms',
    title: '合并两个有序数组？',
    answer: `使用双指针法：
1. 定义两个指针分别指向两个数组末尾。
2. 比较大小，将较大的数放到目标数组末尾。
3. 循环直到一个数组处理完。`,
    difficulty: 'Easy',
    tags: ['算法', '数组'],
  },
  {
    id: '129',
    category: 'algorithms',
    title: '什么是大 O 表示法？',
    answer: `1. **定义**：描述算法执行时间或空间随数据规模增长的趋势。
2. **常见复杂度**：O(1) < O(log n) < O(n) < O(n log n) < O(n^2)。`,
    difficulty: 'Easy',
    tags: ['算法', '基础'],
  },
  {
    id: '130',
    category: 'scenarios',
    title: '如何处理慢 SQL？',
    answer: `1. 检查索引是否合理。
2. 检查是否查询了多余的列。
3. 检查表数据量是否过大（考虑分表）。
4. 检查是否有锁竞争。`,
    difficulty: 'Easy',
    tags: ['架构', 'SQL'],
  },
  {
    id: '131',
    category: 'design-patterns',
    title: '什么是建造者模式 (Builder)？',
    answer: `1. **定义**：将一个复杂对象的构建与它的表示分离，使得同样的构建过程可以创建不同的表示。
2. **场景**：对象属性非常多，且某些属性可选。`,
    difficulty: 'Medium',
    tags: ['设计模式', '建造者'],
  },
  {
    id: '132',
    category: 'design-patterns',
    title: '什么是享元模式 (Flyweight)？',
    answer: `1. **定义**：运用共享技术有效地支持大量细粒度的对象。
2. **场景**：Java 中的 \`Integer\` 缓存、线程池。`,
    difficulty: 'Medium',
    tags: ['设计模式', '享元'],
  },
  {
    id: '133',
    category: 'algorithms',
    title: '求二叉树的最大深度？',
    answer: `使用递归：
\`maxDepth = Math.max(maxDepth(left), maxDepth(right)) + 1\`。`,
    difficulty: 'Easy',
    tags: ['算法', '二叉树'],
  },
  {
    id: '134',
    category: 'algorithms',
    title: '什么是哈希冲突？如何解决？',
    answer: `1. **定义**：不同的 Key 经过 hash 运算后得到相同的索引。
2. **解决方法**：
   - **链地址法**（HashMap 采用）。
   - **开放定址法**。
   - **再哈希法**。`,
    difficulty: 'Medium',
    tags: ['算法', '哈希'],
  },
  {
    id: '137',
    category: 'java-core',
    title: '什么是 Java 的 SPI 机制？',
    answer: `1. **定义**：Service Provider Interface，一种服务发现机制。
2. **原理**：在 \`META-INF/services\` 目录下创建一个以接口全限定名命名的文件，内容为实现类的全限定名。
3. **应用**：JDBC 驱动加载、Spring Boot 自动配置。`,
    difficulty: 'Hard',
    tags: ['基础', 'SPI'],
  },
  {
    id: '138',
    category: 'jvm',
    title: '什么是逃逸分析？',
    answer: `1. **定义**：分析对象的作用域，看它是否会逃出方法之外。
2. **优化**：
   - **栈上分配**：如果对象不逃逸，可以直接在栈上分配，减少 GC 压力。
   - **标量替换**：将对象拆解为基本类型，直接在栈上分配。
   - **同步消除**：如果对象只被一个线程访问，可以去掉同步锁。`,
    difficulty: 'Hard',
    tags: ['JVM', '优化'],
  },
  {
    id: '140',
    category: 'mysql',
    title: '什么是 MySQL 的覆盖索引？',
    answer: `1. **定义**：查询的字段全部在索引中，不需要回表查询聚簇索引。
2. **优点**：极大减少磁盘 IO，提高查询效率。
3. **查看**：\`EXPLAIN\` 的 \`Extra\` 列显示 \`Using index\`。`,
    difficulty: 'Medium',
    tags: ['MySQL', '索引'],
  },
  {
    id: '141',
    category: 'redis',
    title: 'Redis 的跳表 (SkipList) 是什么？',
    answer: `1. **定义**：一种有序的数据结构，通过在每个节点中维持多个指向其他节点的指针，达到快速访问的目的。
2. **应用**：ZSet 的底层实现。
3. **优点**：查询复杂度平均 O(log n)，实现比红黑树简单，范围查询效率高。`,
    difficulty: 'Hard',
    tags: ['Redis', '数据结构'],
  },
  {
    id: '143',
    category: 'algorithms',
    title: '如何判断一个数是 2 的幂次方？',
    answer: `\`\`\`java
public boolean isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}
\`\`\`
**原理**：2 的幂次方的二进制表示中只有一个 1。`,
    difficulty: 'Easy',
    tags: ['算法', '位运算'],
  },
  {
    id: '144',
    category: 'scenarios',
    title: '如何实现一个简单的限流算法？',
    answer: `1. **固定窗口**：简单但有临界突刺问题。
2. **滑动窗口**：平滑一些，Sentinel 采用。
3. **漏桶算法**：强制平滑流出，无法应对突发流量。
4. **令牌桶算法**：允许一定程度的突发流量，Guava RateLimiter 采用。`,
    difficulty: 'Medium',
    tags: ['架构', '限流'],
  },
];
