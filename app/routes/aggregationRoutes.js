
const express = require("express");
const router = express.Router();
const AggregationController = require('../controller/aggregationController');
const matchAggregationController = require('../controller/matchAggregationController')
const groupAggregationController = require('../controller/groupAggregationController')
const sortAggregationController = require('../controller/sortAggregationController')


router.post('/create/Employee', AggregationController.createAggregation)
router.get('/getEmployees', AggregationController.getEmployees)

// Match
router.get('/getMatchList-1', matchAggregationController.findITEmployees)
router.get('/getMatchList-2', matchAggregationController.findSalary)
router.get('/getMatchList-3', matchAggregationController.activeEmployee)
router.get('/getMatchList-4', matchAggregationController.employeeAge)
router.get('/getMatchList-5', matchAggregationController.findKolkataEmployees)

// group
router.get('/getGroupList-6', groupAggregationController.countEmployees)
router.get('/getGroupList-7', groupAggregationController.totalSalaryEmployees)
router.get('/getGroupList-8', groupAggregationController.avgSalaryEmployees)
router.get('/getGroupList-9-10', groupAggregationController.maxMinSalaryEmployees)
router.get('/getGroupList-11', groupAggregationController.cityWiseEmployees)
router.get('/getGroupList-12', groupAggregationController.findDepartment)

// sort
router.get('/getSortList-13', sortAggregationController.accendingSalaryEmployees)
router.get('/getSortList-14', sortAggregationController.decendingSalaryEmployees)
router.get('/getSortList-15', sortAggregationController.sortEmployeesByAgeDescending)
router.get('/getSortList-16', sortAggregationController.sortByDepartmentAndSalary)

// limit
router.get('/getLimitList-17', AggregationController.top5HighestPaidEmployees)
router.get('/getLimitList-18', AggregationController.first10Employees)
router.get('/getLimitList-19', AggregationController.top3YoungestEmployees)

// skip
router.get('/getSkipList-20', AggregationController.skipFirst5Employees)
router.get('/getSkipList-21', AggregationController.page2Employees)
router.get('/getSkipList-22', AggregationController.page3Employees)

// add
router.get('/getAddList-23', AggregationController.employeeBonus)
router.get('/getAddList-24', AggregationController.annualSalary)
router.get('/getAddList-25', AggregationController.salaryCategory)
router.get('/getAddList-26', AggregationController.employeeLabel)

// sample
router.get('/getSampleList-27', AggregationController.randomEmployees)
router.get('/getSampleList-28', AggregationController.randomITEmployees)

// mixed
router.get('/getMixedList-29', AggregationController.top5DepartmentsByAvgSalary)
router.get('/getMixedList-30', AggregationController.generatedepartmentReport)

// bonus Advance
router.get('/getBonusList-31', AggregationController.secondHighestSalary)
router.get('/getBonusList-32', AggregationController.currentYearEmployees)
router.get('/getBonusList-33', AggregationController.departmentWiseNames)
router.get('/getBonusList-34', AggregationController.cityWiseAvgSalary)
router.get('/getBonusList-35', AggregationController.topDepartments)
router.get('/getBonusList-36', AggregationController.employeeExperience)
router.get('/getBonusList-37', AggregationController.duplicateEmployeeNames)
router.get('/getBonusList-38', AggregationController.highSalaryDepartments)
router.get('/getBonusList-39', AggregationController.randomEmployeePerDepartment)
router.get('/getBonusList-40', AggregationController.employeeDashboard)



module.exports=router;