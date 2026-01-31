sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox"
], (Controller, JSONModel, MessageBox) => {
    "use strict";

    return Controller.extend("org.index.it.worldinfo.controller.Countrydata", {
        onInit() {
            //     var jmodel={
            //         EmpInfo:[{

            //         EmpID:"12345",
            //         Name:"Arjun",
            //         Role:"Sr Developer",
            //         Salary:"30 LPA",
            //         Country:"India"
            //         },
            //         {
            //         EmpID:"56789",
            //         Name:"Abhimanyu",
            //         Role:"Jr Developer",
            //         Salary:"20 LPA",
            //         Country:"India"
            //     }
            // ]  
            //     }
            //     var jmode= new JSONModel(jmodel);
            //     this.getView().setModel(jmode, "EmpModel");

        },
        onSave: function () {
            var empID = this.getView().byId("_IDGenEmployeeId");
            var empName = this.getView().byId("_IDGenEmployeeName");
            var salary = this.getView().byId("_IDGenEmployeeSalary");

            var id = empID.getValue();
            var name = empName.getValue();
            var pay = salary.getValue();


            if (!/^[0-9]{5}$/.test(id)) {
                empID.setValueState("Error");
                empID.setValueStateText("Employee ID contains five digit");
                return;
            } else {
                empID.setValueState("None");
            }

            if (!/^[A-Z ]+$/.test(name)) {
                empName.setValueState("Error");
                empName.setValueStateText("Name should be in capitals");
                return;
            } else {
                empName.setValueState("None");
            }

            if (!/^[0-9]+$/.test(pay)) {
                salary.setValueState("Error");
                salary.setValueStateText("Salary should not be in words");
                return;
            } else {
                salary.setValueState("None");
            }

            MessageBox.success("Employee data saved successfully");

        }
    });
});