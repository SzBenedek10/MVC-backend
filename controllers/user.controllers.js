const db = require('../config/database');

//POST végpont az adatok eltárolására a users táblában
exports.createUser = async (req, res) => {
    const { firstName, lastName, city, address, phone, email, gender } = req.body;

    const sql = `INSERT INTO users (firstName, lastName, city, address, phone, email, gender) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    db.query(sql, [firstName, lastName, city, address, phone, email, gender],
        //Callback függvény az esetleges adatbázis kapcsolódási hiba kezelésére, vagy a sikeres adatbázis művelet eredményének a visszaküldésére a kliensnek.
        function (err) {
            if (err) {
                console.log(err);
                return res.status(500).json({ message: 'Hiba történt az adatok rögzítése során!' })
            } else {
                return res.status(201).send({ message: 'Az adatok rögzítése sikeresvolt.', id: this.lastID, firstName, lastName, city, address, phone, email, gender });
            }
        }
    )
};

//GET végpont az adatbázis lekérésére
exports.getUsers = async (req, res) => {
    db.query(`SELECT * FROM users`, [], (err, records) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Hiba történt az adatok kiolvasása során!' });
        } else {
            return res.status(200).json(records);
        }
    })
};

//DELETE végpont az adatbázis egy sorának (id szerinti) törlésére
exports.deleteUser = async (req, res) => {
    //Az id elérése az URL paraméter listájából
    const { id } = req.params;

    //Az adatbázis egy sorának a törlése
    db.query(`DELETE FROM users WHERE id = ?`, [id],
        //Callback föggvény az esetleges törlési hiba kezelésére
        function (err) {
            if (err) {
                return res.status(500).send(err.message);
            } else {
                return res.status(200).json({ message: 'Sikeres adattörlés!' });
            }
        })
};

//PUT végpont a táblázat adataink a módosítására
exports.updateUser = async(req, res) => {
        //Az id elérése az URL paraméter listájából
        const { id } = req.params;
        const { firstName, lastName, city, address, phone, email, gender } = req.body;

        const sql = 'UPDATE users SET firstName = ?, lastName = ?, city = ?, address = ?, phone = ?, email = ?, gender = ? WHERE id = ?';

        db.query(sql, [firstName, lastName, city, address, phone, email, gender, id],
            //Callback föggvény az esetleges adatbázis elérési hiba kezelésére
            function (err) {
                if (err) {
                    return res.status(500).send(err.message);
                } else {
                    return res.status(200).json({ message: 'A felhasználó frissítése megtörtént!', id, firstName, lastName, city, address, phone, email, gender });
                }
            }
        )
};