// Edge functions service for the second Supabase project
const SECOND_PROJECT_URL = import.meta.env.VITE_SUPABASE_URL_SECOND || "https://ykyzviqwscrjjkucorlp.supabase.co";
const SECOND_PROJECT_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY_SECOND || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlreXp2aXF3c2NyamprdWNvcmxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2NzA1NjcsImV4cCI6MjA3OTI0NjU2N30.sXpyumNFfZ_bqqZt28LOQQjDM040y7R-9-jIXy_KIps";

export interface OrderItem {
  id: number;
  product_id: number;
  quantity: number;
  merged_quantity?: number;
  price: number;
  total_price: number;
  product_name: string;
  discounted_price?: number;
  product: {
    id: number;
    name: string;
    price: number;
    discounted_price?: number;
    main_store_name: string;
  };
}

export interface Order {
  id: string;
  order_code: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  customer_city: string;
  customer_notes?: string;
  order_status: string;
  total_amount: number;
  subtotal?: number;
  created_at: string;
  updated_at?: string;
  main_store_name: string;
  assigned_store_id?: string;
  assigned_store_name?: string;
  store_response_status?: string;
  store_response_at?: string;
  rejection_reason?: string;
}

export interface OrderResponse {
  success: boolean;
  message: string;
  order: Order;
  order_items: OrderItem[];
  assigned_store?: {
    id: string;
    name: string;
  };
  visibility_info?: {
    admin_mode: boolean;
    customer_data_visible: boolean;
    store_id?: string;
  };
}

export interface Product {
  id: string;
  name: string;
  price?: number;
  description?: string;
  [key: string]: unknown;
}

export interface AutoAssignResponse {
  success: boolean;
  message: string;
  assignedOrders?: number;
  [key: string]: unknown;
}

/**
 * Fetch order details from the second Supabase project
 * POST request to: /functions/v1/get-order
 */
export async function getOrderSecond(orderId: string, adminMode = true, storeId?: string): Promise<{ data: OrderResponse | null; error: Error | null }> {
  try {
    const url = `${SECOND_PROJECT_URL}/functions/v1/get-order`;

    console.log('🔌 [Service] Fetching order from second project:', { orderId, adminMode, storeId });

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SECOND_PROJECT_KEY}`,
        ...(storeId && { 'x-store-id': storeId }),
      },
      body: JSON.stringify({ orderId, adminMode }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Failed to fetch order: ${response.status} ${JSON.stringify(errorData)}`);
    }

    const rawData = await response.json();
    console.log('📦 [Service] Raw response from edge function:', rawData);

    // Handle both response structures: { success: true, data: {...} } and { success: true, order: {...} }
    let orderResponse: OrderResponse;

    if (rawData.success) {
      // Edge function returns { success: true, message: "...", order: {...}, order_items: [...], ... }
      orderResponse = rawData as OrderResponse;
      console.log('✅ [Service] Order fetched successfully:', {
        orderId: orderResponse.order?.id,
        itemsCount: orderResponse.order_items?.length || 0
      });
    } else {
      throw new Error(rawData.error || 'Unknown error from edge function');
    }

    return { data: orderResponse, error: null };
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error('❌ [Service] Error fetching order from second project:', err);
    return { data: null, error: err };
  }
}

/**
 * Backward compatibility: getProductsSecond now calls getOrderSecond
 */
export async function getProductsSecond(): Promise<{ data: OrderResponse | null; error: Error | null }> {
  return getOrderSecond('');
}

/**
 * Auto-assign pending orders in the second Supabase project
 * POST request to: /functions/v1/auto-assign-orders
 * No parameters required
 */
export async function assignOrdersSecond(): Promise<{ data: AutoAssignResponse | null; error: Error | null }> {
  try {
    const url = `${SECOND_PROJECT_URL}/functions/v1/auto-assign-orders`;

    console.log('🔌 [Service] Assigning orders in second project');

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SECOND_PROJECT_KEY}`,
      },
      body: JSON.stringify({ ok: true }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Failed to assign orders: ${response.status} ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    console.log('✅ [Service] Orders auto-assigned in second project:', data);
    return { data: data as AutoAssignResponse, error: null };
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error('❌ [Service] Error assigning orders in second project:', err);
    return { data: null, error: err };
  }
}
