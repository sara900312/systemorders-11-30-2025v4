/**
 * Utility functions for normalizing items field from orders
 * Handles multiple formats: null, array, JSON string, or object
 */

export interface ParsedOrderItem {
  price?: number;
  quantity?: number;
  name?: string;
  product_id?: number;
  product_name?: string;
  discounted_price?: number;
  [key: string]: unknown;
}

/**
 * Normalize items field to always return an array
 * Handles: null, array, JSON string, object, or any other type
 *
 * @param items - Items field from order (can be null, array, JSON string, or object)
 * @returns Normalized array of items
 */
export function normalizeItems(items: unknown): ParsedOrderItem[] {
  console.log('📦 [normalizeItems] Input:', {
    items: items,
    type: typeof items,
    isArray: Array.isArray(items),
    isNull: items === null,
    isUndefined: items === undefined
  });

  try {
    // Handle null or undefined
    if (items === null || items === undefined) {
      console.log('📦 [normalizeItems] Null/undefined input, returning empty array');
      return [];
    }

    // Handle if already an array
    if (Array.isArray(items)) {
      console.log('📦 [normalizeItems] Already an array, returning as-is');
      return items as ParsedOrderItem[];
    }

    // Handle JSON string
    if (typeof items === 'string') {
      // Check if it's a valid JSON string
      if (items.trim().length === 0) {
        console.log('📦 [normalizeItems] Empty string, returning empty array');
        return [];
      }

      try {
        const parsed = JSON.parse(items);
        console.log('📦 [normalizeItems] Successfully parsed JSON string:', parsed);

        // If parsed result is an array, return it
        if (Array.isArray(parsed)) {
          return parsed as ParsedOrderItem[];
        }

        // If parsed result is an object, wrap it in an array
        if (typeof parsed === 'object' && parsed !== null) {
          console.log('📦 [normalizeItems] Parsed JSON is an object, wrapping in array');
          return [parsed] as ParsedOrderItem[];
        }

        // Otherwise return empty array
        console.log('📦 [normalizeItems] Parsed JSON is not object/array, returning empty array');
        return [];
      } catch (parseError) {
        console.error('❌ [normalizeItems] Failed to parse JSON string:', {
          error: parseError,
          input: items
        });
        return [];
      }
    }

    // Handle plain object
    if (typeof items === 'object' && items !== null) {
      console.log('📦 [normalizeItems] Plain object, wrapping in array');
      return [items as ParsedOrderItem];
    }

    // Handle any other type
    console.log('📦 [normalizeItems] Unknown type, returning empty array');
    return [];
  } catch (error) {
    console.error('❌ [normalizeItems] Unexpected error:', {
      error: error,
      items: items
    });
    return [];
  }
}

/**
 * Parse items with fallback to normalizeItems
 * Backwards compatible function for existing code using parseOrderItems
 *
 * @param itemsStr - Items field from order
 * @returns Normalized array of items
 */
export function parseOrderItems(itemsStr: unknown): ParsedOrderItem[] {
  return normalizeItems(itemsStr);
}
