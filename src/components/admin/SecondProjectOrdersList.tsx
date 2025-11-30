import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, AlertCircle, Package } from 'lucide-react';
import { ArabicText } from '@/components/ui/arabic-text';
import { useSecondProjectOrdersList } from '@/hooks/useSecondProjectOrdersList';
import { type SecondProjectOrder } from '@/services/secondProjectOrdersService';
import { normalizeItems } from '@/utils/itemsNormalization';

interface SecondProjectOrdersListProps {
  collapsible?: boolean;
}

export const SecondProjectOrdersList: React.FC<SecondProjectOrdersListProps> = ({ collapsible = false }) => {
  console.log('📌 SecondProjectOrdersList component rendered');

  const { ordersSecond, loadingSecond, errorSecond, refreshSecondOrders } = useSecondProjectOrdersList();
  const [isExpanded, setIsExpanded] = React.useState(!collapsible);

  // Debug state from hook
  React.useEffect(() => {
    console.log('📊 [Component] Hook state received:', {
      ordersSecond: ordersSecond,
      ordersCount: ordersSecond?.length || 0,
      loadingSecond: loadingSecond,
      errorSecond: errorSecond?.message || null,
      ordersType: typeof ordersSecond,
      isArray: Array.isArray(ordersSecond)
    });
  }, [ordersSecond, loadingSecond, errorSecond]);

  const getStatusColor = (status: string): string => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'assigned':
        return 'bg-blue-100 text-blue-800';
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'delivered':
        return 'bg-purple-100 text-purple-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string): string => {
    const statusMap: { [key: string]: string } = {
      'pending': 'قيد الانتظار',
      'assigned': 'معين',
      'available': 'متاح',
      'delivered': 'تم التسليم',
      'rejected': 'مرفوض'
    };
    return statusMap[status?.toLowerCase()] || status;
  };

  // Debug before rendering
  console.log('🔥 FINAL ORDERS:', {
    ordersSecond: ordersSecond,
    ordersCount: ordersSecond?.length || 0,
    loadingSecond: loadingSecond,
    errorSecond: errorSecond?.message || null,
    isExpanded: isExpanded
  });

  const renderOrderItem = (order: SecondProjectOrder) => {
    const items = normalizeItems(order.items);

    return (
      <div key={order.id} className="border border-gray-200 rounded-lg p-4 bg-white hover:bg-gray-50 transition-colors">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-3">
          <div>
            <p className="text-xs text-gray-600 font-medium">
              <ArabicText>رقم الطلب</ArabicText>
            </p>
            <p className="text-sm font-semibold text-gray-900">{order.order_code}</p>
          </div>

          <div>
            <p className="text-xs text-gray-600 font-medium">
              <ArabicText>اسم العميل</ArabicText>
            </p>
            <p className="text-sm font-semibold text-gray-900">{order.customer_name}</p>
          </div>

          <div>
            <p className="text-xs text-gray-600 font-medium">
              <ArabicText>رقم الهاتف</ArabicText>
            </p>
            <p className="text-sm font-semibold text-gray-900">{order.customer_phone}</p>
          </div>

          <div>
            <p className="text-xs text-gray-600 font-medium">
              <ArabicText>المبلغ الإجمالي</ArabicText>
            </p>
            <p className="text-sm font-semibold text-green-600">{order.total_amount} IQD</p>
          </div>

          <div>
            <p className="text-xs text-gray-600 font-medium">
              <ArabicText>الحالة</ArabicText>
            </p>
            <Badge className={getStatusColor(order.order_status || order.status)}>
              {getStatusLabel(order.order_status || order.status)}
            </Badge>
          </div>

          <div>
            <p className="text-xs text-gray-600 font-medium">
              <ArabicText>المتجر</ArabicText>
            </p>
            <p className="text-sm font-semibold text-gray-900">{order.main_store_name}</p>
          </div>

          {order.customer_address && (
            <div className="lg:col-span-2">
              <p className="text-xs text-gray-600 font-medium">
                <ArabicText>العنوان</ArabicText>
              </p>
              <p className="text-sm text-gray-900">{order.customer_address}</p>
            </div>
          )}

          {order.created_at && (
            <div>
              <p className="text-xs text-gray-600 font-medium">
                <ArabicText>التاريخ</ArabicText>
              </p>
              <p className="text-xs text-gray-600">
                {new Date(order.created_at).toLocaleDateString('ar-IQ')}
              </p>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs font-semibold text-gray-700 mb-2">
              <ArabicText>المنتجات ({items.length})</ArabicText>
            </p>
            <div className="flex flex-wrap gap-2">
              {items.map((item, idx) => (
                <div key={idx} className="text-xs bg-blue-50 border border-blue-200 rounded px-2 py-1">
                  <span className="text-gray-700">
                    <ArabicText>الكمية</ArabicText>: {item.quantity} × {item.price} IQD
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <Card className="border-blue-200 bg-blue-50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div
            className={`flex items-center gap-2 ${collapsible ? 'cursor-pointer' : ''}`}
            onClick={collapsible ? () => setIsExpanded(!isExpanded) : undefined}
          >
            <CardTitle className="flex items-center gap-2 text-blue-800">
              <Package className="w-5 h-5" />
              <ArabicText>طلبات المشروع الثاني (Second Project Orders)</ArabicText>
            </CardTitle>
            {collapsible && (
              <span className="text-blue-600">
                {isExpanded ? '▼' : '▶'}
              </span>
            )}
          </div>

          <Button
            onClick={refreshSecondOrders}
            disabled={loadingSecond}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            {loadingSecond ? (
              <>
                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-primary"></div>
                <ArabicText>جاري التحديث...</ArabicText>
              </>
            ) : (
              <>
                <RefreshCw className="w-3 h-3" />
                <ArabicText>تحديث</ArabicText>
              </>
            )}
          </Button>
        </div>
        <CardDescription>
          {ordersSecond?.length || 0} طلب من المشروع الثاني
        </CardDescription>
      </CardHeader>

      {isExpanded && (
        <CardContent className="space-y-4">
          {errorSecond && (
            <div className="p-4 rounded-md bg-red-50 border border-red-200 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-red-800 text-sm font-semibold">خطأ في تحميل الطلبات</p>
                <p className="text-red-700 text-xs mt-1">{errorSecond.message}</p>
              </div>
            </div>
          )}

          {loadingSecond && !ordersSecond && (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          )}

          {ordersSecond && ordersSecond.length === 0 && !loadingSecond && (
            <div className="text-center py-8 text-gray-600">
              <Package className="w-8 h-8 mx-auto mb-2 text-gray-400" />
              <p>
                <ArabicText>لا توجد طلبات</ArabicText>
              </p>
            </div>
          )}

          {ordersSecond && ordersSecond.length > 0 && (
            <div className="space-y-4">
              <div className="text-sm text-gray-600">
                <ArabicText>إجمالي الطلبات: {ordersSecond.length}</ArabicText>
              </div>
              {ordersSecond.map(order => renderOrderItem(order))}
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
};

export default SecondProjectOrdersList;
