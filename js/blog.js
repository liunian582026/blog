const blogPosts = [
  {
    id: 1,
    title: "如何用 CSS Grid 构建响应式布局",
    category: "CSS",
    date: "2026-05-10",
    excerpt: "CSS Grid 是现代 Web 布局的利器。本文深入探讨如何使用 Grid 构建灵活、可维护的响应式布局，附带实际案例。",
    body: `
<p>CSS Grid 是现代 Web 开发中最强大的布局工具之一。与 Flexbox 不同，Grid 专注于二维布局——同时控制行和列，让我们能够轻松创建复杂的页面结构。</p>

<h2>为什么选择 CSS Grid？</h2>

<p>在 Grid 出现之前，我们通常使用浮动、Flexbox 甚至表格来创建多列布局。这些方法虽然可行，但往往需要大量的嵌套和 Hack。Grid 从根本上改变了这一局面。</p>

<h3>核心优势</h3>

<ul>
  <li><strong>二维控制：</strong>同时管理行和列，无需额外包裹元素</li>
  <li><strong>简洁的语法：</strong>使用直观的属性定义布局结构</li>
  <li><strong>响应式友好：</strong>结合 minmax() 和 auto-fit 实现自适应</li>
</ul>

<h2>基础用法</h2>

<p>创建一个 Grid 容器只需一行代码：</p>

<pre><code>.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}</code></pre>

<p>这会创建一个三列等宽的网格，列间距为 24px。<code>1fr</code> 是 Grid 特有的单位，代表"一份可用空间"。</p>

<h2>响应式模式</h2>

<p>我最常用的响应式 Grid 模式不需要任何媒体查询：</p>

<pre><code>.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}</code></pre>

<p>上面的代码会自动计算每行能放下多少个 280px 以上的列，并在空间不足时自动换行。这是在构建卡片列表、产品展示等场景时非常实用的技巧。</p>

<h2>总结</h2>

<p>CSS Grid 并非要替代 Flexbox——它们在各自的领域都很出色。Grid 适合页面级和组件级的二维布局，而 Flexbox 更适合一维的对齐和分布。掌握两者的使用场景，能让你在布局时游刃有余。</p>
    `
  },
  {
    id: 2,
    title: "JavaScript 异步编程：从回调到 Async/Await",
    category: "JavaScript",
    date: "2026-05-03",
    excerpt: "异步编程是 JavaScript 的核心议题。本文梳理了从回调函数、Promise 到 Async/Await 的演进历程，帮你彻底理解异步。",
    body: `
<p>JavaScript 是单线程语言，但通过事件循环机制实现了异步操作。理解异步编程是每个 JS 开发者的必修课。</p>

<h2>1. 回调函数时代</h2>

<p>最原始的异步处理方式是回调函数：</p>

<pre><code>fetchUser(userId, function(user) {
  fetchPosts(user.id, function(posts) {
    fetchComments(posts[0].id, function(comments) {
      console.log(comments);
    });
  });
});</code></pre>

<p>这种模式很快就会演变成臭名昭著的"回调地狱"——层层嵌套、难以维护、错误处理复杂。</p>

<h2>2. Promise 的引入</h2>

<p>ES6 引入的 Promise 大大改善了异步代码的可读性：</p>

<pre><code>fetchUser(userId)
  .then(user => fetchPosts(user.id))
  .then(posts => fetchComments(posts[0].id))
  .then(comments => console.log(comments))
  .catch(err => console.error('出错了:', err));</code></pre>

<p>链式调用让代码更加线性和可读，错误处理也变得更加统一。</p>

<h2>3. Async/Await 的优雅</h2>

<p>ES2017 带来了 async/await，让异步代码看起来像同步代码：</p>

<pre><code>async function loadComments(userId) {
  try {
    const user = await fetchUser(userId);
    const posts = await fetchPosts(user.id);
    const comments = await fetchComments(posts[0].id);
    console.log(comments);
  } catch (err) {
    console.error('出错了:', err);
  }
}</code></pre>

<h2>关键要点</h2>

<ul>
  <li><code>async</code> 函数始终返回一个 Promise</li>
  <li><code>await</code> 只能在 async 函数内部使用</li>
  <li>错误处理使用传统的 try/catch</li>
  <li>多个独立请求可以使用 <code>Promise.all()</code> 并行执行</li>
</ul>

<p>掌握异步编程，是写出高质量 JavaScript 代码的关键一步。</p>
    `
  },
  {
    id: 3,
    title: "为什么要用 TypeScript？",
    category: "TypeScript",
    date: "2026-04-25",
    excerpt: "TypeScript 在前端社区的采用率持续增长。本文从实际开发视角，分析 TypeScript 带来的价值以及什么时候不该用它。",
    body: `
<p>TypeScript 已经成为了现代前端开发的主流选择。它到底带给开发者什么？我们一起来看一看。</p>

<h2>类型安全</h2>

<p>TypeScript 的核心功能是静态类型检查。这能在编译阶段就捕获大量错误：</p>

<pre><code>interface User {
  id: number;
  name: string;
  email: string;
}

function getUser(id: number): Promise&lt;User&gt; {
  return fetch(\`/api/users/\${id}\`).then(res => res.json());
}

// 类型错误：'user.age' 不存在于 User 类型上
getUser(1).then(user => console.log(user.age));</code></pre>

<h2>更好的 IDE 体验</h2>

<p>得益于类型注解，编辑器能提供更智能的自动补全、重构支持和代码导航。这在大型项目中尤为明显——你不再需要频繁地在文件之间跳转来了解函数签名。</p>

<h2>什么时候不该用 TypeScript</h2>

<ul>
  <li>快速原型或一次性脚本——编译步骤增加了不必要的摩擦</li>
  <li>非常小的项目——静态类型的收益可能低于开销</li>
  <li>团队对 JavaScript 已有的生态和模式非常熟悉且有完善的测试覆盖</li>
</ul>

<h2>结论</h2>

<p>TypeScript 不是一个魔法工具，但它确实能显著提高大型项目的代码质量和开发效率。对于中大型项目，采用 TypeScript 的收益远大于学习成本。</p>
    `
  },
  {
    id: 4,
    title: "Git 工作流程最佳实践",
    category: "工具",
    date: "2026-04-16",
    excerpt: "一个好的 Git 工作流能提升团队协作效率。本文分享我在项目中实践的分支策略、提交规范和 Code Review 经验。",
    body: `
<p>Git 是现代软件开发的基石，但用好 Git 不仅仅是记住几个命令。一个清晰的工作流程能大大提升团队的协作效率。</p>

<h2>分支策略</h2>

<p>我推荐使用 Trunk-Based Development 或简化版的 Git Flow：</p>

<ul>
  <li><strong>main：</strong>始终可部署的稳定版本</li>
  <li><strong>feature/*：</strong>从 main 分支出来，开发完成后合并回去</li>
  <li><strong>fix/*：</strong>紧急修复分支，类似 feature 但更小更快</li>
</ul>

<h2>提交信息规范</h2>

<p>一个好的提交信息包含两部分：简短摘要 + 详细说明。</p>

<pre><code>fix: 修复用户登录时的会话过期问题

当用户在表单页面停留超过 30 分钟后提交，
之前的会话检查逻辑错误地拒绝了合法请求。
修改后在登录流程中增加了会话重建步骤。</code></pre>

<p>推荐使用约定式提交（Conventional Commits）前缀：<code>feat:</code>、<code>fix:</code>、<code>refactor:</code>、<code>docs:</code> 等。</p>

<h2>Code Review 要点</h2>

<ol>
  <li>每次 PR 保持小而聚焦——最好在 400 行以内</li>
  <li>Review 时专注于逻辑正确性和可维护性，而非代码风格</li>
  <li>自动化检查（lint、test、build）应在 Review 前通过</li>
  <li>善用 Draft PR 进行早期分享和讨论</li>
</ol>

<p>好的 Git 习惯不是一天养成的，但它们能让你在协作中更加从容。</p>
    `
  },
  {
    id: 5,
    title: "构建一个 RESTful API 的设计原则",
    category: "后端",
    date: "2026-04-08",
    excerpt: "设计一个好的 API 不仅仅是路由规划。本文讨论了资源命名、状态码使用、分页和错误处理等关键设计原则。",
    body: `
<p>RESTful API 设计看起来简单，但要设计得"好"却需要很多考量。以下是几个核心原则。</p>

<h2>1. 资源导向的 URL 设计</h2>

<p>使用名词而非动词来表示资源：</p>

<pre><code>GET    /api/users          # 获取用户列表 ✅
POST   /api/users          # 创建用户 ✅
GET    /api/users/123      # 获取单个用户 ✅

GET    /api/getUsers       # ❌ 避免使用动词
POST   /api/createUser     # ❌</code></pre>

<h2>2. 正确使用 HTTP 状态码</h2>

<ul>
  <li><strong>200 OK：</strong>请求成功</li>
  <li><strong>201 Created：</strong>资源创建成功</li>
  <li><strong>400 Bad Request：</strong>客户端请求有误</li>
  <li><strong>404 Not Found：</strong>资源不存在</li>
  <li><strong>500 Internal Server Error：</strong>服务器内部错误</li>
</ul>

<h2>3. 统一错误响应格式</h2>

<pre><code>{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "邮箱格式不正确",
    "details": [
      { "field": "email", "reason": "invalid_format" }
    ]
  }
}</code></pre>

<h2>4. 分页与过滤</h2>

<p>列表接口应支持分页参数：</p>

<pre><code>GET /api/posts?page=2&limit=20&sort=created_at:desc</code></pre>

<h2>总结</h2>

<p>好的 API 设计让使用方感到自然和直观。核心原则是：保持一致、遵循约定、为调用方着想。</p>
    `
  }
];
