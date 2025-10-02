import Joi from "joi";

export const libroCreateSchema = Joi.object({
  title: Joi.string().min(2).max(200).required(),
  author: Joi.string().min(2).max(100).required(),
  year: Joi.number().integer().min(-3000).max(new Date().getFullYear()).optional()
});
