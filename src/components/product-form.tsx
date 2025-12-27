'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { categories, type Product, type Category } from '@/lib/types';
import { PlusCircle } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(1, { message: 'Product name is required.' }),
  price: z.coerce.number().positive({ message: 'Price must be a positive number.' }),
  category: z.enum(categories, { required_error: 'Please select a category.' }),
});

type ProductFormValues = z.infer<typeof formSchema>;

interface ProductFormProps {
  onAddProduct: (product: Product) => void;
}

const discountRates: Record<Category, number> = {
  'Furniture': 0.10, // 10%
  'Fashion': 0.15, // 15%
  'Electronics and Home Appliances': 0.08, // 8%
};

export function ProductForm({ onAddProduct }: ProductFormProps) {
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      price: undefined,
    },
  });

  function onSubmit(data: ProductFormValues) {
    const discount = discountRates[data.category];
    const discountedAmount = data.price * discount;
    const finalPrice = data.price - discountedAmount;

    const newProduct: Product = {
      id: crypto.randomUUID(),
      name: data.name,
      price: data.price,
      category: data.category,
      discount: discount * 100,
      discountedAmount: discountedAmount,
      finalPrice: finalPrice,
    };

    onAddProduct(newProduct);
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="lg:col-span-1">
                <FormLabel>Product Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Modern Sofa" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product Price</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g. 499.99" step="0.01" {...field} value={field.value ?? ''} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex justify-end pt-2">
            <Button type="submit">
              <PlusCircle className="mr-2 h-4 w-4" /> Add Product
            </Button>
        </div>
      </form>
    </Form>
  );
}
