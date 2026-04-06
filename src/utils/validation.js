import { z } from "zod";

export const checkoutSchema = z.object({
  nama: z.string().min(3, "Nama minimal 3 karakter"),

  alamat: z.string().min(5, "Alamat terlalu pendek"),

  telepon: z
    .string()
    .min(10, "Nomor minimal 10 digit")
    .regex(/^[0-9]+$/, "Nomor harus berupa angka"),
});
