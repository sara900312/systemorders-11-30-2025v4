import { useState, useCallback, useEffect } from 'react';
import { getSecondOrders, type SecondProjectOrder } from '@/services/secondProjectOrdersService';

interface UseSecondProjectOrdersListResult {
  ordersSecond: SecondProjectOrder[] | null;
  loadingSecond: boolean;
  errorSecond: Error | null;
  refreshSecondOrders: () => Promise<void>;
}

/**
 * Hook to fetch and manage orders from the second Supabase project
 * Exposes: ordersSecond, loadingSecond, errorSecond, refreshSecondOrders
 */
export function useSecondProjectOrdersList(): UseSecondProjectOrdersListResult {
  const [ordersSecond, setOrdersSecond] = useState<SecondProjectOrder[] | null>(null);
  const [loadingSecond, setLoadingSecond] = useState(false);
  const [errorSecond, setErrorSecond] = useState<Error | null>(null);

  const refreshSecondOrders = useCallback(async () => {
    console.log('🎣 [Hook] useSecondProjectOrdersList: Starting fetch...');

    setLoadingSecond(true);
    setErrorSecond(null);

    const { data, error } = await getSecondOrders();

    console.log('🎣 [Hook] Service response received:', {
      data: data,
      error: error,
      dataType: typeof data,
      isArray: Array.isArray(data),
      dataLength: Array.isArray(data) ? data.length : 'N/A'
    });

    if (error) {
      console.error('🎣 [Hook] useSecondProjectOrdersList: Error occurred:', error);
      console.error('🎣 [Hook] Error details:', {
        message: error.message,
        stack: error.stack
      });
      setErrorSecond(error);
      setOrdersSecond(null);
    } else if (data) {
      console.log('🎣 [Hook] useSecondProjectOrdersList: Data received successfully');
      console.log('🎣 [Hook] Orders count:', data.length || 0);
      console.log('🎣 [Hook] Sample order:', data[0] || 'No orders');

      const dataToSet = Array.isArray(data) ? data : (data ? [data] : []);
      console.log('🎣 [Hook] Setting ordersSecond state:', {
        dataToSet: dataToSet,
        length: dataToSet.length
      });

      setOrdersSecond(dataToSet);
    } else {
      console.warn('🎣 [Hook] No data or error returned from service');
      setOrdersSecond([]);
    }

    setLoadingSecond(false);
  }, []);

  // Fetch orders on mount
  useEffect(() => {
    console.log('🎣 [Hook] Component mounted, calling refreshSecondOrders');
    refreshSecondOrders();
  }, [refreshSecondOrders]);

  // Log state updates
  useEffect(() => {
    console.log('🎣 [Hook] State updated:', {
      ordersSecond: ordersSecond,
      ordersCount: ordersSecond?.length || 0,
      loadingSecond: loadingSecond,
      errorSecond: errorSecond?.message || null
    });
  }, [ordersSecond, loadingSecond, errorSecond]);

  return { ordersSecond, loadingSecond, errorSecond, refreshSecondOrders };
}
