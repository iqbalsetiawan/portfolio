import { Drawer } from '@base-ui/react/drawer';
import { type MouseEvent, useRef, useState } from 'react';
import { navLinks } from '@/data/profile';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const hasNavigatedRef = useRef(false);
  const pendingHrefRef = useRef<string | null>(null);

  const changeOpen = (open: boolean) => {
    if (open) {
      hasNavigatedRef.current = false;
      pendingHrefRef.current = null;
    }
    setIsOpen(open);
  };

  const choose = (event: MouseEvent, href: string) => {
    hasNavigatedRef.current = true;
    if (new URL(href, location.href).pathname === location.pathname) {
      event.preventDefault();
      pendingHrefRef.current = href;
    }
    setIsOpen(false);
  };

  const scrollAfterClose = (open: boolean) => {
    if (open || !pendingHrefRef.current) return;
    location.assign(pendingHrefRef.current);
    pendingHrefRef.current = null;
  };

  return (
    <Drawer.Root open={isOpen} onOpenChange={changeOpen} onOpenChangeComplete={scrollAfterClose}>
      <Drawer.Trigger
        aria-label="Menu"
        className="relative grid size-8.5 cursor-pointer touch-manipulation place-items-center rounded-full border border-line text-ink transition-[scale] duration-150 ease-out before:absolute before:-inset-1.5 active:scale-97"
      >
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="size-4 fill-none stroke-current"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M2.5 5.5 H13.5 M2.5 10.5 H13.5" />
        </svg>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-50 bg-black opacity-[calc(0.5*(1-var(--drawer-swipe-progress)))] transition-opacity duration-500 ease-drawer data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-starting-style:opacity-0 data-swiping:duration-0 supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh" />
        <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center">
          <Drawer.Popup
            finalFocus={() => !hasNavigatedRef.current}
            className="-mb-12 max-h-[calc(80dvh+3rem)] w-full transform-[translateY(var(--drawer-swipe-movement-y))] touch-auto overflow-y-auto overscroll-contain rounded-t-2xl border-t border-line bg-surface px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom,0px)+3rem)] text-ink transition-[transform,opacity] duration-500 ease-drawer outline-none data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-swiping:duration-0 data-swiping:select-none motion-safe:data-ending-style:transform-[translateY(100%)] motion-safe:data-starting-style:transform-[translateY(100%)] motion-reduce:duration-200 motion-reduce:data-ending-style:opacity-0 motion-reduce:data-starting-style:opacity-0"
          >
            <div aria-hidden="true" className="mx-auto h-1 w-10 rounded-full bg-muted/40" />
            <Drawer.Content>
              <div className="mt-2 flex items-center justify-between">
                <Drawer.Title className="pl-2 text-xs font-medium tracking-widest text-muted uppercase">
                  Menu
                </Drawer.Title>
                <Drawer.Close
                  aria-label="Close menu"
                  data-base-ui-swipe-ignore
                  className="grid size-11 cursor-pointer touch-manipulation place-items-center rounded-full text-muted transition-[scale] duration-150 ease-out active:scale-97"
                >
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="size-4 fill-none stroke-current"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <path d="M4 4 L12 12 M12 4 L4 12" />
                  </svg>
                </Drawer.Close>
              </div>
              <nav aria-label="Main">
                <ul className="divide-y divide-line">
                  {navLinks.map(({ label, href }) => (
                    <li key={href}>
                      <a
                        href={href}
                        onClick={(event) => choose(event, href)}
                        className="block touch-manipulation rounded-lg px-2 py-4 text-lg font-medium transition-colors duration-150 ease-[ease] select-none [-webkit-touch-callout:none] active:text-accent"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
