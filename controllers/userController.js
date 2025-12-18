import db from "../config/db.js";


// GET ALL USERS

export const getUser = (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) {
            return res.status(500).json({ message: err });
        }

        res.json(result);
    });
};


// CREATE USER

export const saveUser = (req, res) => {
    const { name, email, password } = req.body;

    db.query(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email, password],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err });
            }

            res.status(201).json({
                message: "User berhasil ditambahkan",
                id: result.insertId,
                name,
                email
            });
        }
    );
};

// GET USER BY ID

export const getUserById = (req, res) => {
    const { id } = req.params;

    db.query(
        "SELECT * FROM users WHERE id = ?",
        [id],
        (err, results) => {
            if (err) {
                return res.status(500).json({ message: err });
            }

            if (results.length === 0) {
                return res.status(404).json({ message: "Data tidak ditemukan" });
            }

            res.json(results[0]);
        }
    );
};


// UPDATE USER

export const updateUser = (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    db.query(
        "UPDATE users SET name = ?, email = ? WHERE id = ?",
        [name, email, id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err });
            }

            res.json({ message: "Data berhasil diupdate" });
        }
    );
};


// DELETE USER

export const deleteUser = (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM users WHERE id = ?",
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err });
            }

            res.json({ message: "Data berhasil dihapus" });
        }
    );
};
