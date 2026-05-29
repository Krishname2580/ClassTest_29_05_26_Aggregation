
const Employee = require('../models/employee');

class AggregationController {


    async createAggregation(req, res) {
        try {

            const {
                name,
                department,
                salary,
                age,
                city,
                joiningDate,
                status
            } = req.body;

            if (
                !name ||
                !department ||
                !salary ||
                !age ||
                !city ||
                !joiningDate
            ) {
                return res.status(400).json({
                    success: false,
                    message: 'All fields are required'
                });
            }

            const employee = await Employee.create({
                name,
                department,
                salary,
                age,
                city,
                joiningDate,
                status: status || 'Active'
            });

            return res.status(201).json({
                success: true,
                message: 'Employee created successfully',
                data: employee
            });

        } catch (error) {

            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async getEmployees(req, res) {
        try {
            const employees = await Employee.find()

            return res.status(200).json({
                status: true,
                total: employees.length,
                data: employees
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async top5HighestPaidEmployees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $sort: {
                        salary: -1
                    }
                }, {
                    $limit: 5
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

    async first10Employees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $limit: 10
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async top3YoungestEmployees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $sort: {
                        age: 1
                    }
                },
                {
                    $limit: 3
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }


    // skip
    async skipFirst5Employees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $skip: 5
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async page2Employees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $skip: 10
                },
                {
                    $limit: 10
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async page3Employees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $skip: 40
                },
                {
                    $limit: 20
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }


    // add
    async employeeBonus(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $addFields: {
                        bonus: {
                            $multiply: ["$salary", 0.10]
                        }
                    }
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async annualSalary(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $addFields: {
                        annualSalary: {
                            $multiply: ["$salary", 12]
                        }
                    }
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }


    async salaryCategory(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $addFields: {
                        salaryCategory: {
                            $switch: {
                                branches: [
                                    {
                                        case: { $gt: ["$salary", 70000] },
                                        then: "High"
                                    },
                                    {
                                        case: { $gte: ["$salary", 40000] },
                                        then: "Medium"
                                    }
                                ],
                                default: "Low"
                            }
                        }
                    }
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async employeeLabel(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $addFields: {
                        employeeLabel: {
                            $concat: [
                                "$name",
                                " - ",
                                "$department",
                                " Department"
                            ]
                        }
                    }
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // sample
    async randomEmployees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $sample: {
                        size: 5
                    }
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }


    async randomITEmployees(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $match: {
                        department: "IT"
                    }
                },
                {
                    $sample: {
                        size: 3
                    }
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }


    // mixed

    async top5DepartmentsByAvgSalary(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $match: {
                        status: "Active"
                    }
                },
                {
                    $group: {
                        _id: "$department",
                        averageSalary: { $avg: "$salary" }
                    }
                },
                {
                    $sort: {
                        averageSalary: -1
                    }
                },
                {
                    $limit: 5
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async generatedepartmentReport(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        totalEmployees: { $sum: 1 },
                        totalSalary: { $sum: "$salary" },
                        averageSalary: { $avg: "$salary" },
                        maximumSalary: { $max: "$salary" },
                        minimumSalary: { $min: "$salary" }
                    }
                },
                {
                    $sort: {
                        averageSalary: -1
                    }
                }
            ]);

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // bonus advance
    async secondHighestSalary(req, res) {
        try {

            const data = await Employee.aggregate([
                { $sort: { salary: -1 } },
                { $skip: 1 },
                { $limit: 1 }
            ]);

            return res.status(200).json({ success: true, data });

        } catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    async currentYearEmployees(req, res) {
        try {

            const currentYear = new Date().getFullYear();

            const data = await Employee.aggregate([
                {
                    $match: {
                        $expr: {
                            $eq: [
                                { $year: "$joiningDate" },
                                currentYear
                            ]
                        }
                    }
                }
            ]);

            return res.status(200).json({ success: true, data });

        } catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }


    async departmentWiseNames(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        employees: { $push: "$name" }
                    }
                }
            ]);

            return res.status(200).json({ success: true, data });

        } catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    async cityWiseAvgSalary(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$city",
                        averageSalary: { $avg: "$salary" }
                    }
                },
                {
                    $match: {
                        averageSalary: { $gt: 50000 }
                    }
                }
            ]);

            return res.status(200).json({ success: true, data });

        } catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    async topDepartments(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        totalEmployees: { $sum: 1 }
                    }
                },
                {
                    $sort: {
                        totalEmployees: -1
                    }
                },
                {
                    $limit: 3
                }
            ]);

            return res.status(200).json({ success: true, data });

        } catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    async employeeExperience(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $addFields: {
                        experienceYears: {
                            $dateDiff: {
                                startDate: "$joiningDate",
                                endDate: "$$NOW",
                                unit: "year"
                            }
                        }
                    }
                }
            ]);

            return res.status(200).json({ success: true, data });

        } catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    async duplicateEmployeeNames(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$name",
                        count: { $sum: 1 }
                    }
                },
                {
                    $match: {
                        count: { $gt: 1 }
                    }
                }
            ]);

            return res.status(200).json({ success: true, data });

        } catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    async highSalaryDepartments(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        averageSalary: { $avg: "$salary" }
                    }
                },
                {
                    $match: {
                        averageSalary: { $gt: 60000 }
                    }
                }
            ]);

            return res.status(200).json({ success: true, data });

        } catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    async randomEmployeePerDepartment(req, res) {
        try {

            const data = await Employee.aggregate([
                { $sample: { size: 100 } },
                {
                    $group: {
                        _id: "$department",
                        employee: { $first: "$$ROOT" }
                    }
                }
            ]);

            return res.status(200).json({ success: true, data });

        } catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    async employeeDashboard(req, res) {
        try {

            const data = await Employee.aggregate([
                {
                    $match: {
                        status: "Active"
                    }
                },
                {
                    $group: {
                        _id: "$department",
                        totalEmployees: { $sum: 1 },
                        averageSalary: { $avg: "$salary" },
                        totalSalary: { $sum: "$salary" }
                    }
                },
                {
                    $addFields: {
                        bonusPool: {
                            $multiply: ["$totalSalary", 0.10]
                        }
                    }
                },
                {
                    $sort: {
                        averageSalary: -1
                    }
                },
                {
                    $limit: 5
                }
            ]);

            return res.status(200).json({
                success: true,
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

module.exports = new AggregationController();