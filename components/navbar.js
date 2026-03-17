'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LaptopIcon, LogOut, Menu, MoonIcon, SunIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useDispatch, useSelector } from 'react-redux';
import { setIsCollapse } from '../store/slices/generalSlice';
import { logout } from '../store/slices/authSlice';
import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@heroui/dropdown';
import { Avatar } from '@heroui/avatar';
import { Button } from '@heroui/button';
import ApiFunction from './api/apiFuntions';

const themes = [
  { key: 'light', label: 'Light', icon: <SunIcon className="w-4 h-4" /> },
  { key: 'dark', label: 'Dark', icon: <MoonIcon className="w-4 h-4" /> },
  { key: 'system', label: 'System', icon: <LaptopIcon className="w-4 h-4" /> },
];

export function Navbar({ hideclass = '' }) {
  const { setTheme, theme, resolvedTheme } = useTheme();
  const dispatch = useDispatch();
  const isCollapse = useSelector((state) => state.general.isCollapse);
  const { userData: user } = ApiFunction();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (theme === 'system') {
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(systemDark);
    } else {
      setIsDark(theme === 'dark');
    }
  }, [theme]);

  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', onScroll);

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async (key) => {
    if (key === 'sign-out') {
      dispatch(logout()); // Use Redux logout action
      router.push('/auth/login');
    }
  };
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const currentActiveTheme =
    themes.find((t) => t.key === theme) || themes.find((t) => t.key === resolvedTheme);

  const profilePicture = user?.profile ? user?.profile : user?.name?.charAt(0)?.toUpperCase();

  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? 'Good Morning'
      : hour < 18
        ? 'Good Afternoon'
        : hour < 22
          ? 'Good Evening'
          : 'Good Night';

  return (
    <motion.div
      animate={{ y: 0, opacity: 1 }}
      className={`fixed border-b dark:border-darkBorder top-0 right-0 left-0 lg:left-64 z-40 ${'backdrop-blur-lg bg-white dark:bg-dark '} ${hideclass} `}
      initial={{ y: -20, opacity: 0 }}
    >
      <div className="flex items-center justify-between p-4 h-16">
        <div className="flex items-center gap-4">
          <Button
            isIconOnly
            className="flex lg:hidden screen-hide"
            variant="light"
            onPress={() => dispatch(setIsCollapse(!isCollapse))}
          >
            <Menu className="w-5 h-5" />
          </Button>

          <div className="hidden lg:flex flex-col ml-2">
            <h2 className="text-[16px] font-bold text-foreground tracking-tight">
              {greeting}, {user?.name || 'Admin'}{' '}
              <span className="inline-block origin-bottom-right hover:rotate-12 transition-transform cursor-default">
                👋
              </span>
            </h2>
            <p className="text-[11px] text-default-500 font-semibold">
              Today is{' '}
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end ms-auto h-full sm:px-4 lg:px-6">
          <div className="flex items-center gap-4">
            {/* <div>
              <Dropdown>
                <DropdownTrigger>
                  <Button
                    isIconOnly
                    variant="faded"
                    className="rounded-full"
                    aria-label="Theme Switcher"
                  >
                    {currentActiveTheme?.icon}
                  </Button>
                </DropdownTrigger>
                <DropdownMenu
                  aria-label="Select Theme"
                  disallowEmptySelection
                  selectionMode="single"
                  selectedKeys={[theme || resolvedTheme || 'system']}
                  onAction={(key) => setTheme(key)}
                >
                  {themes.map(({ key, label, icon }) => (
                    <DropdownItem key={key} startContent={icon}>
                      {label}
                    </DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>
            </div> */}

            {/* Notification Bell
            <NotificationBell /> */}

            <Dropdown>
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  className="transition-transform"
                  size="sm"
                  name={user?.name}
                  // src={profilePicture}
                />
              </DropdownTrigger>
              <DropdownMenu
                aria-label="Profile Actions"
                variant="flat"
                onAction={(key) => handleLogout(key)}
              >
                <DropdownItem isReadOnly className="capitalize">
                  {user?.name}
                </DropdownItem>
                <DropdownItem isReadOnly className="capitalize">
                  type: {user?.type}
                </DropdownItem>

                <DropdownItem
                  key="sign-out"
                  color="danger"
                  startContent={<LogOut className="w-4 h-4" />}
                >
                  Log Out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
