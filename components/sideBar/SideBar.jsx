'use client';

import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Image from 'next/image';

import { useDispatch, useSelector } from 'react-redux';
import { setIsCollapse } from '../../store/slices/generalSlice';
import {
  Home,
  Users,
  Package,
  Store,
  Contact,
  Layers,
  FileText,
  ClipboardList,
  Image as ImageIcon,
  MessageSquare,
  LifeBuoy,
  ShieldCheck,
} from 'lucide-react';

const menuItems = [{ icon: Home, label: 'Dashboard', href: '/dashboard' }];

export function Sidebar() {
  const pathname = usePathname();
  const navigate = useRouter();
  const [isMobile, setIsMobile] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const dispatch = useDispatch();
  const isCollapse = useSelector((state) => state.general.isCollapse);

  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 1024;

      setIsMobile(mobile);
      mobile ? dispatch(setIsCollapse(true)) : dispatch(setIsCollapse(false));
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    setHasMounted(true);

    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  if (!hasMounted) return null;
  return (
    <>
      {/* Overlay */}
      {!isCollapse && isMobile && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => dispatch(setIsCollapse(!isCollapse))}
        />
      )}

      <AnimatePresence>
        {!isCollapse && (
          <motion.div
            key="sidebar"
            initial={{ x: '-100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed border-r  dark:border-darkBorder left-0 top-0 bg-primary h-screen w-64 dark:bg-dark backdrop-blur-3xl z-50 overflow-hidden"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between  ">
                <div className="flex justify-center items-center pt-6 w-full">
                  <button onClick={() => navigate.push('/')}>
                    <Image
                      src={''}
                      alt="Logo"
                      width={'200px'}
                      className=" py-[15px]  w-[380px] h-[90px] "
                      style={{ objectFit: 'contain' }}
                    />
                  </button>
                </div>
              </div>

              <nav className="flex-1 overflow-y-auto">
                <ul className="space-y-2 p-4">
                  {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors urbanist_medium ${
                            isActive
                              ? 'bg-white/20 text-white dark:bg-primary dark:text-white'
                              : 'hover:bg-white/10 text-white dark:text-white dark:hover:bg-content2'
                          }`}
                          onClick={() => {
                            if (isMobile) dispatch(setIsCollapse(!isCollapse));
                          }}
                        >
                          <item.icon className="w-5 h-5 flex-shrink-0" />
                          <span className="flex-1">{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* System Status & Copyright */}
              <div className="p-4 border-t border-white/20 dark:border-darkBorder">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-white/80 dark:text-gray-400">
                    System Status: <span className="text-green-500 font-medium">Active</span>
                  </span>
                </div>
                <p className="text-xs text-white/60 dark:text-gray-500">© 2026 KostKord.app</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
