import { z } from 'zod';

// Auth Schemas
export const SignUpSchema = z
  .object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    full_name: z.string().min(2, 'Full name must be at least 2 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const SignInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const ResetPasswordSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

// Profile Schemas
export const UpdateProfileSchema = z.object({
  full_name: z.string().min(2, 'Full name must be at least 2 characters'),
  phone: z.string().optional(),
  bio: z.string().optional(),
});

export const ChangePasswordSchema = z.object({
  current_password: z.string().min(1, 'Current password is required'),
  new_password: z.string().min(8, 'Password must be at least 8 characters'),
  confirm_password: z.string(),
}).refine((data) => data.new_password === data.confirm_password, {
  message: 'Passwords do not match',
  path: ['confirm_password'],
});

// Address Schemas
export const AddressSchema = z.object({
  full_name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Invalid phone number'),
  street_address: z.string().min(5, 'Street address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'District is required'),
  postal_code: z.string().optional(),
  country: z.string().min(2, 'Country is required'),
  is_default: z.boolean().optional(),
});

// Product Schemas
export const CreateProductSchema = z.object({
  name: z.string().min(3, 'Product name is required'),
  description: z.string().min(10, 'Description is too short'),
  category_id: z.string().uuid('Invalid category'),
  brand: z.string().min(2, 'Brand is required'),
  price: z.number().positive('Price must be positive'),
  discount_percentage: z.number().min(0).max(100).optional(),
  stock_quantity: z.number().int().min(0, 'Stock quantity must be positive'),
  image_url: z.string().url('Invalid URL').optional().or(z.literal('')),
});

// Review Schemas
export const ReviewSchema = z.object({
  rating: z.number().min(1).max(5),
  title: z.string().min(3, 'Title is required'),
  comment: z.string().min(10, 'Comment must be at least 10 characters'),
});

// Checkout Schemas
export const CheckoutSchema = z.object({
  full_name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Invalid phone number'),
  street_address: z.string().min(5, 'Street address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'District is required'),
  postal_code: z.string().optional(),
  country: z.string().min(2, 'Country is required'),
  notes: z.string().optional(),
});

// Export types from schemas
export type SignUpInput = z.infer<typeof SignUpSchema>;
export type SignInInput = z.infer<typeof SignInSchema>;
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof ResetPasswordSchema>;
export type UpdateProfileInput = z.infer<typeof UpdateProfileSchema>;
export type ChangePasswordInput = z.infer<typeof ChangePasswordSchema>;
export type AddressInput = z.infer<typeof AddressSchema>;
export type CreateProductInput = z.infer<typeof CreateProductSchema>;
export type ReviewInput = z.infer<typeof ReviewSchema>;
export type CheckoutInput = z.infer<typeof CheckoutSchema>;
