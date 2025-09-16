import React from 'react';

export const SkeletonCard = () => {
  return (
    <div className="border border-border dark:border-border-dark rounded-lg shadow-md flex flex-col bg-surface dark:bg-surface-dark" aria-hidden="true">
      <div className="aspect-square bg-gray-300 dark:bg-gray-700 animate-pulse"></div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="h-12 bg-gray-300 dark:bg-gray-700 rounded-md animate-pulse"></div>
        <div className="h-6 w-1/2 bg-gray-300 dark:bg-gray-700 rounded-md mt-auto my-2 animate-pulse"></div>
        <div className="h-4 w-1/3 bg-gray-300 dark:bg-gray-700 rounded-md mb-4 animate-pulse"></div>
        <div className="h-11 w-full bg-gray-300 dark:bg-gray-700 rounded-lg animate-pulse"></div>
      </div>
    </div>
  );
};