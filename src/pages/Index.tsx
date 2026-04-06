import logo from "@/assets/logo.png";
import {
  Eye,
  FolderOpen,
  Palette,
  Monitor,
  Copy,
  ImagePlus,
  Send,
  Sparkles,
  PenLine,
  ArrowRight,
  Apple,
  ScrollText,
  Download,
  CheckCircle2,
  Laptop,
  WandSparkles,
  ShieldCheck,
  Menu,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/ThemeToggle";
import { RELEASE_URL } from "@/config/env";

type DownloadOption = {
  icon: typeof Apple;
  title: string;
  desc: string;
  system: "mac-apple" | "mac-intel" | "windows";
};

const downloadOptions: DownloadOption[] = [
  {
    icon: Apple,
    title: "macOS (Apple 芯片)",
    desc: "M1 / M2 / M3 / M4",
    system: "mac-apple",
  },
  {
    icon: Apple,
    title: "macOS (Intel 芯片)",
    desc: "Intel 处理器",
    system: "mac-intel",
  },
  {
    icon: Laptop,
    title: "Windows",
    desc: "Windows 10+",
    system: "windows",
  },
];

const features = [
  { icon: Eye, title: "实时预览", desc: "写文章时可同步查看排版效果，所见即所得" },
  { icon: FolderOpen, title: "多草稿管理", desc: "在一个工作区里轻松管理多篇文章草稿" },
  { icon: Palette, title: "主题切换", desc: "快速切换不同的文章主题和排版风格" },
  { icon: Monitor, title: "响应式预览", desc: "查看文章在手机和桌面上的显示效果" },
  { icon: Copy, title: "一键复制", desc: "一键复制更适合公众号粘贴的富文本内容" },
  { icon: ImagePlus, title: "图片上传", desc: "支持直接上传文章配图，方便快捷" },
  { icon: Send, title: "发送草稿箱", desc: "可直接将文章发送到微信公众号草稿箱" },
  { icon: Sparkles, title: "AI 封面生成", desc: "支持 AI 生成文章封面图，省时省力" },
];


const highlights = [
  { icon: Download, title: "写作更顺手", desc: "下载即用，打开后就能专注写作，不被流程打断。" },
  { icon: CheckCircle2, title: "排版更省事", desc: "常用排版能力集中在一个界面里，减少重复调整。" },
  { icon: WandSparkles, title: "发布更高效", desc: "从草稿到发布链路更短，内容交付更直接。" },
];


const latestVersion = "v0.1.0";
const focusRingClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const detectSystem = (): DownloadOption["system"] | null => {
  if (typeof navigator === "undefined") {
    return null;
  }

  const ua = `${navigator.userAgent} ${navigator.platform}`.toLowerCase();

  if (ua.includes("win")) {
    return "windows";
  }

  if (ua.includes("mac")) {
    if (ua.includes("intel")) {
      return "mac-intel";
    }

    return "mac-apple";
  }

  return null;
};

const Index = () => {
  const recommendedSystem = detectSystem();

  const sortedDownloadOptions = [...downloadOptions].sort((a, b) => {
    if (a.system === recommendedSystem) return -1;
    if (b.system === recommendedSystem) return 1;
    return 0;
  });

  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToDownload = () => {
    document.getElementById("download")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main-content"
        className="sr-only rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]"
      >
        跳到主要内容
      </a>

      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md animate-in fade-in duration-500">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <a href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <img src={logo} alt="mpeditor" className="h-7 w-7 rounded-lg" />
            <span className="font-semibold tracking-tight text-foreground">mpeditor</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground sm:flex">
            <button type="button" aria-label="跳转到功能介绍区域" onClick={scrollToFeatures} className={`transition-colors hover:text-foreground ${focusRingClass}`}>主要功能</button>
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <ThemeToggle />
            <Button onClick={scrollToDownload} size="sm" className="rounded-full px-5 font-semibold transition-all hover:scale-105 active:scale-95">
              立即下载
            </Button>
          </div>

          <div className="flex items-center gap-1 sm:hidden">
            <ThemeToggle />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="打开移动导航" className="rounded-full">
                  <Menu size={20} />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[86vw]">
                <SheetHeader>
                  <SheetTitle>导航</SheetTitle>
                  <SheetDescription>快速跳转到你需要的区块</SheetDescription>
                </SheetHeader>
                <div className="mt-8 grid gap-3">
                  <SheetClose asChild>
                    <button type="button" onClick={scrollToDownload} className={`rounded-xl border bg-card px-4 py-3 text-left text-sm ${focusRingClass}`}>下载</button>
                  </SheetClose>
                  <SheetClose asChild>
                    <button type="button" onClick={scrollToFeatures} className={`rounded-xl border bg-card px-4 py-3 text-left text-sm ${focusRingClass}`}>功能</button>
                  </SheetClose>
                </div>
                <div className="mt-6 rounded-xl bg-accent/70 p-4">
                  <p className="text-xs text-muted-foreground">当前版本</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">{latestVersion}</p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section id="download" className="relative overflow-hidden px-6 pb-16 pt-16 lg:pb-24 lg:pt-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
              <div className="inline-flex items-center gap-2 rounded-full border bg-card/50 px-4 py-2 text-sm text-muted-foreground backdrop-blur-sm">
                <img src={logo} alt="mpeditor" className="h-5 w-5 rounded-md" fetchPriority="high" />
                面向公众号创作者的桌面编辑器
              </div>
              <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-foreground md:text-5xl md:leading-[1.15]">
                让公众号文章写作、<br />
                <span className="text-muted-foreground/60">排版和发布更简单</span>
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground/90">
                写作更顺手，排版更省事，发布更高效。<br className="hidden sm:inline" />
                专注于内容创作，剩下的交给 mpeditor。
              </p>
              
              <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sortedDownloadOptions.map((item) => {
                  const isRecommended = item.system === recommendedSystem;

                  return (
                    <a
                      key={item.title}
                      href={RELEASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group relative flex items-center gap-3 rounded-2xl border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg ${focusRingClass} ${
                        isRecommended ? "ring-2 ring-primary/20 ring-offset-2 ring-offset-background" : ""
                      }`}
                    >
                      {isRecommended && (
                        <div className="absolute -top-2.5 right-3 flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground shadow-sm">
                          <Star size={10} fill="currentColor" /> 推荐
                        </div>
                      )}
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent transition-colors group-hover:bg-primary/5">
                        <item.icon size={18} className="text-foreground transition-colors group-hover:text-primary" />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-foreground">{item.title}</div>
                        <div className="truncate text-[11px] text-muted-foreground">{item.desc}</div>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground/60">
                <ShieldCheck size={14} />
                安全可信 · 开源透明 · 最新版本 {latestVersion}
              </div>
            </div>

            <div className="relative animate-in fade-in zoom-in-95 duration-1000 delay-500">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-primary/5 via-transparent to-primary/5 opacity-40 blur-2xl" />
              <div className="relative rounded-3xl border border-border/50 bg-card p-2 shadow-2xl ring-1 ring-border/50 transition-transform duration-500 hover:rotate-1">
                <div className="overflow-hidden rounded-2xl bg-muted/20 aspect-[16/10]">
                  <img
                    src="https://inshub.oss-cn-beijing.aliyuncs.com/aigc/mpeditor-app-index.png"
                    alt="mpeditor界面预览"
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-muted-foreground">界面预览</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-12">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col items-center justify-center gap-8 rounded-[2.5rem] bg-accent/30 px-8 py-12 md:flex-row md:gap-16">
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background shadow-sm ring-1 ring-border/50">
                  <PenLine size={20} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm font-bold">1. 专注写作</div>
                  <div className="text-xs text-muted-foreground">支持 Markdown 与富文本</div>
                </div>
              </div>
              <div className="hidden h-px w-12 bg-border md:block" />
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background shadow-sm ring-1 ring-border/50">
                  <Palette size={20} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm font-bold">2. 实时排版</div>
                  <div className="text-xs text-muted-foreground">多种主题一键预览</div>
                </div>
              </div>
              <div className="hidden h-px w-12 bg-border md:block" />
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background shadow-sm ring-1 ring-border/50">
                  <Send size={20} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm font-bold">3. 快速发布</div>
                  <div className="text-xs text-muted-foreground">同步至公众号草稿箱</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="features"
          className="relative bg-gradient-to-b from-background via-accent/10 to-background px-6 py-24 lg:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
                专注内容，<span className="text-muted-foreground/60">化繁为简</span>
              </h2>
              <p className="mt-4 text-muted-foreground">聚焦写作、排版和发布三件事，让创作回归纯粹。</p>
            </div>
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  className="group relative overflow-hidden rounded-3xl border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent transition-colors group-hover:bg-primary/5">
                    <f.icon size={22} className="text-foreground transition-colors group-hover:text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground/80">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


        <section className="relative overflow-hidden px-6 py-24 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-accent/20" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_45%_at_50%_50%,rgba(var(--primary),0.03)_0,transparent_100%)]" />
          
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              准备好开启高效创作了吗？
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              立即下载 mpeditor，让公众号排版不再成为你的负担。
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-10 text-base font-bold shadow-xl shadow-primary/10 transition-transform hover:scale-105 active:scale-95">
                <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer">
                  免费下载最新版 <ArrowRight className="ml-2" size={18} />
                </a>
              </Button>
            </div>
            <p className="mt-6 text-xs text-muted-foreground/60">
              当前版本 {latestVersion} · 支持 macOS & Windows
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t bg-card/30 py-12 px-6 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
              <div className="flex items-center gap-2.5">
                <img src={logo} alt="mpeditor 官方 Logo" className="h-6 w-6 rounded-md" />
                <span className="text-lg font-bold tracking-tight text-foreground">mpeditor</span>
              </div>
              <div className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
              <p className="text-[11px] text-muted-foreground/60">
                © {new Date().getFullYear()} mpeditor. 专注内容，化繁为简。
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-[13px] font-medium text-muted-foreground">
              <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer" className={`hover:text-foreground transition-colors ${focusRingClass}`}>GitHub Releases</a>
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="滚动到顶部" className={`hover:text-foreground transition-colors ${focusRingClass}`}>回到顶部</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
