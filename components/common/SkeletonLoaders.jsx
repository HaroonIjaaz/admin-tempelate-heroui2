import React from 'react';
import { Skeleton } from '@heroui/react';

export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-dark rounded-xl border border-gray-200 dark:border-darkBorder shadow-sm flex flex-col h-full min-h-[400px]">
      {/* Image Skeleton */}
      <Skeleton className="h-64 w-full rounded-t-xl shrink-0" />

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow space-y-3">
        <div className="space-y-2">
          <Skeleton className="h-5 w-3/4 rounded-lg" />
          <Skeleton className="h-3 w-1/2 rounded-lg" />
        </div>

        <div className="flex gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>

        <div className="mt-auto space-y-2">
          <div className="flex justify-between items-center">
            <Skeleton className="h-4 w-16 rounded-lg" />
            <Skeleton className="h-4 w-20 rounded-lg" />
          </div>
          <div className="flex justify-between items-center">
            <Skeleton className="h-4 w-16 rounded-lg" />
            <Skeleton className="h-4 w-12 rounded-lg" />
          </div>
          <div className="flex justify-between items-center">
            <Skeleton className="h-4 w-20 rounded-lg" />
            <Skeleton className="h-4 w-24 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const StoreCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-dark rounded-xl border border-gray-200 dark:border-darkBorder shadow-sm flex flex-col h-full min-h-[420px]">
      {/* Image Skeleton */}
      <Skeleton className="h-56 w-full rounded-t-xl shrink-0" />

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow space-y-3">
        <div className="space-y-2">
          <Skeleton className="h-6 w-2/3 rounded-lg" />
          <Skeleton className="h-4 w-1/2 rounded-lg" />
        </div>

        <div className="space-y-2">
          <Skeleton className="h-3 w-16 rounded-lg" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-4 w-32 rounded-lg" />
          </div>
        </div>

        <div className="mt-auto">
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export const LeadCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-dark rounded-xl border border-gray-200 dark:border-darkBorder shadow-sm p-5 space-y-4">
      <div className="flex justify-between items-start">
        <div className="space-y-2 flex-1">
          <Skeleton className="h-6 w-2/3 rounded-lg" />
          <Skeleton className="h-4 w-1/2 rounded-lg" />
        </div>
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>

      <div className="space-y-2">
        <Skeleton className="h-4 w-full rounded-lg" />
        <Skeleton className="h-4 w-3/4 rounded-lg" />
      </div>

      <div className="flex gap-2">
        <Skeleton className="h-6 w-24 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>

      <div className="flex justify-between items-center pt-2 border-t border-gray-100 dark:border-darkBorder">
        <Skeleton className="h-4 w-32 rounded-lg" />
        <Skeleton className="h-8 w-24 rounded-lg" />
      </div>
    </div>
  );
};

export const ChatListSkeleton = () => {
  return (
    <div className="flex flex-col">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <div key={i} className="flex items-center gap-3 p-4 border-b border-default-100 dark:border-default-50/5/10 last:border-0">
          <Skeleton className="w-12 h-12 rounded-full shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-1/3 rounded-lg" />
              <Skeleton className="h-3 w-12 rounded-lg" />
            </div>
            <Skeleton className="h-3 w-3/4 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
};

export const MessageSkeleton = () => {
  return (
    <div className="flex flex-col gap-6 py-4 px-2">
      {[1, 2, 3, 4, 5].map((i) => {
        const isOwn = i % 2 === 0;
        return (
          <div key={i} className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}>
            {!isOwn && <Skeleton className="h-3 w-24 rounded-lg mb-2 ml-2" />}
            <div
              className={`flex flex-col rounded-2xl overflow-hidden ${isOwn
                  ? 'w-[200px] sm:w-[300px] rounded-tr-none'
                  : 'w-[180px] sm:w-[250px] rounded-tl-none'
                }`}
            >
              <Skeleton className="h-16 w-full" />
            </div>
            <div className="flex items-center gap-1.5 mt-1 px-2">
              <Skeleton className="h-2 w-10 rounded-lg" />
              {isOwn && <Skeleton className="h-3 w-3 rounded-full" />}
            </div>
          </div>
        );
      })}
    </div>
  );
};


