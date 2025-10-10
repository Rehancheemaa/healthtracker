import React from 'react';
import { format } from 'date-fns';

interface Vaccine {
  id: string;
  name: string;
  date: Date | string;
  nextDoseDate?: Date | string;
  status: 'pending' | 'administered' | 'overdue';
  notes?: string;
  administeredBy?: string;
  doseNumber?: number;
  totalDoses?: number;
}

interface VaccineCardProps {
  vaccine: Vaccine;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onViewDetails?: (id: string) => void;
  className?: string;
}

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  administered: 'bg-green-100 text-green-800',
  overdue: 'bg-red-100 text-red-800',
} as const;

const statusIcons = {
  pending: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  administered: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  overdue: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
};

const VaccineCard: React.FC<VaccineCardProps> = ({
  vaccine,
  onEdit,
  onDelete,
  onViewDetails,
  className = '',
}) => {
  const formatDate = (date: Date | string) => {
    if (!date) return 'N/A';
    try {
      const dateObj = typeof date === 'string' ? new Date(date) : date;
      return format(dateObj, 'MMM d, yyyy');
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'Invalid Date';
    }
  };

  const getStatusBorder = () => {
    switch (vaccine.status) {
      case 'administered':
        return 'border-green-500';
      case 'overdue':
        return 'border-red-500';
      case 'pending':
      default:
        return 'border-yellow-500';
    }
  };

  const getDoseInfo = () => {
    if (vaccine.doseNumber && vaccine.totalDoses) {
      return `Dose ${vaccine.doseNumber} of ${vaccine.totalDoses}`;
    }
    return null;
  };

  return (
    <div
      className={`bg-white rounded-xl shadow-sm overflow-hidden border-l-4 ${getStatusBorder()} hover:shadow-md transition-shadow duration-200 ${className}`}
    >
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center">
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {vaccine.name}
              </h3>
              <span
                className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[vaccine.status]}`}
              >
                {statusIcons[vaccine.status]}
                <span className="ml-1">
                  {vaccine.status.charAt(0).toUpperCase() + vaccine.status.slice(1)}
                </span>
              </span>
            </div>

            {getDoseInfo() && (
              <p className="mt-1 text-sm text-gray-500">
                {getDoseInfo()}
              </p>
            )}
          </div>

          <div className="ml-4 flex-shrink-0">
            <div className="flex space-x-1">
              {onViewDetails && (
                <button
                  onClick={() => onViewDetails(vaccine.id)}
                  className="p-1.5 text-gray-400 hover:text-blue-600 focus:outline-none"
                  aria-label="View details"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              )}
              {onEdit && (
                <button
                  onClick={() => onEdit(vaccine.id)}
                  className="p-1.5 text-gray-400 hover:text-blue-600 focus:outline-none"
                  aria-label="Edit"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(vaccine.id)}
                  className="p-1.5 text-gray-400 hover:text-red-600 focus:outline-none"
                  aria-label="Delete"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Date Administered
            </p>
            <p className="mt-1 text-sm font-medium text-gray-900">
              {formatDate(vaccine.date)}
            </p>
          </div>

          {vaccine.nextDoseDate && (
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-xs font-medium text-blue-700 uppercase tracking-wider">
                Next Dose
              </p>
              <p className="mt-1 text-sm font-medium text-blue-900">
                {formatDate(vaccine.nextDoseDate)}
              </p>
            </div>
          )}

          {vaccine.administeredBy && (
            <div className="sm:col-span-2 bg-gray-50 p-3 rounded-lg">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                Administered By
              </p>
              <p className="mt-1 text-sm font-medium text-gray-900">
                {vaccine.administeredBy}
              </p>
            </div>
          )}
        </div>

        {vaccine.notes && (
          <div className="mt-4">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
              Notes
            </p>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm text-gray-700 whitespace-pre-line">
                {vaccine.notes}
              </p>
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {onViewDetails && (
            <button
              onClick={() => onViewDetails(vaccine.id)}
              className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
            >
              View Details
            </button>
          )}
          {onEdit && (
            <button
              onClick={() => onEdit(vaccine.id)}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
            >
              Edit Record
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VaccineCard;