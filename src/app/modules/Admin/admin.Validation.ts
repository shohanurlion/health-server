import { z as Z, ZodObject } from 'zod';

const update = Z.object({
body: Z.object({
  name: Z.string().optional(),
  contactNumber: Z.string().optional(),
}),
});

export const AdminValidation = {
  update,
};