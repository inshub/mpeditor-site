import logo from "@/assets/logo.png";
import { Skeleton } from "@/components/ui/skeleton";

const PageLoader = () => (
  <div className="min-h-screen bg-background">
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-12">
      <div className="flex items-center gap-3">
        <img src={logo} alt="mpeditor" className="h-8 w-8 rounded-lg animate-pulse" />
        <div>
          <p className="text-sm text-muted-foreground">正在加载</p>
          <p className="text-base font-semibold text-foreground">mpeditor</p>
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-11/12" />
          <Skeleton className="h-5 w-4/5" />
          <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
            <Skeleton className="h-20 w-full rounded-2xl" />
            <Skeleton className="h-20 w-full rounded-2xl" />
          </div>
        </div>
        <Skeleton className="h-72 w-full rounded-2xl" />
      </div>
    </div>
  </div>
);

export default PageLoader;

