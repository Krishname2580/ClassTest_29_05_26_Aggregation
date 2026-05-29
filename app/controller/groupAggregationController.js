
const Employee = require('../models/employee');

class groupAggregationController {

    async countEmployees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        totalEmployees: { $sum: 1 }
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

    
    async totalSalaryEmployees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        totalSalary: { $sum: "$salary" }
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


    async avgSalaryEmployees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        avgSalary: { $avg: "$salary" }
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


    async maxMinSalaryEmployees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        maxSalary: { $max: "$salary" },
                        minSalary: { $min: "$salary" },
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

    async cityWiseEmployees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$city",
                        totalEmployees: { $sum: 1}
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


    async findDepartment(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        totalEmployees: { $sum: 1}
                    }
                },{
                    $match: {
                        totalEmployees: {$gt: 2}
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



}

module.exports = new groupAggregationController();