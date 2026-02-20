import { Link } from "react-router";
import { Button } from "./ui/button";
import { useUserStore } from "@/stores/user.store";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";

export default function NavBar() {
  const { user } = useUserStore();
  const isMobile = useIsMobile();

  const Logo = () => (
    <div className="flex justify-start items-center gap-2">
      <div className="w-5 h-5 flex justify-center items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 256 256"
          fill="none"
        >
          <path
            d="M 100 136 C 111.046 136 120 144.954 120 156 L 120 256 L 100 256 C 44.772 256 0 211.228 0 156 L 0 136 Z M 256 256 L 136 256 L 136 156 C 136 144.954 144.954 136 156 136 L 256 136 Z M 120 100 C 120 111.046 111.046 120 100 120 L 0 120 L 0 100 C 0 44.772 44.772 0 100 0 L 120 0 Z M 156 0 C 211.228 0 256 44.772 256 100 L 256 120 L 156 120 C 144.954 120 136 111.046 136 100 L 136 0 Z"
            fill="#000000"
          ></path>
        </svg>
      </div>
      <h4 className="text-sm font-medium">TaskFlow</h4>
    </div>
  );

  const NavLinks = () => (
    <>
      <Link className="text-sm text-muted-foreground" to="/">
        Home
      </Link>
      {user && (
        <Link className="text-sm text-muted-foreground" to="/dashboard">
          Dashboard
        </Link>
      )}
    </>
  );

  const AuthButtons = () => (
    <>
      <Link
        to="/auth/login"
        className="text-xs font-semibold text-black cursor-pointer"
      >
        LOG IN
      </Link>
      <Button variant="default" size="sm" className="text-xs bg-[#f87941]">
        <Link to="/auth/register">GET STARTED</Link>
      </Button>
    </>
  );

  if (isMobile) {
    return (
      <nav className="w-full h-15 bg-[#f8f6fc] border flex justify-between items-center px-4 py-3">
        <Logo />
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-62.5 p-6">
            <SheetHeader className="mb-8">
              <SheetTitle>
                <Logo />
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-4">
                <NavLinks />
              </div>
              <div className="flex flex-col gap-3 pt-4 border-t">
                <AuthButtons />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    );
  }

  return (
    <nav className="w-full h-15 bg-[#f8f6fc] border flex justify-between items-center px-[15%]">
      <div className="w-auto flex justify-start items-center gap-8">
        <Logo />
        <div className="w-auto h-full flex justify-start items-center gap-5">
          <NavLinks />
        </div>
      </div>
      <div className="w-auto flex justify-start items-center gap-5">
        <AuthButtons />
      </div>
    </nav>
  );
}
