'use server';

import type { Product } from '@/lib/types';

export async function submitProducts(products: Product[]): Promise<{ success: boolean; message: string }> {
  if (!products || products.length === 0) {
    return { success: false, message: 'No products to submit.' };
  }

  console.log('Submitting products to the backend...');
  
  // In a real application, you would make a fetch call to your Python/Flask backend here.
  // See README.md for a complete example.
  try {
    // The README provides instructions for setting up a backend on localhost:5000
    const response = await fetch('http://127.0.0.1:5000/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(products),
    }) ;
    if (!response.ok) {
       const errorData = await response.json().catch(() => ({ error: 'Failed to parse error response from server.' }));
       throw new Error(errorData.error || 'Failed to submit products.');
    }
    const result = await response.json();
    console.log('Submission successful:', result);
    return { success: true, message: result.message };
  } catch (error) {
    console.error('Submission failed:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    // Add a more specific message for network errors
    if (errorMessage.includes('fetch failed')) {
      return { success: false, message: 'Could not connect to the backend server. Is it running?' };
    }
    return { success: false, message: errorMessage };
  }
}
