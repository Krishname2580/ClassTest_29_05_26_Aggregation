
const Employee = require('../models/employee');

class sortAggregationController {


    async accendingSalaryEmployees(req, res) {
        try {

            const data = await Employee.aggregate([

                {
                    $sort: {
                        salary: 1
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


    async decendingSalaryEmployees(req, res) {
        try {

            const data = await Employee.aggregate([

                {
                    $sort: {
                        salary: -1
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

    async sortEmployeesByAgeDescending(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $sort: {
                        age: -1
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

    async sortByDepartmentAndSalary(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $sort: {
                        department: 1,
                        salary: -1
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


module.exports = new sortAggregationController();