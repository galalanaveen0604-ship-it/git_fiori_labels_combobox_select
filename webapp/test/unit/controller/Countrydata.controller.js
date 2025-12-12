/*global QUnit*/

sap.ui.define([
	"org/index/it/worldinfo/controller/Countrydata.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Countrydata Controller");

	QUnit.test("I should test the Countrydata controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
