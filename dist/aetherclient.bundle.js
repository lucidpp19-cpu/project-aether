/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/components/Button.js"
/*!**********************************!*\
  !*** ./src/components/Button.js ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _SimpleButton__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./SimpleButton */ \"./src/components/SimpleButton.js\");\n\r\n\n\n/* START OF COMPILED CODE */\n\nclass Button extends _SimpleButton__WEBPACK_IMPORTED_MODULE_0__[\"default\"] {\n\n    constructor(gameObject) {\n        super(gameObject);\n\n        this.gameObject = gameObject;\n        gameObject[\"__Button\"] = this;\n\n        /* START-USER-CTR-CODE */\r\n        /* END-USER-CTR-CODE */\n    }\n\n    /** @returns {Button} */\n    static getComponent(gameObject) {\n        return gameObject[\"__Button\"];\n    }\n\n    /** @type {Phaser.GameObjects.Sprite} */\n    gameObject;\n    /** @type {string} */\n    spriteName = \"\";\n    /** @type {any} */\n    hoverCallback = null;\n    /** @type {any} */\n    hoverOutCallback = null;\n    /** @type {any} */\n    callback = () => {};\n    /** @type {boolean} */\n    activeFrame = true;\n    /** @type {boolean} */\n    pixelPerfect = false;\n\n    /* START-USER-CODE */\r\n\n    start() {\r\n        super.start()\r\n        this.gameObject.on('pointerdown', () => this.onDown())\r\n    }\r\n\n    onOver() {\r\n        this.gameObject.setFrame(`${this.spriteName}-hover`)\r\n        super.onOver()\r\n    }\r\n\n    onOut() {\r\n        this.gameObject.setFrame(this.spriteName)\r\n        super.onOut()\r\n    }\r\n\n    onDown() {\r\n        if (this.activeFrame) {\r\n            this.gameObject.setFrame(`${this.spriteName}-active`)\r\n        } else {\r\n            this.gameObject.setFrame(`${this.spriteName}-hover`)\r\n        }\r\n    }\r\n\n    onUp() {\r\n        if (this.activeFrame) {\r\n            this.gameObject.setFrame(this.spriteName)\r\n        } else {\r\n            this.gameObject.setFrame(`${this.spriteName}-hover`)\r\n        }\r\n\n        super.onUp()\r\n    }\r\n\n    /* END-USER-CODE */\n}\n\n/* END OF COMPILED CODE */\r\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Button);\r\n\n\n//# sourceURL=webpack://project-aether/./src/components/Button.js?\n}");

/***/ },

/***/ "./src/components/EventComponent.js"
/*!******************************************!*\
  !*** ./src/components/EventComponent.js ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* START OF COMPILED CODE */\n\nclass EventComponent {\n\n    constructor(gameObject) {\n        this.gameObject = gameObject;\n        gameObject[\"__EventComponent\"] = this;\n\n        /* START-USER-CTR-CODE */\r\n\n        this.scene = gameObject.scene\r\n\n        // First time the scene is created, call the `start` method\r\n        this.scene.events.once('create', this.start, this)\r\n        // Each time the scene is updated, call the `update` method\r\n        this.scene.events.on('update', this.update, this)\r\n        // If the object is destroyed, call the `destroy` method\r\n        gameObject.on('destroy', this.destroy, this)\r\n\n        /* END-USER-CTR-CODE */\n    }\n\n    /** @returns {EventComponent} */\n    static getComponent(gameObject) {\n        return gameObject[\"__EventComponent\"];\n    }\n\n    /** @type {Phaser.GameObjects.GameObject} */\n    gameObject;\n\n    /* START-USER-CODE */\r\n\n    start() {\r\n        // To be overridden in derived classes\r\n    }\r\n\n    update() {\r\n        // To be overridden in derived classes\r\n    }\r\n\n    destroy() {\r\n        // The object is destroyed, so we remove all the event handlers\r\n        this.scene.events.off('create', this.start, this)\r\n        this.scene.events.off('update', this.update, this)\r\n    }\r\n\n    /* END-USER-CODE */\n}\n\n/* END OF COMPILED CODE */\r\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (EventComponent);\r\n\n\n//# sourceURL=webpack://project-aether/./src/components/EventComponent.js?\n}");

/***/ },

/***/ "./src/components/SimpleButton.js"
/*!****************************************!*\
  !*** ./src/components/SimpleButton.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _EventComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EventComponent */ \"./src/components/EventComponent.js\");\n\r\n\n\n/* START OF COMPILED CODE */\n\nclass SimpleButton extends _EventComponent__WEBPACK_IMPORTED_MODULE_0__[\"default\"] {\n\n    constructor(gameObject) {\n        super(gameObject);\n\n        this.gameObject = gameObject;\n        gameObject[\"__SimpleButton\"] = this;\n\n        /* START-USER-CTR-CODE */\r\n\n        gameObject.isButton = true\r\n\n        /* END-USER-CTR-CODE */\n    }\n\n    /** @returns {SimpleButton} */\n    static getComponent(gameObject) {\n        return gameObject[\"__SimpleButton\"];\n    }\n\n    /** @type {Phaser.GameObjects.Sprite} */\n    gameObject;\n    /** @type {any} */\n    hoverCallback = null;\n    /** @type {any} */\n    hoverOutCallback = null;\n    /** @type {any} */\n    callback = () => {};\n    /** @type {boolean} */\n    pixelPerfect = false;\n\n    /* START-USER-CODE */\r\n\n    start() {\r\n        this.gameObject.setInteractive({\r\n            cursor: 'pointer',\r\n            pixelPerfect: this.pixelPerfect\r\n        })\r\n\n        this.gameObject.on('pointerover', () => this.onOver())\r\n        this.gameObject.on('pointerout', () => this.onOut())\r\n        this.gameObject.on('pointerup', () => this.onUp())\r\n    }\r\n\n    onOver() {\r\n        if (this.hoverCallback) this.hoverCallback()\r\n    }\r\n\n    onOut() {\r\n        if (this.hoverOutCallback) this.hoverOutCallback()\r\n    }\r\n\n    onUp() {\r\n        this.callback()\r\n    }\r\n\n    /* END-USER-CODE */\n}\n\n/* END OF COMPILED CODE */\r\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SimpleButton);\r\n\n\n//# sourceURL=webpack://project-aether/./src/components/SimpleButton.js?\n}");

/***/ },

/***/ "./src/crypto.js"
/*!***********************!*\
  !*** ./src/crypto.js ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   getLoginHash: () => (/* binding */ getLoginHash)\n/* harmony export */ });\nfunction getLoginHash(password) {\n\n    let loginHash = CryptoJS.MD5(password).toString().toUpperCase();\n    loginHash = getLoginHash(\n        loginHash,\n        'houdini'\n    );\n\n    function encryptPassword(password, digest = true) {\n        if (digest) {\n            password = CryptoJS.MD5(password).toString();\n        }\n\n        const swappedHash = password.slice(16, 32) + password.slice(0, 16);\n        return swappedHash;\n    }\n\n    function getLoginHash(password, rndk) {\n        let key = encryptPassword(password, false);\n        key += rndk;\n        key += 'Y(02.>\\'H}t\":E1';\n\n        const loginHash = encryptPassword(key);\n\n        return loginHash;\n    }\n\n    return loginHash;\n\n}\n\n//# sourceURL=webpack://project-aether/./src/crypto.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   getCredentials: () => (/* binding */ getCredentials),\n/* harmony export */   sendXMLPacket: () => (/* binding */ sendXMLPacket)\n/* harmony export */ });\n/* harmony import */ var _scenes_Login_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./scenes/Login.js */ \"./src/scenes/Login.js\");\n\n\nvar loginServer = new WebSocket(\"ws://localhost:6112\")\nvar global = {}\n\nloginServer.onmessage = function(event) {\n\tconsole.log(\"[PACKET RECEIVED] => \" + event.data)\n\tvar packet = event.data.split('%')\n\tvar packetType = packet[2]\n\tvar packetContent = packet[4]\n\tif (packetType == \"l\"){\n\t\tglobal.credentials = packetContent\n\t\tvar friendsLogin = packet[5]\n\t\tvar worldPop = packet[7]\n\t\tworldPop = worldPop.split('|')\n\t}\n}\n\nfunction sendXMLPacket(packet){\n\tloginServer.send(packet)\n}\n\nfunction getCredentials(){\n\treturn global.credentials\n}\n\nwindow.addEventListener('load', function () {\n\n\tvar game = new Phaser.Game({\n\t\twidth: 1520,\n\t\theight: 960,\n\t\ttype: Phaser.AUTO,\n        backgroundColor: \"#242424\",\n\t\tparent: 'game',\n\t\tdom: {\n        \tcreateContainer: true\n    \t},\n\t\tscale: {\n\t\t\tmode: Phaser.Scale.FIT,\n\t\t\tautoCenter: Phaser.Scale.CENTER_BOTH\n\t\t},\n\t\tscene: {\n\t\t\tcreate: create\n\t\t}\n\t});\n\n});\n\nfunction create() {\n\t\tthis.scene.add(\"Login\", _scenes_Login_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"], true);\n}\n\n\n\n//# sourceURL=webpack://project-aether/./src/index.js?\n}");

/***/ },

/***/ "./src/scenes/Login.js"
/*!*****************************!*\
  !*** ./src/scenes/Login.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _src_crypto_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../src/crypto.js */ \"./src/crypto.js\");\n/* harmony import */ var _src_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../src/index.js */ \"./src/index.js\");\n/* harmony import */ var _src_components_Button_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../src/components/Button.js */ \"./src/components/Button.js\");\n\n\n\n\n/* START OF COMPILED CODE */\n\nclass Login extends Phaser.Scene {\n\n\tconstructor() {\n\t\tsuper(\"Login\");\n\n\t\t/* START-USER-CTR-CODE */\n\t\t// Write your code here.\n\t\t/* END-USER-CTR-CODE */\n\t}\n\n\t/** @returns {void} */\n\tpreload() {\n\n\t\tthis.load.pack(\"asset-pack\", \"assets/asset-pack.json\");\n\t\tthis.load.plugin('rexinputtextplugin', 'https://raw.githubusercontent.com/rexrainbow/phaser3-rex-notes/master/dist/rexinputtextplugin.min.js', true);    \n    }\n\n\t/** @returns {void} */\n\teditorCreate() {\n\n\t\t// bg\n\t\tconst bg = this.add.sprite(760, 480, \"login\", \"bg\");\n\n\t\t// loginBtn\n\t\tconst loginBtn = this.add.sprite(760, 497, \"login\", \"button\");\n\n\t\t// usernameBox\n\t\tconst usernameBox = this.add.rectangle(796, 143, 440, 60);\n\t\tusernameBox.isFilled = true;\n\t\tusernameBox.isStroked = true;\n\t\tusernameBox.strokeColor = 0;\n\n\t\t// usernameText\n\t\tconst usernameText = this.add.text(564, 143, \"\", {});\n\t\tusernameText.setOrigin(1, 0.5);\n\t\tusernameText.text = \"Penguin Name:\";\n\t\tusernameText.setStyle({ \"align\": \"right\", \"color\": \"#000000ff\", \"fontFamily\": \"Burbank Small\", \"fontSize\": \"32px\" });\n\n\t\t// passwordBox\n\t\tconst passwordBox = this.add.rectangle(796, 228, 440, 60);\n\t\tpasswordBox.isFilled = true;\n\t\tpasswordBox.isStroked = true;\n\t\tpasswordBox.strokeColor = 0;\n\n\t\t// passwordText\n\t\tconst passwordText = this.add.text(564, 228, \"\", {});\n\t\tpasswordText.setOrigin(1, 0.5);\n\t\tpasswordText.text = \"Password:\";\n\t\tpasswordText.setStyle({ \"align\": \"right\", \"color\": \"#000000ff\", \"fontFamily\": \"Burbank Small\", \"fontSize\": \"32px\" });\n\n\t\t// rememberPenguinCheckbox\n\t\tconst rememberPenguinCheckbox = this.add.sprite(530, 312, \"login\", \"checkbox\");\n\n\t\t// rememberPenguinText\n\t\tconst rememberPenguinText = this.add.text(565, 317, \"\", {});\n\t\trememberPenguinText.setOrigin(0, 0.5);\n\t\trememberPenguinText.text = \"Remember me on this computer\";\n\t\trememberPenguinText.setStyle({ \"color\": \"#000000ff\", \"fontFamily\": \"Burbank Small\", \"fontSize\": \"32px\" });\n\n\t\t// rememberPasswordCheckbox\n\t\tconst rememberPasswordCheckbox = this.add.sprite(530, 384, \"login\", \"checkbox\");\n\n\t\t// rememberPasswordText\n\t\tconst rememberPasswordText = this.add.text(565, 389, \"\", {});\n\t\trememberPasswordText.setOrigin(0, 0.5);\n\t\trememberPasswordText.text = \"Remember my password\";\n\t\trememberPasswordText.setStyle({ \"color\": \"#000000ff\", \"fontFamily\": \"Burbank Small\", \"fontSize\": \"32px\" });\n\n\t\t// note\n\t\tthis.add.image(1188, 571, \"login\", \"note\");\n\n\t\t// loginBtnText\n\t\tconst loginBtnText = this.add.text(760, 495, \"\", {});\n\t\tloginBtnText.setOrigin(0.5, 0.5);\n\t\tloginBtnText.text = \"Login\";\n\t\tloginBtnText.setStyle({ \"align\": \"center\", \"color\": \"#ffffffff\", \"fontFamily\": \"Burbank Small\", \"fontSize\": \"45px\" });\n\n\t\t// forgotPasswordText\n\t\tconst forgotPasswordText = this.add.text(760, 640, \"\", {});\n\t\tforgotPasswordText.setOrigin(0.5, 0.5);\n\t\tforgotPasswordText.text = \"Forgot your password?\";\n\t\tforgotPasswordText.setStyle({ \"align\": \"center\", \"color\": \"#ffffffff\", \"fontFamily\": \"Burbank Small\", \"fontSize\": \"38px\" });\n\n\t\t// createAccountTextUpper\n\t\tconst createAccountTextUpper = this.add.text(760, 735, \"\", {});\n\t\tcreateAccountTextUpper.setOrigin(0.5, 0.5);\n\t\tcreateAccountTextUpper.text = \"Don't have a penguin?\";\n\t\tcreateAccountTextUpper.setStyle({ \"align\": \"center\", \"color\": \"#000000ff\", \"fontFamily\": \"Burbank Small\", \"fontSize\": \"34px\" });\n\n\t\t// createAccountTextLower\n\t\tconst createAccountTextLower = this.add.text(760, 775, \"\", {});\n\t\tcreateAccountTextLower.setOrigin(0.5, 0.5);\n\t\tcreateAccountTextLower.text = \"Create a free account now\";\n\t\tcreateAccountTextLower.setStyle({ \"align\": \"center\", \"color\": \"#ffffffff\", \"fontFamily\": \"Burbank Small\", \"fontSize\": \"34px\" });\n\n\t\t// rulesText\n\t\tconst rulesText = this.add.text(760, 865, \"\", {});\n\t\trulesText.setOrigin(0.5, 0.5);\n\t\trulesText.text = \"Club Penguin Rules\";\n\t\trulesText.setStyle({ \"align\": \"center\", \"color\": \"#ffffffff\", \"fontFamily\": \"Burbank Small\", \"fontSize\": \"45px\" });\n\n\t\t// loginBtn (components)\n\t\tconst loginBtnButton = new _src_components_Button_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"](loginBtn);\n\t\tloginBtnButton.spriteName = \"button\";\n\t\tloginBtnButton.callback = () => this.login();\n\n\t\tthis.bg = bg;\n\t\tthis.loginBtn = loginBtn;\n\t\tthis.usernameBox = usernameBox;\n\t\tthis.usernameText = usernameText;\n\t\tthis.passwordBox = passwordBox;\n\t\tthis.passwordText = passwordText;\n\t\tthis.rememberPenguinCheckbox = rememberPenguinCheckbox;\n\t\tthis.rememberPenguinText = rememberPenguinText;\n\t\tthis.rememberPasswordCheckbox = rememberPasswordCheckbox;\n\t\tthis.rememberPasswordText = rememberPasswordText;\n\t\tthis.loginBtnText = loginBtnText;\n\t\tthis.forgotPasswordText = forgotPasswordText;\n\t\tthis.createAccountTextUpper = createAccountTextUpper;\n\t\tthis.createAccountTextLower = createAccountTextLower;\n\t\tthis.rulesText = rulesText;\n\n\t\tthis.events.emit(\"scene-awake\");\n\t}\n\n\t/** @type {Phaser.GameObjects.Sprite} */\n\tbg;\n\t/** @type {Phaser.GameObjects.Sprite} */\n\tloginBtn;\n\t/** @type {Phaser.GameObjects.Rectangle} */\n\tusernameBox;\n\t/** @type {Phaser.GameObjects.Text} */\n\tusernameText;\n\t/** @type {Phaser.GameObjects.Rectangle} */\n\tpasswordBox;\n\t/** @type {Phaser.GameObjects.Text} */\n\tpasswordText;\n\t/** @type {Phaser.GameObjects.Sprite} */\n\trememberPenguinCheckbox;\n\t/** @type {Phaser.GameObjects.Text} */\n\trememberPenguinText;\n\t/** @type {Phaser.GameObjects.Sprite} */\n\trememberPasswordCheckbox;\n\t/** @type {Phaser.GameObjects.Text} */\n\trememberPasswordText;\n\t/** @type {Phaser.GameObjects.Text} */\n\tloginBtnText;\n\t/** @type {Phaser.GameObjects.Text} */\n\tforgotPasswordText;\n\t/** @type {Phaser.GameObjects.Text} */\n\tcreateAccountTextUpper;\n\t/** @type {Phaser.GameObjects.Text} */\n\tcreateAccountTextLower;\n\t/** @type {Phaser.GameObjects.Text} */\n\trulesText;\n\n\t/* START-USER-CODE */\n\n\tcreate() {\n\t\tvar usernameInput = this.add.rexInputText(796, 150, 440, 60, {\n            \"type\": \"textarea\",\n\t\t\t\"color\": \"#000000ff\",\n\t\t\t\"fontFamily\": \"Burbank Small\",\n\t\t\t\"fontSize\": \"40px\",\n\t\t\t\"padding-left\": \"10px\",\n\t\t\t\"padding-right\": \"10px\"\n        })\n\t\tvar passwordInput = this.add.rexInputText(796, 228, 440, 60, {\n            \"type\": \"password\",\n\t\t\t\"color\": \"#000000ff\",\n\t\t\t\"fontFamily\": \"Burbank Small\",\n\t\t\t\"fontSize\": \"40px\",\n\t\t\t\"padding-left\": \"10px\",\n\t\t\t\"padding-right\": \"10px\"\n        })\n\t\tthis.editorCreate();\n\t\t\n\t\tthis.usernameInput = usernameInput;\n\t\tthis.passwordInput = passwordInput;\n\t}\n\t\n\tusernameInput;\n\tpasswordInput;\n\n\tlogin(){\n\t\tvar username = this.usernameInput.text\n\t\tvar password = this.passwordInput.text\n\t\tvar loginHash = (0,_src_crypto_js__WEBPACK_IMPORTED_MODULE_0__.getLoginHash)(password)\n\t\t;(0,_src_index_js__WEBPACK_IMPORTED_MODULE_1__.sendXMLPacket)(\"<msg t='sys'><body action='verChk' r='0'><ver v='253' /></body></msg>\")\n\t\t;(0,_src_index_js__WEBPACK_IMPORTED_MODULE_1__.sendXMLPacket)(\"<msg t='sys'><body action='rndK' r='-1'></body></msg>\")\n\t\t;(0,_src_index_js__WEBPACK_IMPORTED_MODULE_1__.sendXMLPacket)(\"<msg t='sys'><body action='login' r='0'><login z='w1'><nick><![CDATA[\" + username + \"]]></nick><pword><![CDATA[\" + loginHash + \"]]></pword></login></body></msg>\")\n\t\tsetTimeout(function(){\n\t\t\tvar credentials = (0,_src_index_js__WEBPACK_IMPORTED_MODULE_1__.getCredentials)()\n\t\t\tconsole.log(credentials)\n\t\t},1000)\n\t}\n\n\t/* END-USER-CODE */\n}\n\n/* END OF COMPILED CODE */\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Login);\n\n//# sourceURL=webpack://project-aether/./src/scenes/Login.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;