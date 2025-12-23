import { z } from 'zod';

// Regex for allowing Arabic and English letters and spaces only
// \p{L} matches any unicode letter character
const nameRegex = /^[\p{L}\s]+$/u;

// Regex for strict Transaction ID (Hexadecimal)
const txIdRegex = /^(0x)?[0-9a-fA-F]{64}$/;

// Login Schema
export const loginSchema = z.object({
  name: z.string()
    .trim()
    .min(3, { message: "الاسم قصير جداً (3 أحرف على الأقل)" })
    .max(50, { message: "الاسم طويل جداً" })
    .regex(nameRegex, { message: "الاسم يجب أن يحتوي على أحرف حقيقية فقط (بدون أرقام أو رموز)" })
    .refine((val) => !/(.)\1{2,}/.test(val), { message: "الاسم يبدو غير حقيقي (تكرار مفرط للأحرف)" }) // Prevents "aaaaa"
    .refine((val) => val.split(' ').length >= 3, { message: "يرجى إدخال الاسم الثلاثي كما هو مطلوب" }), // Enforce 3 parts roughly
  
  phone: z.string()
    .trim()
    .min(10, { message: "رقم الهاتف يجب أن يكون 10 أرقام على الأقل" })
    .max(15, { message: "رقم الهاتف طويل جداً" })
    .regex(/^\+?[0-9]+$/, "يجب أن يحتوي رقم الهاتف على أرقام صحيحة فقط"),
    
  country: z.string().min(1, { message: "يرجى اختيار الدولة من القائمة" })
});

// Payment Schema
export const paymentSchema = z.object({
  amount: z.number({ required_error: "يرجى اختيار المبلغ" }).min(10),
  network: z.enum(['BEP20', 'TRC20']),
  txId: z.string()
    .trim()
    .regex(txIdRegex, { message: "رقم المعاملة غير صالح (يجب أن يتكون من حروف وأرقام Hexadecimal)" })
    .refine((val) => val.length === 64 || val.length === 66, { message: "طول رقم المعاملة غير صحيح (يجب أن يكون 64 أو 66 خانة)" })
});

// Admin Edit User Schema
export const editUserSchema = z.object({
  name: z.string().min(3, "الاسم قصير جداً").regex(nameRegex, "أحرف فقط"),
  phone: z.string().min(10, "رقم الهاتف غير صالح"),
  country: z.string().min(1, "الدولة مطلوبة"),
  amountPaid: z.number().optional(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type PaymentFormValues = z.infer<typeof paymentSchema>;
export type EditUserFormValues = z.infer<typeof editUserSchema>;
