import { libroCreateSchema } from "../schemas/libro.schema.js";
import {
  listLibros,
  getLibro,
  createLibro,
  deleteLibro,
  isUUID
} from "../services/libros.service.js";


export async function getAll(_req, res, next) {
  try {
    const libros = await listLibros();
    res.status(200).json(libros);
  } catch (e) {
    next(e);
  }
}


export async function getById(req, res, next) {
  try {
    const { id } = req.params;
    if (!isUUID(id)) return res.status(400).json({ error: "ID invalido" });

    const libro = await getLibro(id);
    if (!libro) return res.status(404).json({ error: "Libro no encontrado" });

    res.status(200).json(libro);
  } catch (e) {
    next(e);
  }
}


export async function create(req, res, next) {
  try {
    const { error, value } = libroCreateSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        error: error.details.map(d => d.message).join("; ")
      });
    }

    const created = await createLibro(value);
    res.status(201).json(created);
  } catch (e) {
    if (e.statusCode === 409) {
      return res.status(409).json({ error: e.message });
    }
    next(e);
  }
}


export async function remove(req, res, next) {
  try {
    const { id } = req.params;
    if (!isUUID(id)) return res.status(400).json({ error: "ID invalido" });

    const ok = await deleteLibro(id);
    if (!ok) return res.status(404).json({ error: "Libro no encontrado" });

    res.status(200).json({ message: "Libro eliminado correctamente" });
  } catch (e) {
    next(e);
  }
}
