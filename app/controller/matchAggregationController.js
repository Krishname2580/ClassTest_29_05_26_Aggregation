
const Employee = require('../models/employee');

class matchAggregationController {


    async findITEmployees(req, res) {
        try {

            const data = await Employee.aggregate([

                {
                    $match: {
                        department: "IT"
                    }
                }
            ])

            return res.status(200).json({
                success: true,
                total: data.length,
                data
            })

        } catch (error) {

            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async findSalary(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $match: {
                        salary: { $gt: 50000 }
                    }
                }
            ]);

            return res.status(200).json({
                success: true,
                total: data.length,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async activeEmployee(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $match: {
                        status: { $eq: "Active" }
                    }
                }
            ]);

            return res.status(200).json({
                success: true,
                total: data.length,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }


    async employeeAge(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $match: {
                        age: { $gte: 25,
                            $lte: 35
                         }
                    }
                }
            ]);

            return res.status(200).json({
                success: true,
                total: data.length,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }


    async findKolkataEmployees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $match: {
                        city: "Kolkata",
                        salary: { $gt: 40000 }
                    }
                }
            ]);

            return res.status(200).json({
                success: true,
                total: data.length,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}


module.exports = new matchAggregationController();