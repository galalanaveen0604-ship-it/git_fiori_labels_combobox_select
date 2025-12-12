sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("org.index.it.worldinfo.controller.Countrydata", {
        onInit() {
            var jmodel={
                EmpInfo:[{

                EmpID:"12345",
                Name:"Arjun",
                Role:"Sr Developer",
                Salary:"30 LPA",
                Country:"India"
                },
                {
                EmpID:"56789",
                Name:"Abhimanyu",
                Role:"Jr Developer",
                Salary:"20 LPA",
                Country:"India"
            }
        ]  
            }
            var jmode= new JSONModel(jmodel);
            this.getView().setModel(jmode, "EmpModel");

        }
    });
});