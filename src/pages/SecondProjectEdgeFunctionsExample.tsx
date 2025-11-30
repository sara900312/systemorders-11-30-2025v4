import { useEffect, useState } from 'react';
import { useSecondProjectProducts } from '@/hooks/useSecondProjectProducts';
import { useSecondProjectOrders } from '@/hooks/useSecondProjectOrders';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function SecondProjectEdgeFunctionsExample() {
  const [orderId, setOrderId] = useState('');
  const { order, orderItems, loading: productsLoading, error: productsError, fetchProducts } = useSecondProjectProducts();
  const { assignmentResult, loading: ordersLoading, error: ordersError, assignOrders } = useSecondProjectOrders();

  useEffect(() => {
    console.log('📊 [Component] Rendering with order:', order);
    console.log('📊 [Component] Rendering with orderItems:', orderItems);
  }, [order, orderItems]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-purple-100 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Second Supabase Project - Edge Functions</h1>
          <p className="text-gray-600">Call get-order and auto-assign-orders from the second database</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Get Order Card */}
          <Card className="border-l-4 border-l-green-500">
            <CardHeader>
              <CardTitle className="text-lg">Get Order</CardTitle>
              <CardDescription>Fetch order details from second project</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Enter Order ID"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="w-full"
              />
              <Button
                onClick={() => fetchProducts(orderId)}
                disabled={productsLoading || !orderId}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                {productsLoading ? '⏳ Loading...' : '📋 Fetch Order'}
              </Button>

              {productsError && (
                <div className="p-3 rounded-md bg-red-50 border border-red-200">
                  <p className="text-red-800 text-sm font-semibold">❌ Error</p>
                  <p className="text-red-700 text-xs mt-1">{productsError.message}</p>
                </div>
              )}

              {order && (
                <div className="space-y-4">
                  <p className="text-sm font-semibold text-green-800">✅ Order retrieved successfully</p>
                  <div className="space-y-3 bg-green-50 rounded border border-green-200 p-3">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="text-gray-600">Order ID</p>
                        <p className="font-semibold text-gray-900">{order.id}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Order Code</p>
                        <p className="font-semibold text-gray-900">{order.order_code}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Status</p>
                        <p className="font-semibold text-gray-900">{order.order_status}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Total Amount</p>
                        <p className="font-semibold text-gray-900">{order.total_amount}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-gray-600">Customer Name</p>
                        <p className="font-semibold text-gray-900">{order.customer_name}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-gray-600">Customer Address</p>
                        <p className="font-semibold text-gray-900">{order.customer_address}</p>
                      </div>
                    </div>
                  </div>

                  {orderItems && orderItems.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-gray-700">Order Items ({orderItems.length})</p>
                      <div className="max-h-64 overflow-y-auto space-y-2">
                        {orderItems.map((item) => (
                          <div key={item.id} className="p-2 bg-gray-50 rounded border border-gray-200 text-xs">
                            <div className="flex justify-between">
                              <div>
                                <p className="font-semibold text-gray-900">{item.product_name}</p>
                                <p className="text-gray-600">Price: {item.price}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold">Qty: {item.quantity}</p>
                                <p className="text-gray-600">Total: {item.total_price}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Auto Assign Orders Card */}
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle className="text-lg">Auto Assign Orders</CardTitle>
              <CardDescription>Automatically assign pending orders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                onClick={assignOrders} 
                disabled={ordersLoading}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {ordersLoading ? '⏳ Assigning...' : '🎯 Assign Orders'}
              </Button>

              {ordersError && (
                <div className="p-3 rounded-md bg-red-50 border border-red-200">
                  <p className="text-red-800 text-sm font-semibold">❌ Error</p>
                  <p className="text-red-700 text-xs mt-1">{ordersError.message}</p>
                </div>
              )}

              {assignmentResult && (
                <div className="p-3 rounded-md bg-blue-50 border border-blue-200">
                  <p className="text-blue-800 text-sm font-semibold">✅ Success</p>
                  <pre className="text-xs overflow-auto mt-2">
                    {JSON.stringify(assignmentResult, null, 2)}
                  </pre>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* API Documentation */}
        <Card className="bg-gray-50 border-gray-300">
          <CardHeader>
            <CardTitle className="text-sm">API Documentation</CardTitle>
          </CardHeader>
          <CardContent className="text-xs space-y-4 font-mono">
            <div>
              <p className="font-semibold text-gray-900 mb-2">1. Get Order (GET/POST)</p>
              <p className="text-gray-700 break-all">
                https://ykyzviqwscrjjkucorlp.supabase.co/functions/v1/get-order
              </p>
              <p className="text-gray-600 mt-1">Required parameter: orderId</p>
              <p className="text-gray-600 text-xs">Optional: adminMode, storeId, x-store-id header</p>
            </div>

            <div className="border-t pt-4">
              <p className="font-semibold text-gray-900 mb-2">2. Auto Assign Orders (POST)</p>
              <p className="text-gray-700 break-all">
                https://ykyzviqwscrjjkucorlp.supabase.co/functions/v1/auto-assign-orders
              </p>
              <p className="text-gray-600 mt-1">No parameters required</p>
            </div>

            <div className="border-t pt-4">
              <p className="font-semibold text-gray-900 mb-2">Authentication</p>
              <p className="text-gray-700">
                Both requests use Bearer token from VITE_SUPABASE_ANON_KEY_SECOND
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Code Examples */}
        <Card className="bg-gray-50 border-gray-300">
          <CardHeader>
            <CardTitle className="text-sm">Code Examples</CardTitle>
          </CardHeader>
          <CardContent className="text-xs space-y-4">
            <div>
              <p className="font-semibold text-gray-900 mb-2">Using the Hook</p>
              <pre className="bg-gray-900 text-green-400 p-3 rounded overflow-auto text-xs">
{`import { useSecondProjectProducts } from '@/hooks/useSecondProjectProducts';
import { useSecondProjectOrders } from '@/hooks/useSecondProjectOrders';

function MyComponent() {
  const { products, fetchProducts } = useSecondProjectProducts();
  const { assignmentResult, assignOrders } = useSecondProjectOrders();

  return (
    <>
      <button onClick={fetchProducts}>Get Products</button>
      <button onClick={assignOrders}>Assign Orders</button>
    </>
  );
}`}
              </pre>
            </div>

            <div>
              <p className="font-semibold text-gray-900 mb-2">Using the Service Directly</p>
              <pre className="bg-gray-900 text-green-400 p-3 rounded overflow-auto text-xs">
{`import { getProductsSecond, assignOrdersSecond } from '@/services/secondProjectEdgeFunctions';

// Fetch products
const { data, error } = await getProductsSecond();

// Auto assign orders
const { data, error } = await assignOrdersSecond();`}
              </pre>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
