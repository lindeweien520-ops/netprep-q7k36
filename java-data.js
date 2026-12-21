const bank=[
 [
  {
   "q": "下列选项中，对于使用Spring Bean注册Java Web三大组件描述错误的是（）。",
   "o": [
    "在Spring Boot项目中，会自动将Spring容器中的Servlet、Filter、Listener实例注册为Web服务器中对应的组件。",
    "使用Spring Bean注册自定义的Servlet时，Servlet对应的映射地址为“Bean名称+/”。",
    "Filter的映射地址则默认为“/”。",
    "使用Spring Bean注册自定义Servlet时，需要两个及以上的Servlet。"
   ],
   "k": 2,
   "src": [
    1
   ],
   "tag": "作业1 · 第1题",
   "origin": "平台答案",
   "a": "平台答案\nFilter 默认映射 /*，题中写成了 /。本题按平台判分，D 的表述也不严谨。"
  },
  {
   "q": "下列选项中，Spring Boot整合Spring MVC实现文件上传时，默认的单个文件上传限制是（）。",
   "o": [
    "1M",
    "5M",
    "8M",
    "10M"
   ],
   "k": 0,
   "src": [
    1
   ],
   "tag": "作业1 · 第2题",
   "origin": "平台答案",
   "a": "平台答案\n单个文件默认上限 1 MB，注意区分整个请求的大小限制。"
  },
  {
   "q": "下列选项中，Spring Boot默认的错误信息解析器是（）。",
   "o": [
    "ErrorPageCustomizer",
    "BasicErrorController",
    "DefaultErrorViewResolver",
    "DefaultErrorAttributes"
   ],
   "k": 2,
   "src": [
    1
   ],
   "tag": "作业1 · 第3题",
   "origin": "平台答案",
   "a": "平台答案\nDefaultErrorViewResolver 解析错误视图，BasicErrorController 处理错误请求。"
  },
  {
   "q": "下列选项中，为使用Spring Bean注册自定义Servlet时，Servlet对应的映射地址的是（）。",
   "o": [
    "Bean名称+/",
    "Bean名称+/*",
    "/",
    "/*"
   ],
   "k": 0,
   "src": [
    1
   ],
   "tag": "作业1 · 第4题",
   "origin": "平台答案",
   "a": "平台答案\n多个 Servlet 注册时按 Bean 名区分路径，按原题选 A。"
  },
  {
   "q": "下列选项中，对于Spring Boot项目的环境要求描述错误的是（）。",
   "o": [
    "Spring Boot 2.7.6需要Java 7及以上版本进行支撑。",
    "Spring Boot对项目构建工具提供了构建支持。",
    "Spring Boot 2.7.6官方声明只支持Maven进行项目构建。",
    "Spring Boot 2.7.6官方声明使用Maven进行项目构建时，Maven的版本需要3.6及以上版本。"
   ],
   "k": 2,
   "src": [
    1
   ],
   "tag": "作业1 · 第5题",
   "origin": "平台答案",
   "a": "平台答案\n平台选 C，Spring Boot 也支持 Gradle。题中 Java 7 的说法也有问题，课程版本至少需要 Java 8。"
  },
  {
   "q": "下列选项中，在Spring Boot配置文件中用于激活指定Profile的属性是（）。",
   "o": [
    "spring.config.activate.on-profile",
    "spring.profiles.active",
    "server.port",
    "spring.application.name"
   ],
   "k": 1,
   "src": [
    1
   ],
   "tag": "作业1 · 第6题",
   "origin": "平台答案",
   "a": "平台答案\nspring.profiles.active 激活环境，server.port 指定端口。"
  },
  {
   "q": "下列选项中，关于Spring Boot概述错误的是（）。",
   "o": [
    "使用Spring Boot开发程序时，几乎可以实现开箱即用。",
    "Spring Boot框架本身并不提供Spring框架的核心特性以及扩展功能。",
    "Spring Boot是替代Spring框架的解决方案。",
    "Spring Boot集成了大量常用的第三方库配置。"
   ],
   "k": 2,
   "src": [
    1
   ],
   "tag": "作业1 · 第7题",
   "origin": "平台答案",
   "a": "平台答案\nSpring Boot 基于 Spring，简化项目配置。"
  },
  {
   "q": "下列选项中，对于Spring Initializr，以及使用Spring Initializr方式构建Spring Boot项目的说法错误的是（）。",
   "o": [
    "Spring Initializr是一个可以初始化Spring Boot项目的工具。",
    "使用Spring Initializr初始化的Spring Boot项目包含了Spring Boot基本的项目结构。",
    "只能在项目初始化之后对项目所需要的依赖进行添加。",
    "使用Spring Initializr方式构建Spring Boot项目时，需要确保所在主机处于联网状态下，否则将构建失败。"
   ],
   "k": 2,
   "src": [
    1
   ],
   "tag": "作业1 · 第8题",
   "origin": "平台答案",
   "a": "平台答案\n创建项目时就可以勾选依赖。"
  },
  {
   "q": "下列选项中，关于WebMvcConfigurer接口的描述错误的是（）。",
   "o": [
    "addResourceHandlers()方法不可以添加资源路径映射的真实路径。",
    "addViewControllers()方法中可以添加访问路径和视图的映射。",
    "addInterceptors()方法可以添加拦截器。",
    "通过配置类实现静态资源映射时，配置类需要实现WebMvcConfigurer接口。"
   ],
   "k": 0,
   "src": [
    1
   ],
   "tag": "作业1 · 第9题",
   "origin": "平台答案",
   "a": "平台答案\naddResourceHandlers 可指定 URL 映射和资源位置。"
  },
  {
   "q": "下列选项中，在application.yml文件中配置属性描述错误的是（）。",
   "o": [
    "使用“Key: Value”的形式表示一对键值对。",
    "Value之前包含一个英文空格，但是该空格可以省略。",
    "默认情况下字符串是不需要使用单引号或双引号。",
    "当YAML配置文件中配置的属性为数组类型或单列集合时，可以使用缩进式写法和行内式写法。"
   ],
   "k": 1,
   "src": [
    1
   ],
   "tag": "作业1 · 第10题",
   "origin": "平台答案",
   "a": "平台答案\nYAML 的键值分隔冒号后需要空格。"
  },
  {
   "q": "下列选项中，IDEA中将Spring Boot打包的命令和插件说法错误的是（）。",
   "o": [
    "Spring Boot中内置了Maven打包插件，不需要在项目中手动添加插件。",
    "clean命令可以清除所有在构建过程中生成的文件。",
    "test命令可以使用合适的单元测试框架来测试编译的源代码。",
    "package命令可以完成项目编译、单元测试、打包功能。"
   ],
   "k": 0,
   "src": [
    1
   ],
   "tag": "作业1 · 第11题",
   "origin": "平台答案",
   "a": "平台答案\n打可执行包要配置 Spring Boot Maven 插件，package 是打包阶段。"
  },
  {
   "q": "下列选项中，对Spring Boot中引入配置文件描述错误的是（）。",
   "o": [
    "对于加载自定义配置文件的需求，可以使用@PropertySource注解来实现。",
    "@PropertySource注解标注在类上，可以指定引入的配置文件的位置和名称。",
    "Spring Boot默认可以自动识别XML配置文件。",
    "使用@ImportResource注解可以加载XML配置文件。"
   ],
   "k": 2,
   "src": [
    1
   ],
   "tag": "作业1 · 第12题",
   "origin": "平台答案",
   "a": "平台答案\n使用 @ImportResource 显式加载 XML。"
  },
  {
   "q": "下列选项中，对于Spring Boot自动装配时对应注解的作用描述错误的是（）。",
   "o": [
    "@SpringBootConfiguration标注当前类是一个配置类。",
    "@EnableAutoConfiguration可以关闭Spring Boot的自动配置。",
    "@ComponentScan注解是一个组件包扫描器。",
    "被@SpringBootApplication标注的类可以被扫描到Spring的IoC容器中。"
   ],
   "k": 1,
   "src": [
    1
   ],
   "tag": "作业1 · 第13题",
   "origin": "平台答案",
   "a": "平台答案\n@EnableAutoConfiguration 开启自动配置。"
  },
  {
   "q": "下列选项中，对于application.yml中配置属性的规则描述错误的是（）。",
   "o": [
    "使用缩进表示层级关系。",
    "可以使用Tab键进行缩进。",
    "同级元素必须左侧对齐。",
    "大小写敏感。"
   ],
   "k": 1,
   "src": [
    1
   ],
   "tag": "作业1 · 第14题",
   "origin": "平台答案",
   "a": "平台答案\nYAML 缩进用空格，同级对齐。"
  },
  {
   "q": "下列选项中，对于Spring MVC自动配置特性描述错误的是（）。",
   "o": [
    "引入了视图解析器 ContentNegotiatingViewResolver和BeanNameViewResolver。",
    "不支持静态资源。",
    "支持使用HttpMessageConverters消息转换器。",
    "支持静态项目首页index.html。"
   ],
   "k": 1,
   "src": [
    1
   ],
   "tag": "作业1 · 第15题",
   "origin": "平台答案",
   "a": "平台答案\nSpring MVC 支持静态资源，例如 static 目录中的文件。"
  },
  {
   "q": "下列选项中，关于Spring Data的接口描述错误的是（）",
   "o": [
    "Repository接口提供了各种增删改查方法。",
    "CrudRepository接口继承Repository接口，提供了各种增删改查方法。",
    "PagingAndSortingRepository接口继承CrudRepository接口，增加了分页和排序功能的方法。",
    "QueryByExampleExecutor接口是进行条件封装查询的顶级父接口。"
   ],
   "k": 0,
   "src": [
    2
   ],
   "tag": "作业2 · 第1题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\nRepository 是标记接口，CrudRepository 提供增删改查。"
  },
  {
   "q": "下列选项中，关于Thymeleaf的属性说法错误的是（）。",
   "o": [
    "th:text用于文本替换，转义特殊字符",
    "th:utext根据条件判断是否需要展示此标签",
    "th:action用于指定表单提交地址",
    "th:href用于设定链接地址"
   ],
   "k": 1,
   "src": [
    2
   ],
   "tag": "作业2 · 第2题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\nth:utext 输出未转义文本，条件显示用 th:if。"
  },
  {
   "q": "下列选项中，关于Thymeleaf的表达式描述错误的是（）。",
   "o": [
    "变量表达式中也使用内置对象直接访问内置对象的属性。",
    "选择表达式是对整个应用环境的变量进行映射。",
    "在#{}中指定配置文件中的Key，则会在页面中显示配置文件中Key对应的Value。",
    "Thymeleaf会将链接表达式中开头的斜杠(/)，解析为当前工程的上下文路径ContextPath。"
   ],
   "k": 1,
   "src": [
    2
   ],
   "tag": "作业2 · 第3题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\n*{} 针对选定对象，通常与 th:object 配合。"
  },
  {
   "q": "下列选项中，RedisTemplate获取操作String类型数据的对象的方法是（）。",
   "o": [
    "opsForValue()",
    "opsForList()",
    "opsForSet()",
    "opsForZSet()"
   ],
   "k": 0,
   "src": [
    2
   ],
   "tag": "作业2 · 第4题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\n字符串操作用 opsForValue()，列表用 opsForList()。"
  },
  {
   "q": "下列选项中，使用MyBatis-Plus时在实体类所使用的注解说明错误的是（）。",
   "o": [
    "MyBatis-Plus默认开启驼峰命名映射",
    "使用@TableName指定当前实体类对应的数据表名称，建立实体类和数据表的映射关系",
    "使用@TableField注解指定对应的字段名",
    "实体类的属性名称和字段名称必须保持一致"
   ],
   "k": 3,
   "src": [
    2,
    4
   ],
   "tag": "作业2 · 第5题 / 大纲 P19 · 单选8",
   "origin": "大纲核对 · 按作业选项顺序",
   "a": "大纲核对 · 按作业选项顺序\nMyBatis-Plus 默认开启驼峰与下划线自动映射；@TableName 指定表名、@TableField 指定字段名。属性名与字段名不一致时用 @TableField 建立映射即可，并非“必须保持一致”，故 D 错误。"
  },
  {
   "q": "下列选项中，用于文本替换，并且替换时可以转义特殊字符的Thymeleaf属性是（）。",
   "o": [
    "th:text",
    "th:utext",
    "th:with",
    "th:object"
   ],
   "k": 0,
   "src": [
    2
   ],
   "tag": "作业2 · 第6题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\nth:text 转义特殊字符，th:utext 保留 HTML。"
  },
  {
   "q": "下列选项中，用于根据条件判断是否需要展示当前标签的Thymeleaf属性是（）。",
   "o": [
    "th:each",
    "th:if",
    "th:value",
    "th:object"
   ],
   "k": 1,
   "src": [
    2
   ],
   "tag": "作业2 · 第7题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\nth:if 判断是否显示，th:each 遍历集合。"
  },
  {
   "q": "下列选项中，关于Wrapper的like()方法的作用描述正确的是（）。",
   "o": [
    "用于匹配字段的值在指定组合中的记录。",
    "用于匹配字段中值大于某个值的记录。",
    "用于模糊匹配字段中的值",
    "用于匹配字段中值大于或等于某个值的记录"
   ],
   "k": 2,
   "src": [
    2
   ],
   "tag": "作业2 · 第8题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\nlike 对应 SQL 模糊匹配，例如 LIKE &#x27;%李%&#x27;。"
  },
  {
   "q": "下列选项中，Spring Data JPA底层默认的使用的ORM框架的是（）。",
   "o": [
    "Hibernate",
    "OpenJPA",
    "MyBatis",
    "EclipseLink"
   ],
   "k": 0,
   "src": [
    2
   ],
   "tag": "作业2 · 第9题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\n本课程的 Spring Data JPA 默认使用 Hibernate。"
  },
  {
   "q": "下列选项中，Thymeleaf的链接表达式是（）。",
   "o": [
    "${title}",
    "*{username}",
    "#{location}",
    "@{/bootstrap.css}"
   ],
   "k": 3,
   "src": [
    2,
    4
   ],
   "tag": "作业2 · 第10题 / 大纲 P15 · 单选4",
   "origin": "大纲核对 · 按作业选项顺序",
   "a": "大纲核对 · 按作业选项顺序\nThymeleaf 四大标准表达式：${...} 变量表达式、*{...} 选择表达式、#{...} 消息（国际化）表达式、@{...} 链接（URL）表达式。链接表达式 @{/bootstrap.css} 会自动拼接应用上下文路径。"
  },
  {
   "q": "下列选项中，对于Thymeleaf的内置对象描述错误的是（）。",
   "o": [
    "#request对应HttpServletRequest对象。",
    "#response对应HttpServletResponse对象。",
    "#session对应HttpSession对象。",
    "#servletContext对应上下文变量。"
   ],
   "k": 3,
   "src": [
    2
   ],
   "tag": "作业2 · 第11题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\n课程使用的 Thymeleaf 3.0 中，#servletContext 对应 ServletContext 对象。"
  },
  {
   "q": "下列选项中，Thymeleaf内置的字符串工具对象是（）。",
   "o": [
    "#strings",
    "#numbers",
    "#lists",
    "#maps"
   ],
   "k": 0,
   "src": [
    2
   ],
   "tag": "作业2 · 第12题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\n字符串工具对象用复数 #strings。"
  },
  {
   "q": "下列选项中，Wrapper用于给指定字段进行分组的方法是（）。",
   "o": [
    "groupBy()",
    "between()",
    "like()",
    "ge()"
   ],
   "k": 0,
   "src": [
    2
   ],
   "tag": "作业2 · 第13题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\ngroupBy 对应 SQL 的 GROUP BY。"
  },
  {
   "q": "下列选项中，关于Thymeleaf的描述错误的是（）。",
   "o": [
    "Thymeleaf是采用Python语言编写的模板引擎。",
    "Thymeleaf可用于非Web环境中的应用开发。",
    "Thymeleaf浏览器可以直接打开模板文件。",
    "Thymeleaf是Spring Boot官方推荐使用的模板引擎。"
   ],
   "k": 0,
   "src": [
    2
   ],
   "tag": "作业2 · 第14题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\nThymeleaf 是 Java 模板引擎。"
  },
  {
   "q": "下列选项中，对于JpaRepository接口描述正确的是（）。",
   "o": [
    "JpaRepository接口同时继承了PagingAndSortingRepository接口和QueryByExampleExecutor接口。",
    "JpaRepository接口是进行条件封装查询的顶级父接口",
    "JpaRepository接口是一个空接口。",
    "JpaRepository接口不查找和删除的方法"
   ],
   "k": 0,
   "src": [
    2,
    4
   ],
   "tag": "作业2 · 第15题 / 大纲 P16 · 单选5",
   "origin": "大纲核对 · 按作业选项顺序",
   "a": "大纲核对 · 按作业选项顺序\n课程版本的 JpaRepository 支持分页、排序和示例查询。"
  },
  {
   "q": "下列选项中，对于@CacheEvict注解的属性说明错误的是（）。",
   "o": [
    "allEntries属性表示是否清除指定缓存空间中的所有缓存数据。",
    "设置allEntries属性时，默认删除缓存空间中的所有缓存数据。",
    "beforeInvocation属性表示是否在方法执行之前进行缓存清除。",
    "设置beforeInvocation属性时，默认在执行方法后再进行缓存清除"
   ],
   "k": 1,
   "src": [
    3
   ],
   "tag": "作业3 · 第1题",
   "origin": "平台答案",
   "a": "平台答案\nallEntries 默认 false，只清除指定键。beforeInvocation 默认 false，方法成功后清除。"
  },
  {
   "q": "下列选项中，用于更新缓存数据的声明式缓存注解是（）。",
   "o": [
    "@Cacheable",
    "@CachePut",
    "@CacheEvict",
    "@Caching"
   ],
   "k": 1,
   "src": [
    3
   ],
   "tag": "作业3 · 第2题",
   "origin": "平台答案",
   "a": "平台答案\n@CachePut 执行方法并更新缓存，@CacheEvict 删除，@Caching 组合规则。"
  },
  {
   "q": "下列选项中，Spring Boot项目的全局配置文件中，用于指定缓存存活时间的属性是（）。",
   "o": [
    "use-key-prefix",
    "key-prefix",
    "cache-null-values",
    "time-to-live"
   ],
   "k": 3,
   "src": [
    3
   ],
   "tag": "作业3 · 第3题",
   "origin": "平台答案",
   "a": "平台答案\ntime-to-live 表示缓存有效期。"
  },
  {
   "q": "下列选项中，Cache缓存使用SpEL表达式表示当前被调用的方法名的是（）。",
   "o": [
    "#root.methodName",
    "#root.method.name",
    "#root.target",
    "#root.args[0]"
   ],
   "k": 0,
   "src": [
    3
   ],
   "tag": "作业3 · 第4题",
   "origin": "平台答案",
   "a": "平台答案\n平台选 A。#root.methodName 直接表示方法名，B 也可以通过方法对象取名。"
  },
  {
   "q": "下列选项中，Spring Security处理所有身份验证请求的类是（）。",
   "o": [
    "AuthenticationManager",
    "AuthenticationProvider",
    "UserDetails",
    "AccessDecisionManager"
   ],
   "k": 0,
   "src": [
    3
   ],
   "tag": "作业3 · 第5题",
   "origin": "平台答案",
   "a": "平台答案\nAuthenticationManager 是认证入口，AccessDecisionManager 负责授权决策。"
  },
  {
   "q": "下列选项中，Spring Security负责获取用户详细信息的接口是（）。",
   "o": [
    "Authentication",
    "AuthenticationProvider",
    "UserDetails",
    "AccessDecisionManager"
   ],
   "k": 2,
   "src": [
    3
   ],
   "tag": "作业3 · 第6题",
   "origin": "平台答案",
   "a": "平台答案\n平台选 C。UserDetails 表示用户信息，真正加载信息的 UserDetailsService 未列在选项中。"
  },
  {
   "q": "下列选项中，Spring Security安全标签authorize属性的作用是（）。",
   "o": [
    "指定当前认证的用户角色",
    "指定当前认证的用户权限",
    "验证用户是否认证",
    "以上都错误"
   ],
   "k": 0,
   "src": [
    3
   ],
   "tag": "作业3 · 第7题",
   "origin": "平台答案",
   "a": "平台答案\n平台选 A。hasRole 用于角色判断，sec:authorize 也可以使用其他安全表达式。"
  },
  {
   "q": "下列选项中，对于Spring Security属于的框架说法正确的是（）。",
   "o": [
    "一个开源的安全框架",
    "一个Java Web框架",
    "一个ORM框架",
    "一个Web服务框架"
   ],
   "k": 0,
   "src": [
    3
   ],
   "tag": "作业3 · 第8题",
   "origin": "平台答案",
   "a": "平台答案\nSpring Security 是开源安全框架。"
  },
  {
   "q": "下列选项中，HttpSecurity类开启基于表单的用户登录的方法是（）。",
   "o": [
    "authorizeRequests()",
    "formLogin()",
    "logout()",
    "rememberMe()"
   ],
   "k": 1,
   "src": [
    3
   ],
   "tag": "作业3 · 第9题",
   "origin": "平台答案",
   "a": "平台答案\nformLogin 开启表单登录，logout 支持退出，rememberMe 支持记住我。"
  },
  {
   "q": "下列选项中，@CacheEvict注解用于设置是否清除指定缓存空间中的所有缓存数据的注解是（）。",
   "o": [
    "allEntries",
    "beforeInvocation",
    "value",
    "condition"
   ],
   "k": 0,
   "src": [
    3
   ],
   "tag": "作业3 · 第10题",
   "origin": "平台答案",
   "a": "平台答案\nallEntries 控制范围，beforeInvocation 控制清除时机。"
  },
  {
   "q": "下列选项中，对于Spring Security的作用描述正确的是（）。",
   "o": [
    "集成其他Spring框架。",
    "提供用户认证和授权功能。",
    "管理Spring应用程序的依赖关系。",
    "管理开源库的版本控制。"
   ],
   "k": 1,
   "src": [
    3
   ],
   "tag": "作业3 · 第11题",
   "origin": "平台答案",
   "a": "平台答案\n认证确认身份，授权判断操作权限。"
  },
  {
   "q": "下列选项中，对于Spring Security中的JDBC身份认证说法错误的是（）。",
   "o": [
    "只能使用BcryptPasswordEncoder作为密码编译器。",
    "需要将密码编译器与数据库中用户密码加密方式保持一致。",
    "需要加载JDBC进行认证连接的数据源DataSource。",
    "需要通过用户名username查询用户信息和用户权限。"
   ],
   "k": 0,
   "src": [
    3
   ],
   "tag": "作业3 · 第12题",
   "origin": "平台答案",
   "a": "平台答案\n密码编码器有多种，必须与存储密码的编码方式匹配。"
  },
  {
   "q": "下列选项中，Spring Security负责进行授权决策的是（）。",
   "o": [
    "AuthenticationManager",
    "AuthenticationProvider",
    "UserDetails",
    "AccessDecisionManager"
   ],
   "k": 3,
   "src": [
    3
   ],
   "tag": "作业3 · 第13题",
   "origin": "平台答案",
   "a": "平台答案\n按课程版本，AccessDecisionManager 负责授权决策。"
  },
  {
   "q": "Spring Boot “起步依赖(starter)” 的核心作用是?",
   "o": [
    "自动生成数据库表",
    "把一组相关依赖统一封装，简化 Maven 引入",
    "自动编写业务代码",
    "加密配置文件"
   ],
   "k": 1,
   "src": [
    4
   ],
   "tag": "大纲 P12 · 单选1",
   "origin": "大纲答案",
   "a": "大纲答案\n起步依赖（starter）把某一场景所需的一组依赖坐标统一封装为一个依赖，引入后自动传递引入相关 jar，避免逐个声明与维护版本，从而简化 Maven 配置。它不生成数据库表、不编写业务代码，也不加密配置文件。"
  },
  {
   "q": "以下关于Spring Boot配置文件属性注入说法，正确的是（）。",
   "o": [
    "使用@ConfigurationProperties注解可以批量注入各种类型属性值",
    "使用@Value注解需要逐个注入各种类型属性值",
    "使用@ConfigurationProperties和@Value注解注入属性值需要设置属性Set方法",
    "以上说法都错误"
   ],
   "k": 0,
   "src": [
    4
   ],
   "tag": "大纲 P13 · 单选2",
   "origin": "大纲答案",
   "a": "大纲答案\n@ConfigurationProperties 支持按前缀批量绑定，且支持松散绑定、List/Map/对象等复杂类型与 JSR303 校验；@Value 逐个注入、不支持松散绑定与复杂类型封装，故“各种类型”表述不准确。二者都不强制要求 setter（@Value 可直接注入字段），C 错。"
  },
  {
   "q": "关于请求转发（forward）与重定向（redirect），说法正确的是？",
   "o": [
    "重定向属于服务器内部跳转，地址栏不变",
    "请求转发会产生两次 HTTP 请求",
    "请求转发共享同一个 request 对象",
    "重定向无法携带参数"
   ],
   "k": 2,
   "src": [
    4
   ],
   "tag": "大纲 P14 · 单选3",
   "origin": "大纲答案",
   "a": "大纲答案\n请求转发（forward）是服务器内部跳转，只有一次 HTTP 请求，共享同一个 request 对象，地址栏不变；重定向（redirect）是客户端跳转，产生两次请求，地址栏改变，但可通过 URL 参数携带数据。故 C 正确。"
  },
  {
   "q": "以下关于JPA中支持的方法名关键字，错误的是（）",
   "o": [
    "LessThanEqual",
    "NotNull",
    "StartingWith",
    "SortBy"
   ],
   "k": 3,
   "src": [
    4
   ],
   "tag": "大纲 P17 · 单选6",
   "origin": "大纲答案",
   "a": "大纲答案\nSpring Data JPA 方法名关键字包含 LessThanEqual（≤）、NotNull/IsNotNull（非空）、StartingWith（前缀匹配）等；排序关键字是 OrderBy，没有 SortBy，排序通常通过 Sort / Pageable 参数实现。故 D 错误。"
  },
  {
   "q": "在JPA中,实体类通常需要一个无参的构造函数吗?（ ）",
   "o": [
    "是,JPA实体类需要一个无参的构造函数。",
    "只有在使用POJO时需要构造函数。",
    "只有在使用Spring框架时需要构造函数。",
    "否,JPA实体类不需要构造函数。"
   ],
   "k": 0,
   "src": [
    4
   ],
   "tag": "大纲 P18 · 单选7",
   "origin": "大纲答案",
   "a": "大纲答案\nJPA 通过反射调用无参构造函数实例化实体对象，因此实体类必须提供 public 或 protected 的无参构造（显式声明或未定义其他构造时默认生成），否则运行时报错。"
  },
  {
   "q": "下列关于Spring Boot中提供的缓存管理的相关注解的说法，正确的是（ ）。",
   "o": [
    "@EnableCaching是Spring Boot框架提供的用于开启基于注解的缓存支持",
    "@Cacheable注解作用于方法上，用来对查询结果进行缓存，先查询方法，在查询缓存。",
    "@CacheEvict注解用于更新缓存数据",
    "@CacheConfig注解使用在类上，主要用于统筹管理类中所有使用@Cacheable、@CachePut和@CacheEvict注解标注方法中的公共属性"
   ],
   "k": 3,
   "src": [
    4
   ],
   "tag": "大纲 P20 · 单选9",
   "origin": "大纲答案",
   "a": "大纲答案\n@Cacheable 先查缓存、未命中才执行方法并回填（B 顺序颠倒）；@CacheEvict 用于移除缓存，@CachePut 才用于更新（C 错）；@EnableCaching 实为 Spring Framework 提供、Spring Boot 继承。@CacheConfig 在类上统筹公共缓存属性，D 正确。"
  },
  {
   "q": "下列选项中，关于Spring Boot默认缓存方案说法错误的是（）。",
   "o": [
    "Spring Boot继承了Spring框架的缓存管理功能。",
    "Spring的缓存机制将提供的缓存作用于Java方法上。",
    "Spring的默认的缓存方案通过Cache和CacheManager接口统一不同的缓存技术。",
    "Spring中的Cache接口制定了管理Cache的规则。"
   ],
   "k": 3,
   "src": [
    4
   ],
   "tag": "大纲 P21 · 单选10",
   "origin": "大纲答案",
   "a": "大纲答案\nSpring 通过 Cache 和 CacheManager 接口统一不同缓存技术，缓存作用于 Java 方法；Spring Boot 继承该缓存管理功能。制定“管理 Cache 规则”的是 CacheManager，而非 Cache 接口本身，故 D 错误。"
  },
  {
   "q": "下列关于使用JDBC身份认证方式创建用户/权限表以及初始化数据性说法，错误的是（ ）。",
   "o": [
    "用户表中的用户名username必须唯一",
    "创建用户表时，必须额外定义一个tinyint类型的字段，表示用户是否有效的valid字段",
    "初始化用户表数据时，插入的用户密码必须是对应编码器编码后的密码",
    "只能使用BcryptPasswordEncoder作为密码编译器。"
   ],
   "k": 3,
   "src": [
    4
   ],
   "tag": "大纲 P22 · 单选11",
   "origin": "大纲答案",
   "a": "大纲答案\nSpring Security 提供 BCryptPasswordEncoder、DelegatingPasswordEncoder 等多种实现，并非“只能”用 BCrypt，D 错误。用户名需唯一、密码需编码后存储均正确。"
  },
  {
   "q": "在 RabbitMQ 中，负责接收生产者发送的消息并按分发规则路由到队列的组件是（ ）。",
   "o": [
    "Queue（队列）",
    "Binding（绑定）",
    "Channel（信道）",
    "Exchange（交换机）"
   ],
   "k": 3,
   "src": [
    4
   ],
   "tag": "大纲 P23 · 单选12",
   "origin": "大纲答案",
   "a": "大纲答案\nRabbitMQ 中 Exchange（交换机）接收生产者消息，按绑定规则路由到队列；Queue 存储消息，Binding 定义交换机与队列的绑定关系，Channel 是连接内的虚通道。故 D 正确。"
  },
  {
   "q": "@Async 标注的异步方法如果有返回值，返回值类型必须是（ ）。",
   "o": [
    "String",
    "int",
    "void",
    "Future"
   ],
   "k": 3,
   "src": [
    4
   ],
   "tag": "大纲 P24 · 单选13",
   "origin": "大纲答案",
   "a": "大纲答案\n@Async 异步方法有返回值时必须返回 Future&lt;T&gt;（常用 CompletableFuture&lt;T&gt;），调用方通过 get() 获取结果；void 表示不关心结果，String/int 等普通类型无法承载异步结果。故 D 正确。"
  }
 ],
 [
  {
   "q": "在Spring Boot中可以将Profile配置在多个文件中。",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    1
   ],
   "tag": "作业1 · 第16题",
   "origin": "平台答案",
   "a": "平台答案\n可将环境配置拆到 application-dev 和 application-prod 等文件中。"
  },
  {
   "q": "Spring Boot项目不需要打成WAR包再部署到Web容器。",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    1
   ],
   "tag": "作业1 · 第17题",
   "origin": "平台答案",
   "a": "平台答案\n内嵌容器支持直接运行可执行 JAR。"
  },
  {
   "q": "默认情况下，application.properties文件中配置的字符串必须使用单引号或双引号进行修饰。",
   "o": [
    "对",
    "错"
   ],
   "k": 1,
   "src": [
    1
   ],
   "tag": "作业1 · 第18题",
   "origin": "平台答案",
   "a": "平台答案\n普通字符串可以不加引号。"
  },
  {
   "q": "在Spring Boot应用中引入spring-boot-starter-web启动器后，即使不进行任何配置，也会自行配置视图解析器。",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    1
   ],
   "tag": "作业1 · 第19题",
   "origin": "平台答案",
   "a": "平台答案\nWeb 起步依赖会触发 MVC 自动配置。"
  },
  {
   "q": "@Value注解支持SpEL表达式进行Bean的属性值注入。",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    1
   ],
   "tag": "作业1 · 第20题",
   "origin": "平台答案",
   "a": "平台答案\n@Value 可用 #{} 计算表达式。"
  },
  {
   "q": "Spring Boot官方提供了和MyBatis-Plus整合后对应的依赖启动器。",
   "o": [
    "对",
    "错"
   ],
   "k": 1,
   "src": [
    2,
    4
   ],
   "tag": "作业2 · 第16题 / 大纲 P25 · 判断6",
   "origin": "大纲核对 · 按作业选项顺序",
   "a": "大纲核对 · 按作业选项顺序\nmybatis-plus-boot-starter 由 MyBatis-Plus 项目维护，并非 Spring Boot 官方提供的 starter。"
  },
  {
   "q": "Repository接口中提供了各种增删改查方法。",
   "o": [
    "对",
    "错"
   ],
   "k": 1,
   "src": [
    2
   ],
   "tag": "作业2 · 第17题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\nRepository 是标记接口。"
  },
  {
   "q": "Spring Data中自定义查询方法的方法名遵守特定的规则后，不需要提供方法实现体，Spring Data自动为这些方法生成查询语句。",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    2
   ],
   "tag": "作业2 · 第18题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\n框架可以根据符合规则的方法名生成查询。"
  },
  {
   "q": "MyBatis-Plus需要使用@Entity注解标注实体类。",
   "o": [
    "对",
    "错"
   ],
   "k": 1,
   "src": [
    2
   ],
   "tag": "作业2 · 第19题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\n@Entity 属于 JPA，MyBatis-Plus 可用 @TableName。"
  },
  {
   "q": "通过Thymeleaf的标准表达式可以获取Web Context中的请求参数、请求属性、会话属性、应用属性等数据。",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    2
   ],
   "tag": "作业2 · 第20题",
   "origin": "参考推断，平台未公布答案",
   "a": "参考推断，平台未公布答案\n标准表达式可访问 Web 上下文中的参数和对象。"
  },
  {
   "q": "Redis既可以做数据库使用，也可以做缓存使用。",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    3
   ],
   "tag": "作业3 · 第14题",
   "origin": "平台答案",
   "a": "平台答案\nRedis 可作数据库，也可缓存热点数据。"
  },
  {
   "q": "JDBC身份认证是通过JDBC连接数据库，基于数据库中已有的用户信息进行身份认证。",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    3
   ],
   "tag": "作业3 · 第15题",
   "origin": "平台答案",
   "a": "平台答案\nJDBC 认证读取数据库中的用户信息。"
  },
  {
   "q": "Spring Security用户退出后默认不会清除用户认证信息。",
   "o": [
    "对",
    "错"
   ],
   "k": 1,
   "src": [
    3
   ],
   "tag": "作业3 · 第16题",
   "origin": "平台答案",
   "a": "平台答案\n默认退出时会清除认证信息。"
  },
  {
   "q": "使用Spring Security时,受保护的Web资源将被SecurityFilterChain中FilterSecurityInterceptor的实例对象拦截。",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    3
   ],
   "tag": "作业3 · 第17题",
   "origin": "平台答案",
   "a": "平台答案\n按课程的 authorizeRequests 配置判断。其他配置可能使用 AuthorizationFilter。"
  },
  {
   "q": "标注@Cacheable注解的方法执行时，会先进行查询缓存，如果查询到缓存数据，则不执行该方法。 （ ）",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    3
   ],
   "tag": "作业3 · 第18题",
   "origin": "平台答案",
   "a": "平台答案\n正常命中缓存时直接返回结果，跳过方法体。"
  },
  {
   "q": "@Cacheable注解的value和cacheNames属性作用相同，且要二选一使用。 （ ）",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    3
   ],
   "tag": "作业3 · 第19题",
   "origin": "平台答案",
   "a": "平台答案\nvalue 和 cacheNames 是别名，指定缓存名时通常任选其一。"
  },
  {
   "q": "Spring Security自定义身份认证后，项目启动时不会在控制台中输出Spring Security生成的随机密码。 （ ）",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    3
   ],
   "tag": "作业3 · 第20题",
   "origin": "平台答案",
   "a": "平台答案\n按自定义 UserDetailsService 替代默认用户配置的情形判断。仅改登录页面仍可能生成密码。"
  },
  {
   "q": "注解@ComponentScan是一个组件包扫描器，主要作用是扫描所有包及其子包下所有注解类文件作Spring Bean组件。",
   "o": [
    "对",
    "错"
   ],
   "k": 1,
   "src": [
    4
   ],
   "tag": "大纲 P25 · 判断1",
   "origin": "大纲答案",
   "a": "大纲答案\n@ComponentScan 默认只扫描配置类所在包及其子包；扫描其他包需显式指定 basePackages。"
  },
  {
   "q": "Pivotal团队在原有Spring框架的基础上通过配置类的方式简化了Spring框架的使用，并开发了Spring Boot框架。",
   "o": [
    "对",
    "错"
   ],
   "k": 1,
   "src": [
    4
   ],
   "tag": "大纲 P25 · 判断2",
   "origin": "大纲答案",
   "a": "大纲答案\nSpring Boot 通过“约定优于配置”与自动配置简化使用，并非“通过配置类的方式”。"
  },
  {
   "q": "Spring Boot对一些技术框架进行了统一版本号管理，引入其他依赖文件不需要标注依赖文件版本号。",
   "o": [
    "对",
    "错"
   ],
   "k": 1,
   "src": [
    4
   ],
   "tag": "大纲 P25 · 判断3",
   "origin": "大纲答案",
   "a": "大纲答案\nBOM 统一管理的依赖无需写版本；未纳入 BOM 的第三方依赖仍需显式标注版本号，表述绝对化。"
  },
  {
   "q": "Spring Boot整合Redis时添加Redis对应依赖启动器不需要添加版本号。",
   "o": [
    "对",
    "错"
   ],
   "k": 0,
   "src": [
    4
   ],
   "tag": "大纲 P25 · 判断4",
   "origin": "大纲答案",
   "a": "大纲答案\nspring-boot-starter-data-redis 已由 spring-boot-dependencies（BOM）统一管理版本，无需手写。"
  },
  {
   "q": "使用Spring Data JPA自定义Repository接口类时，必须继承JpaRepository&lt;T, ID&gt;接口。",
   "o": [
    "对",
    "错"
   ],
   "k": 1,
   "src": [
    4
   ],
   "tag": "大纲 P25 · 判断5",
   "origin": "大纲答案",
   "a": "大纲答案\n也可继承 CrudRepository、PagingAndSortingRepository 或用 @RepositoryDefinition，并非“必须”。"
  },
  {
   "q": "定义JDBC身份认证时，定义权限查询的SQL语句必须返回用户名、密码和权限几个字段信息。（ ）",
   "o": [
    "对",
    "错"
   ],
   "k": 1,
   "src": [
    4
   ],
   "tag": "大纲 P25 · 判断7",
   "origin": "大纲答案",
   "a": "大纲答案\n权限查询 SQL 通常返回用户名与权限字段即可，密码由用户查询获取，并非“必须”包含密码。"
  }
 ],
 [
  {
   "q": "简述你对Spring框架IOC思想的理解？",
   "a": "IOC（控制反转）把对象的创建与依赖关系管理交给 Spring 容器，由容器实例化并装配 Bean，通过依赖注入（构造器 / setter / 字段）把依赖注入组件；可降低耦合、便于测试与扩展。",
   "tag": "大纲 P26 · 问答1"
  },
  {
   "q": "Web 开发三大组件是哪三大组件，分别有什么用？",
   "a": "Servlet：处理 HTTP 请求与响应，是业务逻辑入口；Filter：在请求到达 Servlet 前、响应返回后做统一处理（编码、鉴权、日志）；Listener：监听应用 / 会话等生命周期事件（如 ContextLoaderListener 初始化 Spring 容器）。",
   "tag": "大纲 P26 · 问答2"
  },
  {
   "q": "简述你对JAVAEE企业级应用开发三层架构的理解？",
   "a": "表现层（Controller / 视图）接收请求并展示数据；业务逻辑层（Service）封装业务规则与事务；数据访问层（DAO / 持久层）负责数据库 CRUD。分层解耦、各司其职，便于维护与扩展。",
   "tag": "大纲 P26 · 问答3"
  },
  {
   "q": "简述你对持久层框架ORM思想的理解？",
   "a": "ORM（对象关系映射）通过注解 / XML 建立 Java 对象与数据库表的映射，把对象操作自动转换为 SQL，屏蔽 JDBC 细节。MyBatis-Plus、JPA / Hibernate 是典型持久层框架。",
   "tag": "大纲 P26 · 问答4"
  }
 ],
 [
  {
   "tag": "MySQL + Spring Boot · 自编练习",
   "q": "新建 Spring Boot 学生管理项目，列出依赖和启动类。用 MySQL 建立 school 库和 student 表，包含自增主键 id 和非空姓名 name，并配置数据源。",
   "a": "<pre>用 Spring Initializr 创建 Maven 项目，选择 Spring Web、Thymeleaf、MySQL Driver。按练习添加 Spring Data JPA 或 MyBatis-Plus。以下示例沿用课程 Spring Boot 2.7.6，省略导包。\n\nCREATE DATABASE school DEFAULT CHARACTER SET utf8mb4;\nUSE school;\nCREATE TABLE student (\n  id BIGINT PRIMARY KEY AUTO_INCREMENT,\n  name VARCHAR(50) NOT NULL\n);\n\napplication.properties\nspring.datasource.url=jdbc:mysql://localhost:3306/school\nspring.datasource.username=${DB_USER}\nspring.datasource.password=${DB_PASSWORD}\n\n@SpringBootApplication\npublic class App {\n  public static void main(String[] args) {\n    SpringApplication.run(App.class, args);\n  }\n}</pre>"
  },
  {
   "tag": "Spring MVC + Thymeleaf · 自编练习",
   "q": "已有 StudentService 的 findAll() 方法。编写 Controller 响应 GET /students，通过 Model 传递列表，并在 students.html 中逐行显示学号和姓名。",
   "a": "<pre>@Controller\npublic class StudentController {\n  private final StudentService service;\n  public StudentController(StudentService service) {\n    this.service = service;\n  }\n  @GetMapping(&quot;/students&quot;)\n  public String list(Model model) {\n    model.addAttribute(&quot;students&quot;, service.findAll());\n    return &quot;students&quot;;\n  }\n}\n\nsrc/main/resources/templates/students.html\n&lt;table&gt;\n  &lt;tr th:each=&quot;s : ${students}&quot;&gt;\n    &lt;td th:text=&quot;${s.id}&quot;&gt;&lt;/td&gt;\n    &lt;td th:text=&quot;${s.name}&quot;&gt;&lt;/td&gt;\n  &lt;/tr&gt;\n&lt;/table&gt;\n\n返回视图名用 @Controller。模型中的键要与页面变量一致。</pre>"
  },
  {
   "tag": "MyBatis-Plus · 自编练习",
   "q": "用 MyBatis-Plus 实现 student 表的实体映射和 Mapper，并查询姓名包含“李”的学生。",
   "a": "<pre>@TableName(&quot;student&quot;)\npublic class Student {\n  @TableId(type = IdType.AUTO)\n  private Long id;\n  private String name;\n  // 省略 getter 和 setter\n}\n\n@Mapper\npublic interface StudentMapper extends BaseMapper&lt;Student&gt; {}\n\n// 在已注入 StudentMapper mapper 的方法中\nQueryWrapper&lt;Student&gt; query = new QueryWrapper&lt;&gt;();\nquery.like(&quot;name&quot;, &quot;李&quot;);\nList&lt;Student&gt; rows = mapper.selectList(query);</pre>"
  },
  {
   "tag": "Spring Data JPA · 自编练习",
   "q": "改用 JPA 映射 student 表，主键 id 为自增 BIGINT。定义 Repository，按姓名精确查询并按 id 升序排列。",
   "a": "<pre>@Entity\n@Table(name = &quot;student&quot;)\npublic class Student {\n  @Id\n  @GeneratedValue(strategy = GenerationType.IDENTITY)\n  private Long id;\n  private String name;\n  public Student() {}\n  // 省略 getter 和 setter\n}\n\npublic interface StudentRepository\n    extends JpaRepository&lt;Student, Long&gt; {\n  List&lt;Student&gt; findByNameOrderByIdAsc(String name);\n}\n\n// 调用已注入的仓库\nList&lt;Student&gt; rows = repo.findByNameOrderByIdAsc(&quot;李明&quot;);</pre>"
  },
  {
   "tag": "Redis + Service · 自编练习",
   "q": "为 JPA 学生查询添加 Redis 缓存。写出配置、启用注解和按 id 查询、修改、删除的 Service 方法。",
   "a": "<pre>添加 spring-boot-starter-cache 和 spring-boot-starter-data-redis，启动 Redis。在启动类上添加 @EnableCaching。默认 JDK 序列化下让 Student 实现 Serializable。\n\napplication.properties\nspring.cache.type=redis\nspring.redis.host=localhost\nspring.redis.port=6379\nspring.cache.redis.time-to-live=10m\n\n@Service\n@CacheConfig(cacheNames = &quot;students&quot;)\npublic class StudentService {\n  private final StudentRepository repo;\n  public StudentService(StudentRepository repo) {\n    this.repo = repo;\n  }\n\n  @Cacheable(key = &quot;#p0&quot;)\n  public Student find(Long id) {\n    return repo.findById(id).orElseThrow();\n  }\n\n  @CachePut(key = &quot;#result.id&quot;)\n  public Student update(Student s) {\n    return repo.save(s);\n  }\n\n  @CacheEvict(key = &quot;#p0&quot;)\n  public void delete(Long id) {\n    repo.deleteById(id);\n  }\n}\n\n三个方法用同一个缓存名和学生 id。查询命中直接返回，更新后写回，删除后清除。</pre>"
  }
 ]
]