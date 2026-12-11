import { Router } from "express";

const InventarioRouter = Router();

const inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

InventarioRouter.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body;

    console.log("info del body: ", { nombre, tipo, cantidad, valor });

    if (nombre === undefined || nombre === null || nombre === "" || nombre.trim() === "") {
        return res.status(400).json({ message: "el nombre es obligatorio" });
    }

    if (tipo === undefined || tipo === null || !TIPOS_VALIDOS.includes(tipo.toUpperCase())) {
        return res.status(400).json({ message: "el tipo debe ser ARMA, ARMADURA o CONSUMIBLE" });
    }

    if (cantidad === undefined || cantidad === null || typeof cantidad !== "number" || cantidad <= 0) {
        return res.status(400).json({ message: "la cantidad es obligatoria y debe ser mayor a cero" });
    }

    if (valor === undefined || valor === null || typeof valor !== "number" || valor < 0) {
        return res.status(400).json({ message: "el valor es obligatorio y no puede ser negativo" });
    }

    const nuevoId = inventario.length > 0 ? inventario[inventario.length - 1].id + 1 : 1;

    const nuevoObjeto = {
        id: nuevoId,
        nombre: nombre,
        tipo: tipo.toUpperCase(),
        cantidad: cantidad,
        valor: valor
    };

    inventario.push(nuevoObjeto);

    res.status(201).json(nuevoObjeto);
});

InventarioRouter.get("/", (req, res) => {
    res.status(200).json(inventario);
});

InventarioRouter.post("/:id/usar", (req, res) => {
    const id = req.params.id;

    console.log("informacion de los params: ", id);

    if (id === undefined) {
        return res.status(400).json({ message: "el id es obligatorio" });
    }

    const indice = inventario.findIndex(item => item.id === parseInt(id));

    if (indice === -1) {
        return res.status(404).json({ message: "objeto no encontrado" });
    }

    const objeto = inventario[indice];

    if (objeto.cantidad <= 0) {
        return res.status(400).json({ message: "no se puede utilizar un objeto con cantidad igual a cero" });
    }

    objeto.cantidad = objeto.cantidad - 1;

    if (objeto.cantidad === 0) {
        inventario.splice(indice, 1);
        return res.status(200).json({
            message: `Se utilizó ${objeto.nombre} y se eliminó del inventario porque su cantidad llegó a cero`
        });
    }

    res.status(200).json({
        message: `Se utilizó ${objeto.nombre}`,
        objeto: objeto
    });
});

export default InventarioRouter;