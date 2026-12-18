import { createContext } from 'react';

export type SidebarDrawer = { isOpen: boolean; setOpen: (isOpen: boolean) => void };

/** `Page` holds it, so a `SidebarButton` reaches the `Sidebar` wherever the two are placed. */
export const SidebarDrawerContext = createContext<SidebarDrawer>({ isOpen: false, setOpen: () => {} });
