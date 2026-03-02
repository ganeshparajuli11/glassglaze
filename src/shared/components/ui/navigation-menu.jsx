import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu'
import { cn } from '@/shared/lib/utils'

export function NavigationMenu({ className, children, ...props }) {
  return (
    <NavigationMenuPrimitive.Root
      className={cn('relative z-10 flex max-w-max flex-1 items-center justify-center', className)}
      data-slot="navigation-menu"
      {...props}
    >
      {children}
      <NavigationMenuViewport />
    </NavigationMenuPrimitive.Root>
  )
}

export function NavigationMenuList({ className, ...props }) {
  return (
    <NavigationMenuPrimitive.List
      className={cn(
        'group flex flex-1 list-none items-center justify-center gap-2',
        className,
      )}
      data-slot="navigation-menu-list"
      {...props}
    />
  )
}

export function NavigationMenuItem(props) {
  return <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" {...props} />
}

export function NavigationMenuLink({ className, ...props }) {
  return (
    <NavigationMenuPrimitive.Link
      className={cn(
        'group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
        className,
      )}
      data-slot="navigation-menu-link"
      {...props}
    />
  )
}

export function NavigationMenuViewport({ className, ...props }) {
  return (
    <div className={cn('absolute left-0 top-full flex justify-center')} data-slot="navigation-menu-viewport-position">
      <NavigationMenuPrimitive.Viewport
        className={cn(
          'origin-top-center relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-lg',
          className,
        )}
        data-slot="navigation-menu-viewport"
        {...props}
      />
    </div>
  )
}
