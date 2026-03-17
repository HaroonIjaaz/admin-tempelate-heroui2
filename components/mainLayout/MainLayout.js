'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { Sidebar } from '../sideBar/SideBar';
import { Navbar } from '../navbar';

const MainLayout = ({ children }) => {
  const pathname = usePathname();

  return (
    <>
      {!pathname?.startsWith('/dashboard') ? (
        <>{children}</>
      ) : (
        <>
          <Sidebar />
          <Navbar />
          <motion.main
            animate={{ opacity: 1 }}
            className="lg:pl-64 pt-16  transition-[padding] duration-300"
            initial={{ opacity: 0 }}
          >
            <main className="  overflow-y-auto  h-full bg-[#F8FAFC] dark:bg-dark py-3 px-1 md:px-10">
              {children}
            </main>
          </motion.main>
        </>
      )}
    </>
  );
};

export default MainLayout;
