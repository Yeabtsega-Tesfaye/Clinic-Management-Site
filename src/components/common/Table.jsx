import React from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import Input from './Input';

export const Table = ({ children, className = '' }) => (
  <div className={`overflow-x-auto ${className}`}>
    <table className="w-full">{children}</table>
  </div>
);

export const TableHeader = ({ children }) => (
  <thead className="bg-gray-50">
    <tr>{children}</tr>
  </thead>
);

export const TableBody = ({ children, isLoading = false, colSpan = 1 }) => (
  <tbody className="divide-y divide-gray-200">
    {isLoading ? (
      <tr>
        <td colSpan={colSpan} className="px-6 py-12 text-center">
          <div className="flex justify-center">
            <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
        </td>
      </tr>
    ) : (
      children
    )}
  </tbody>
);

export const TableRow = ({ children, className = '', onClick }) => (
  <tr
    className={`hover:bg-gray-50 transition-colors duration-150 ${onClick ? 'cursor-pointer' : ''} ${className}`}
    onClick={onClick}
  >
    {children}
  </tr>
);

export const TableCell = ({ children, className = '', isHeader = false }) => {
  const Component = isHeader ? 'th' : 'td';
  return (
    <Component
      className={`px-6 py-4 text-sm ${isHeader ? 'text-gray-900 font-semibold' : 'text-gray-700'} ${className}`}
    >
      {children}
    </Component>
  );
};

export const TableFooter = ({ children }) => (
  <tfoot className="bg-gray-50">
    <tr>{children}</tr>
  </tfoot>
);

export const TableEmptyState = ({ message = 'No data found', colSpan = 1 }) => (
  <tr>
    <td colSpan={colSpan} className="px-6 py-12 text-center">
      <div className="text-gray-400">
        <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
        <p className="text-lg font-medium text-gray-500">{message}</p>
        <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filters</p>
      </div>
    </td>
  </tr>
);

export const TablePagination = ({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}) => {
  return (
    <div className={`flex items-center justify-between px-6 py-4 ${className}`}>
      <div className="text-sm text-gray-700">
        Page <span className="font-semibold">{currentPage}</span> of{' '}
        <span className="font-semibold">{totalPages}</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
          let pageNumber;
          if (totalPages <= 5) {
            pageNumber = i + 1;
          } else if (currentPage <= 3) {
            pageNumber = i + 1;
          } else if (currentPage >= totalPages - 2) {
            pageNumber = totalPages - 4 + i;
          } else {
            pageNumber = currentPage - 2 + i;
          }
          
          return (
            <button
              key={pageNumber}
              onClick={() => onPageChange(pageNumber)}
              className={`px-3 py-1 rounded-lg ${
                currentPage === pageNumber
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {pageNumber}
            </button>
          );
        })}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export const TableSearch = ({ value, onChange, placeholder = 'Search...' }) => (
  <div className="px-6 py-4">
    <Input
      leftIcon={<Search className="w-4 h-4 text-gray-400" />}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="max-w-xs"
    />
  </div>
);