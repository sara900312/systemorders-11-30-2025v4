import { useState, useCallback } from 'react';
import { getOrderSecond, type OrderResponse, type OrderItem, type Order } from '@/services/secondProjectEdgeFunctions';

interface UseSecondProjectProductsResult {
  order: Order | null;
  orderItems: OrderItem[] | null;
  loading: boolean;
  error: Error | null;
  fetchProducts: (orderId: string, adminMode?: boolean, storeId?: string) => Promise<void>;
}

/**
 * Hook to fetch order from the second Supabase project
 * Calls the get-order edge function
 */
export function useSecondProjectProducts(): UseSecondProjectProductsResult {
  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchProducts = useCallback(async (orderId: string, adminMode = true, storeId?: string) => {
    setLoading(true);
    setError(null);

    console.log('🎣 [Hook] useSecondProjectProducts: Starting fetch with orderId:', orderId);

    const { data, error: fetchError } = await getOrderSecond(orderId, adminMode, storeId);

    if (fetchError) {
      console.error('🎣 [Hook] useSecondProjectProducts: Error occurred:', fetchError);
      setError(fetchError);
      setOrder(null);
      setOrderItems(null);
    } else if (data) {
      console.log('🎣 [Hook] useSecondProjectProducts: Data received:', data);
      console.log('🎣 [Hook] useSecondProjectProducts: Order:', data.order);
      console.log('🎣 [Hook] useSecondProjectProducts: Order Items:', data.order_items);

      setOrder(data.order);
      setOrderItems(data.order_items || []);
    }

    setLoading(false);
  }, []);

  return { order, orderItems, loading, error, fetchProducts };
}
