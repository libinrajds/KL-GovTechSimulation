const { z } = require('zod');

exports.signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  mobile: z.string().min(10),
  password: z.string().min(8),
  confirmPassword: z.string().min(8)
});