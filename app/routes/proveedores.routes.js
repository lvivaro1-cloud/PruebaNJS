module.exports = app => {

    const proveedores = require("../controllers/proveedores.controller.js");

    var router = require("express").Router();

    // Crear un nuevo proveedor
    router.post("/create/", proveedores.create);

    // Obtener todos los provee dores
    router.get("/", proveedores.findAll);

    // Obtener todos los proveedores activos
    router.get("/status", proveedores.findAllStatus);

    // Obtener un proveedor por ID
    router.get("/:id", proveedores.findOne);

    // Actualizar un proveedor
    router.put("/update/:id", proveedores.update);

    // Eliminar un proveedor por ID
    router.delete("/delete/:id", proveedores.delete);

    // Eliminar todos los proveedores
    router.delete("/delete/", proveedores.deleteAll);

    // Endpoint principal
    app.use("/api/proveedores", router);

};