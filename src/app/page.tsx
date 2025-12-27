'use client';

import { useState } from 'react';
import type { Product } from '@/lib/types';
import { ProductForm } from '@/components/product-form';
import { ProductTable } from '@/components/product-table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Package } from 'lucide-react';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  const addProduct = (product: Product) => {
    setProducts((prevProducts) => [...prevProducts, product]);
  };

  return (
    <main className="container mx-auto p-4 md:p-8">
      <div className="flex items-center gap-4 mb-8">
         <div className="bg-primary/10 p-3 rounded-lg">
             <Package className="h-8 w-8 text-primary" />
         </div>
         <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">
              PriceWise Product Entry
            </h1>
            <p className="text-muted-foreground">
              Add products, see discounted prices, and submit your list.
            </p>
         </div>
      </div>

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Add New Product</CardTitle>
            <CardDescription>Fill in the details to add a product to the preview list.</CardDescription>
          </CardHeader>
          <CardContent>
            <ProductForm onAddProduct={addProduct} />
          </CardContent>
        </Card>

        <ProductTable products={products} setProducts={setProducts} />
      </div>
    </main>
  );
}
