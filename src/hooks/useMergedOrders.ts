import { useState, useCallback, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { getSecondOrders, type SecondProjectOrder } from '@/services/secondProjectOrdersService';
import { normalizeItems } from '@/utils/itemsNormalization';

export interface MergedOrder {
  id: string;
  order_id?: string;
  customer_name: string;
  customer_phone: string;
  customer_address?: string;
  customer_city?: string;
  created_at: string;
  items?: unknown; // Store as-is, normalize when rendering
  order_code: string;
  status: string;
  order_status: string;
  total_amount: number;
  main_store_name: string;
  project: 'main' | 'second'; // Mark which project the order came from
  assigned_store_id?: string;
  assigned_store_name?: string;
  store_response_status?: string;
  store_response_at?: string;
  rejection_reason?: string;
  order_details?: string;
  customer_notes?: string;
  store_name?: string;
  product_price?: number;
  updated_at?: string;
  order_items?: any[];
  [key: string]: unknown;
}

interface UseMergedOrdersResult {
  mergedOrders: MergedOrder[] | null;
  loading: boolean;
  error: Error | null;
  refreshMergedOrders: () => Promise<void>;
}

/**
 * Hook to fetch and merge orders from both Supabase projects
 * Combines main project orders with second project orders
 * Each order has a 'project' field indicating its source
 */
export function useMergedOrders(): UseMergedOrdersResult {
  const [mergedOrders, setMergedOrders] = useState<MergedOrder[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const refreshMergedOrders = useCallback(async () => {
    console.log('🎣 [useMergedOrders] Starting merge fetch...');

    setLoading(true);
    setError(null);

    try {
      // Fetch main project orders
      console.log('🎣 [useMergedOrders] Fetching main project orders...');
      const { data: mainData, error: mainError } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (mainError) {
        console.error('❌ [useMergedOrders] Error fetching main orders:', mainError);
        throw new Error(`Failed to fetch main orders: ${mainError.message}`);
      }

      const mainOrders = (Array.isArray(mainData) ? mainData : (mainData ? [mainData] : [])) as MergedOrder[];
      console.log('✅ [useMergedOrders] Main orders fetched:', {
        count: mainOrders.length,
        sampleOrder: mainOrders[0]
      });

      // Mark main project orders
      const mainOrdersWithProject = mainOrders.map(order => ({
        ...order,
        project: 'main' as const,
        order_id: order.id // Ensure order_id is set
      }));

      // Fetch second project orders
      console.log('🎣 [useMergedOrders] Fetching second project orders...');
      const { data: secondData, error: secondError } = await getSecondOrders();

      if (secondError) {
        console.error('❌ [useMergedOrders] Error fetching second orders:', secondError);
        throw new Error(`Failed to fetch second project orders: ${secondError.message}`);
      }

      const secondOrders = (Array.isArray(secondData) ? secondData : (secondData ? [secondData] : [])) as SecondProjectOrder[];
      console.log('✅ [useMergedOrders] Second project orders fetched:', {
        count: secondOrders.length,
        sampleOrder: secondOrders[0]
      });

      // Mark second project orders
      const secondOrdersWithProject = secondOrders.map(order => ({
        ...order,
        id: order.id,
        order_id: order.id, // Ensure order_id is set
        project: 'second' as const
      }));

      // Merge both arrays
      const merged = [...mainOrdersWithProject, ...secondOrdersWithProject] as MergedOrder[];

      console.log('📊 [useMergedOrders] Merged orders:', {
        totalCount: merged.length,
        mainCount: mainOrdersWithProject.length,
        secondCount: secondOrdersWithProject.length,
        distribution: {
          byProject: {
            main: mainOrdersWithProject.length,
            second: secondOrdersWithProject.length
          },
          byStatus: merged.reduce((acc, order) => {
            const status = order.order_status || 'unknown';
            acc[status] = (acc[status] || 0) + 1;
            return acc;
          }, {} as Record<string, number>)
        }
      });

      setMergedOrders(merged);
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      console.error('❌ [useMergedOrders] Error merging orders:', error);
      setError(error);
      setMergedOrders(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch orders on mount
  useEffect(() => {
    console.log('🎣 [useMergedOrders] Component mounted, calling refreshMergedOrders');
    refreshMergedOrders();
  }, [refreshMergedOrders]);

  // Log state updates
  useEffect(() => {
    console.log('🎣 [useMergedOrders] State updated:', {
      mergedOrdersCount: mergedOrders?.length || 0,
      loading: loading,
      error: error?.message || null
    });
  }, [mergedOrders, loading, error]);

  return { mergedOrders, loading, error, refreshMergedOrders };
}
