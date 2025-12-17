const db = require('../config/database');

exports.createProduct = async ( req, res) => {
    const{name, price} = req.body;
    const [results] = await db.query('INSERT INTO products VALUES (?,?)',
        [name, price]
    );
    res.status(201).json({id : results.insertId});
};