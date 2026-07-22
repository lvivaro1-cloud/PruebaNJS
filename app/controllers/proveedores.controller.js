const db = require("../models");

// Modelo Proveedor
const Proveedor = db.proveedores;

// Crear y guardar un nuevo proveedor
exports.create = (req, res) => {

    if (!req.body.nombre) {
        res.status(400).send({
            message: "El nombre del proveedor es obligatorio."
        });
        return;
    }

    const proveedor = {
        nombre: req.body.nombre,
        direccion: req.body.direccion,
        correo: req.body.correo,
        telefono: req.body.telefono,
        ingreso: req.body.ingreso,
        status: req.body.status
    };

    Proveedor.create(proveedor)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el proveedor."
            });
        });
};

// Obtener todos los proveedores
exports.findAll = (req, res) => {

    Proveedor.findAll()
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al obtener los proveedores."
            });
        });

};

// Buscar un proveedor por ID
exports.findOne = (req, res) => {

    const id = req.params.id;

    Proveedor.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `No se encontró el proveedor con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al buscar el proveedor con id=" + id
            });
        });

};

// Actualizar un proveedor
exports.update = (req, res) => {

    const id = req.params.id;

    Proveedor.update(req.body, {
        where: { id: id }
    })
        .then(num => {

            if (num == 1 || num[0] == 1) {
                res.send({
                    message: "Proveedor actualizado correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo actualizar el proveedor con id=${id}.`
                });
            }

        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar el proveedor con id=" + id
            });
        });

};

// Eliminar un proveedor
exports.delete = (req, res) => {

    const id = req.params.id;

    Proveedor.destroy({
        where: { id: id }
    })
        .then(num => {

            if (num == 1) {
                res.send({
                    message: "Proveedor eliminado correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo eliminar el proveedor con id=${id}.`
                });
            }

        })
        .catch(err => {
            res.status(500).send({
                message: "Error al eliminar el proveedor con id=" + id
            });
        });

};

exports.findAllStatus = (req, res) => {

    Proveedor.findAll({
        where: {
            status: true
        }
    })
    .then(data => {
        res.send(data);
    })
    .catch(err => {
        res.status(500).send({
            message: err.message || "Error al obtener los proveedores activos."
        });
    });

};

// Eliminar todos los proveedores
exports.deleteAll = (req, res) => {

    Proveedor.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({
                message: `${nums} proveedores eliminados correctamente.`
            });
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al eliminar los proveedores."
            });
        });

};

