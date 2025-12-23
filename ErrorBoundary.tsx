import React from 'react';
import { FallbackProps } from 'react-error-boundary';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export const ErrorFallback = ({ error, resetErrorBoundary }: FallbackProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4" dir="rtl">
      <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center border border-red-100">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="text-red-500 w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">حدث خطأ غير متوقع</h2>
        <p className="text-gray-500 mb-6 text-sm">
          نعتذر عن هذا الخلل. لقد تم تسجيل الخطأ وسنعمل على إصلاحه.
        </p>
        <div className="bg-gray-50 p-3 rounded-lg text-left text-xs text-red-400 font-mono mb-6 overflow-auto max-h-32">
          {error.message}
        </div>
        <button
          onClick={resetErrorBoundary}
          className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
        >
          <RefreshCw size={18} />
          إعادة المحاولة
        </button>
      </div>
    </div>
  );
};
