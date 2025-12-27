'use client';

import React, { useTransition } from 'react';
import type { Product } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { submitProducts } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Send, ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';

interface ProductTableProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

export function ProductTable({ products, setProducts }: ProductTableProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmission = () => {
    startTransition(async () => {
      const result = await submitProducts(products);
      if (result.success) {
        toast({
          title: 'Success!',
          description: result.message,
        });
        setProducts([]);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.message,
        });
      }
    });
  };
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Preview</CardTitle>
        <CardDescription>Review your products before final submission.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Discount</TableHead>
                <TableHead className="text-right">Discount Amt.</TableHead>
                <TableHead className="text-right font-semibold">Final Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.length > 0 ? (
                products.map((product) => (
                  <TableRow key={product.id} className="animate-in fade-in-0">
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell className="text-right tabular-nums">{formatCurrency(product.price)}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell className="text-right tabular-nums">{product.discount}%</TableCell>
                    <TableCell className="text-right text-red-500 tabular-nums">-{formatCurrency(product.discountedAmount)}</TableCell>
                    <TableCell className="text-right font-semibold tabular-nums">{formatCurrency(product.finalPrice)}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <ShoppingCart className="h-8 w-8" />
                      <span>No products added yet.</span>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
      {products.length > 0 && (
        <CardFooter className="flex justify-end border-t pt-6">
          <Button onClick={handleSubmission} disabled={isPending} className="bg-accent text-accent-foreground hover:bg-accent/90">
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Send className="mr-2 h-4 w-4" />
            )}
            Confirm & Submit
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
